import { ShieldCheck } from "lucide-react";

interface NavbarProps {
  adminName?: string;
  adminEmail?: string;
}

export default function Navbar({ adminName, adminEmail }: NavbarProps) {
  return (
    <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full">
        <ShieldCheck className="w-3.5 h-3.5" />
        <span>Admin Portal</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium text-slate-200 leading-none">
            {adminName || "System Admin"}
          </p>
          {adminEmail && (
            <p className="text-xs text-slate-500 mt-1">{adminEmail}</p>
          )}
        </div>
        <div className="w-9 h-9 rounded-full bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-400 font-semibold text-sm">
          {(adminName?.[0] || "A").toUpperCase()}
        </div>
      </div>
    </header>
  );
}