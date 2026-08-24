import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import logoSrc from "../assets/logo.jpeg";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 text-center">
      <div className="mb-6 grid h-16 w-16 overflow-hidden place-items-center rounded-2xl bg-navy-100 text-navy-700">
        <img src={logoSrc} alt="NyaySarthi Logo" className="h-full w-full object-cover" />
      </div>
      <h1 className="text-4xl font-black tracking-tight text-slate-900">404</h1>
      <p className="mt-2 text-base text-slate-500">This page doesn't exist or has been moved.</p>
      <Link to="/dashboard" className="btn-primary mt-6">
        <ArrowLeft size={16} /> Go to Dashboard
      </Link>
    </div>
  );
}
