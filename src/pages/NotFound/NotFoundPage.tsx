import { Link } from "react-router-dom";
import { Page } from "@/components/layout/Page";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { wedding } from "@/config/wedding";
import { paths } from "@/routes/paths";

export default function NotFoundPage() {
  return (
    <Page title={`Page not found — ${wedding.groom} & ${wedding.bride}`}>
      <section className="min-h-[70vh] flex items-center justify-center px-6 text-center">
        <div className="max-w-md">
          <p className="font-script text-7xl text-gold">404</p>
          <h1 className="mt-2 text-3xl text-sage-deep">Page not found</h1>
          <p className="mt-3 text-sage-deep/70">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link to={paths.home} className={buttonStyles("solid", "md", "mt-8")}>
            Back to home
          </Link>
        </div>
      </section>
    </Page>
  );
}
