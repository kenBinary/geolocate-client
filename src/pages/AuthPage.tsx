import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { SignInForm } from "../features/Auth/components/SignInForm";
import { SignUpForm } from "../features/Auth/components/SignUpForm";

export function AuthPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-8">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-row gap-8 p-8">
        <div className="w-1/2 flex flex-col items-center justify-center">
          <SignInForm />
        </div>

        <div className="w-px bg-slate-200"></div>

        <div className="w-1/2 flex flex-col items-center justify-center">
          <SignUpForm />
        </div>
      </div>
    </div>
  );
}
