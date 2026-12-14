import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[hsl(var(--background))] p-6 text-center">
      <div
        className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
        aria-hidden="true"
      />
      <div className="relative flex flex-col items-center animate-in fade-in slide-in-from-bottom-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[hsl(var(--accent))] text-[hsl(var(--primary))] ring-1 ring-[hsl(var(--primary)/0.15)]">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="mt-6 text-8xl font-extrabold tracking-tighter text-brand-gradient">404</h1>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">Page Not Found</h2>
        <p className="mt-3 max-w-sm text-[hsl(var(--muted-foreground))]">
          The page you are looking for does not exist, has been removed, or is temporarily unavailable.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button variant="outline" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Go back
          </Button>
          <Button onClick={() => navigate("/")}>Return to Safety</Button>
        </div>
      </div>
    </div>
  );
};
