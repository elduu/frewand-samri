/** Draws ribbon strands as lit satin with soft shadows, using plain WebGL 2. */
import { NODES, NODE_ATTRS, SPACING, type Strand } from "./strand";

const RIBBON_WIDTH = 58;
const ACROSS = 21;
const STRIDE = 13;
const SHADOW_SCALE = 0.4;

const RIBBON_VERT = `#version 300 es
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNormal;
layout(location=2) in vec3 aTangent; layout(location=3) in vec4 aData;
uniform vec2 uHalfView; uniform bool uShadow;
out vec3 vPos; out vec3 vN; out vec3 vT; out vec4 vD; out vec2 vScreen;
void main(){
  vec3 p=aPos; vPos=p; vN=aNormal; vT=aTangent; vD=aData;
  if(uShadow) p.xy+=vec2(.24,-.4)*max(p.z,0.);
  else p.xy/=1.-p.z/1500.;
  vec2 c=p.xy/uHalfView; vScreen=c*.5+.5;
  gl_Position=vec4(c,-p.z/600.,1.);
}`;

/* aData: distance from start, position across (-1..1), occlusion, distance to end */
const CUT = `
uniform vec2 uCard;
float coverage(vec3 p, vec4 d){
  if(p.z<0. && abs(p.x)<uCard.x && abs(p.y)<uCard.y) return 0.;
  float e=d.w-(1.-abs(d.y))*24.;
  return clamp(e/max(fwidth(e),1e-4)+.5,0.,1.);
}`;

const RIBBON_FRAG = `#version 300 es
precision highp float;
in vec3 vPos; in vec3 vN; in vec3 vT; in vec4 vD; in vec2 vScreen;
uniform vec3 uLight; uniform sampler2D uShade;
out vec4 o;
${CUT}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){
  float a=coverage(vPos,vD); if(a<.02) discard;
  vec3 N=normalize(vN); if(N.z<0.) N=-N;
  vec3 T=normalize(vT);
  vec3 L=normalize(uLight-vPos), V=vec3(0,0,1), H=normalize(L+V);
  // Threads run along the ribbon, which stretches satin highlights across it.
  float thread=noise(vec2(vD.x*.09,vD.y*34.))*.65+noise(vec2(vD.x*.5,vD.y*70.))*.35-.5;
  float nl=dot(N,L), th=dot(T,H)+thread*.012, nh=max(dot(N,H),0.);
  float diff=smoothstep(-.35,1.,nl);
  float fibre=sqrt(max(0.,1.-th*th));
  float broad=pow(fibre,9.)*pow(nh,7.);
  float tight=pow(fibre,70.)*pow(nh,26.);
  float rim=pow(1.-abs(N.z),2.5);
  vec3 deep=vec3(.45,.385,.36), base=vec3(.815,.755,.725), light=vec3(1.,.97,.95);
  vec3 c=mix(deep,base,diff*.92+.08);
  c+=(light-c)*broad*.74;
  c+=light*tight*.24;
  c+=vec3(.95,.88,.76)*rim*.13;
  c*=1.+thread*.028;
  // Woven edge
  float edge=abs(vD.y);
  float stitch=smoothstep(.915,.93,edge)*(1.-smoothstep(.945,.96,edge));
  c*=1.-stitch*(.1+.12*step(.5,fract(vD.x*.42)));
  c+=smoothstep(.965,1.,edge)*.05;
  float under=texture(uShade,vScreen).g*(1.-smoothstep(14.,42.,vPos.z));
  c*=mix(.58,1.,vD.z)*(1.-under*.42);
  o=vec4(clamp(c,0.,1.)*a,a);
}`;

const SHADOW_FRAG = `#version 300 es
precision highp float;
in vec3 vPos; in vec4 vD; out vec4 o;
${CUT}
void main(){
  float a=coverage(vPos,vD);
  float far=1.-smoothstep(30.,150.,vPos.z)*.75;
  o=vec4(a*far,a*smoothstep(16.,36.,vPos.z)*far,0.,1.);
}`;

const SCREEN_VERT = `#version 300 es
out vec2 uv; void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);uv=p*.5+.5;gl_Position=vec4(p,0,1);}`;

const BLUR_FRAG = `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D uTex; uniform vec2 uDir; out vec4 o;
void main(){vec4 s=vec4(0);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/14.);s+=texture(uTex,uv+uDir*float(i))*k;w+=k;}o=s/w;}`;

const CAST_FRAG = `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D uTex; uniform vec2 uHalfView; uniform vec2 uCard; uniform float uStrength; out vec4 o;
void main(){vec2 p=abs((uv*2.-1.)*uHalfView)-uCard;
  float on=step(max(p.x,p.y),0.);
  float a=texture(uTex,uv).r*on*uStrength; o=vec4(vec3(.2,.13,.06)*a,a);}`;

function program(gl: WebGL2RenderingContext, vert: string, frag: string) {
  const p = gl.createProgram();
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vert],
    [gl.FRAGMENT_SHADER, frag],
  ] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(p) ?? "Ribbon shader failed");
  }
  const cache = new Map<string, WebGLUniformLocation | null>();
  const u = (name: string) => {
    if (!cache.has(name)) cache.set(name, gl.getUniformLocation(p, name));
    return cache.get(name)!;
  };
  return { p, u };
}

export interface View {
  /** Half of the canvas, in ribbon units. */
  halfWidth: number;
  halfHeight: number;
  /** Half of the card, in ribbon units. */
  cardHalfWidth: number;
  cardHalfHeight: number;
}

export function createRenderer(gl: WebGL2RenderingContext) {
  const ribbon = program(gl, RIBBON_VERT, RIBBON_FRAG);
  const shadow = program(gl, RIBBON_VERT, SHADOW_FRAG);
  const blur = program(gl, SCREEN_VERT, BLUR_FRAG);
  const cast = program(gl, SCREEN_VERT, CAST_FRAG);

  const verts = new Float32Array(NODES * ACROSS * STRIDE);
  const index = new Uint16Array((NODES - 1) * (ACROSS - 1) * 6);
  let w = 0;
  for (let i = 0; i < NODES - 1; i++) {
    for (let j = 0; j < ACROSS - 1; j++) {
      const a = i * ACROSS + j;
      index.set([a, a + ACROSS, a + 1, a + 1, a + ACROSS, a + ACROSS + 1], w);
      w += 6;
    }
  }

  const meshes = [0, 1].map(() => {
    const vao = gl.createVertexArray();
    const buffer = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, verts.byteLength, gl.DYNAMIC_DRAW);
    [3, 3, 3, 4].forEach((size, loc) => {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, STRIDE * 4, loc * 12);
    });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
    return { vao, buffer };
  });
  const empty = gl.createVertexArray();

  const targets = [0, 1].map(() => ({ tex: gl.createTexture(), fbo: gl.createFramebuffer() }));
  let sw = 0;
  let sh = 0;

  function resize() {
    const nw = Math.max(1, Math.round(gl.drawingBufferWidth * SHADOW_SCALE));
    const nh = Math.max(1, Math.round(gl.drawingBufferHeight * SHADOW_SCALE));
    if (nw === sw && nh === sh) return;
    sw = nw;
    sh = nh;
    for (const { tex, fbo } of targets) {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, sw, sh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    }
  }

  /** Turns the strand's centre line into a surface with gathers, ripples and normals. */
  function build(strand: Strand) {
    const n = strand.nodes;
    const { count, side } = strand;
    const S = NODE_ATTRS;
    for (let i = 0; i < count; i++) {
      const o = i * S;
      const p = Math.max(0, i - 1) * S;
      const q = Math.min(count - 1, i + 1) * S;
      let tx = n[q]! - n[p]!;
      let ty = n[q + 1]! - n[p + 1]!;
      let tz = n[q + 2]! - n[p + 2]!;
      const tl = Math.hypot(tx, ty, tz) || 1;
      tx /= tl;
      ty /= tl;
      tz /= tl;
      let wx = n[o + 3]!;
      let wy = n[o + 4]!;
      let wz = n[o + 5]!;
      const along = wx * tx + wy * ty + wz * tz;
      wx -= tx * along;
      wy -= ty * along;
      wz -= tz * along;
      const wl = Math.hypot(wx, wy, wz) || 1;
      wx /= wl;
      wy /= wl;
      wz /= wl;
      const nx = ty * wz - tz * wy;
      const ny = tz * wx - tx * wz;
      const nz = tx * wy - ty * wx;
      const s = i * SPACING;
      const half = (RIBBON_WIDTH / 2) * n[o + 6]!;
      const pleat = n[o + 7]!;
      const ripple = Math.sin(s / 34 + side * 2) * 0.7 + Math.sin(s / 15 + side) * 0.2;
      for (let j = 0; j < ACROSS; j++) {
        const v = (j / (ACROSS - 1)) * 2 - 1;
        const lift =
          (v * v - 0.33) * -5.2 * (1 - pleat) +
          pleat * (Math.sin(v * 7.4 + 0.8 * side) * 2.3 + Math.sin(v * 12.5 + s / 30) * 0.9) +
          ripple * Math.sin(v * 2.3 + s / 34);
        const k = (i * ACROSS + j) * STRIDE;
        verts[k] = n[o]! + wx * half * v + nx * lift;
        verts[k + 1] = n[o + 1]! + wy * half * v + ny * lift;
        const z = n[o + 2]! + wz * half * v + nz * lift;
        // The cloth rests on the card rather than cutting into it.
        verts[k + 2] = n[o + 2]! > 0.5 ? Math.max(0.5, z) : z;
        verts[k + 6] = tx;
        verts[k + 7] = ty;
        verts[k + 8] = tz;
        verts[k + 9] = s;
        verts[k + 10] = v;
        verts[k + 11] = n[o + 8]!;
        verts[k + 12] = (count - 1 - i) * SPACING;
      }
    }
    for (let i = 0; i < count; i++) {
      for (let j = 0; j < ACROSS; j++) {
        const k = (i * ACROSS + j) * STRIDE;
        const a = (Math.max(0, i - 1) * ACROSS + j) * STRIDE;
        const b = (Math.min(count - 1, i + 1) * ACROSS + j) * STRIDE;
        const c = (i * ACROSS + Math.max(0, j - 1)) * STRIDE;
        const d = (i * ACROSS + Math.min(ACROSS - 1, j + 1)) * STRIDE;
        const ux = verts[b]! - verts[a]!;
        const uy = verts[b + 1]! - verts[a + 1]!;
        const uz = verts[b + 2]! - verts[a + 2]!;
        const vx = verts[d]! - verts[c]!;
        const vy = verts[d + 1]! - verts[c + 1]!;
        const vz = verts[d + 2]! - verts[c + 2]!;
        const x = uy * vz - uz * vy;
        const y = uz * vx - ux * vz;
        const z = ux * vy - uy * vx;
        const l = Math.hypot(x, y, z) || 1;
        verts[k + 3] = x / l;
        verts[k + 4] = y / l;
        verts[k + 5] = z / l;
      }
    }
  }

  function drawStrands(strands: Strand[]) {
    strands.forEach((strand, i) => {
      gl.bindVertexArray(meshes[i]!.vao);
      gl.drawElements(gl.TRIANGLES, (strand.count - 1) * (ACROSS - 1) * 6, gl.UNSIGNED_SHORT, 0);
    });
  }

  function render(strands: Strand[], view: View, light: [number, number, number], shade: number) {
    resize();
    strands.forEach((strand, i) => {
      build(strand);
      gl.bindBuffer(gl.ARRAY_BUFFER, meshes[i]!.buffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, verts, 0, strand.count * ACROSS * STRIDE);
    });
    const setView = ({ p, u }: ReturnType<typeof program>) => {
      gl.useProgram(p);
      gl.uniform2f(u("uHalfView"), view.halfWidth, view.halfHeight);
      gl.uniform2f(u("uCard"), view.cardHalfWidth, view.cardHalfHeight);
    };

    // Shadow: red falls on the card, green falls from the bow onto the band below it.
    gl.viewport(0, 0, sw, sh);
    gl.bindFramebuffer(gl.FRAMEBUFFER, targets[0]!.fbo);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendEquation(gl.MAX);
    setView(shadow);
    gl.uniform1i(shadow.u("uShadow"), 1);
    drawStrands(strands);
    gl.blendEquation(gl.FUNC_ADD);
    gl.disable(gl.BLEND);
    gl.useProgram(blur.p);
    gl.bindVertexArray(empty);
    const spread = (0.8 * sw) / (view.halfWidth * 2);
    for (const [from, to, dx, dy] of [
      [0, 1, spread / sw, 0],
      [1, 0, 0, spread / sh],
    ] as const) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, targets[to]!.fbo);
      gl.bindTexture(gl.TEXTURE_2D, targets[from]!.tex);
      gl.uniform2f(blur.u("uDir"), dx, dy);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindTexture(gl.TEXTURE_2D, targets[0]!.tex);
    setView(cast);
    gl.uniform1f(cast.u("uStrength"), 0.5 * shade);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.enable(gl.DEPTH_TEST);
    setView(ribbon);
    gl.uniform1i(ribbon.u("uShadow"), 0);
    gl.uniform3f(ribbon.u("uLight"), ...light);
    drawStrands(strands);
  }

  return { render };
}
