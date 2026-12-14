import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { LoginForm } from "../components/LoginForm";

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-4">
      <LoginForm onSuccess={() => navigate("/dashboard", { replace: true })} />
      <p className="px-8 text-center text-sm text-[hsl(var(--muted-foreground))]">
        Don't have an account?{" "}
        <Link to="/register" className="font-semibold text-[hsl(var(--primary))] underline-offset-4 hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
};
