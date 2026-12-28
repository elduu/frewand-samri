import { BrowserRouter } from "react-router-dom";
import { PrefsProvider } from "@/context/PrefsProvider";
import { AppRoutes } from "@/routes/AppRoutes";

export default function App() {
  return (
    <BrowserRouter>
      <PrefsProvider>
        <AppRoutes />
      </PrefsProvider>
    </BrowserRouter>
  );
}
