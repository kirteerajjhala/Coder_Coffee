import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-secondary/30">
      <div className="text-center">
        <h1 className="text-6xl font-extrabold mb-2">404</h1>
        <p className="text-lg text-muted-foreground mb-6">Page not found</p>
        <a href="/" className="rounded-md bg-accent px-5 py-2 font-semibold text-accent-foreground hover:bg-accent/90">
          Return Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
