import Link from "next/link";
import {
    Activity,
    ArrowRight,
    LayoutDashboard,
    ShieldCheck,
    Stethoscope,
    Users,
} from "lucide-react";

export default function LandingHero() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col justify-between selection:bg-sky-500/30">
            {/* Top Navbar */}
            <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400">
                            <Stethoscope className="w-5 h-5" />
                        </div>
                        <span className="font-semibold text-lg tracking-tight">
                            Doctor<span className="text-sky-400">Tracker</span>
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/login"
                            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition"
                        >
                            Sign In
                        </Link>
                        <Link
                            href="/doctors"
                            className="px-4 py-2 text-sm font-medium rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 transition shadow-sm"
                        >
                            Open Portal
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Hero Section */}
            <main className="max-w-6xl mx-auto px-6 py-20 w-full">
                <div className="max-w-3xl space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Clinical Operations &amp; Admin Portal
                    </div>

                    <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight text-white">
                        Streamlined Doctor &amp; Patient Management in One Place.
                    </h1>

                    <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">
                        Manage specialist directories, track patient assignments, and monitor
                        real-time clinic metrics through a clean, centralized workspace.
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                        <Link
                            href="/login"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition"
                        >
                            Admin Login
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/patients"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-medium text-sm transition"
                        >
                            View Directory
                        </Link>
                    </div>
                </div>

                {/* Feature Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
                    <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition">
                        <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-4">
                            <LayoutDashboard className="w-5 h-5" />
                        </div>
                        <h2 className="text-base font-semibold text-white mb-1.5">
                            Clinical Analytics
                        </h2>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Overview of total doctors, registered patients, condition trends,
                            and workload distribution.
                        </p>
                    </div>

                    <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
                            <Stethoscope className="w-5 h-5" />
                        </div>
                        <h2 className="text-base font-semibold text-white mb-1.5">
                            Doctor Directory
                        </h2>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Organize specialists by department, hospital affiliation, and
                            assigned patient records.
                        </p>
                    </div>

                    <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition">
                        <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-4">
                            <Users className="w-5 h-5" />
                        </div>
                        <h2 className="text-base font-semibold text-white mb-1.5">
                            Patient Tracking
                        </h2>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Register new patients, update medical conditions, and maintain
                            accurate follow-up records.
                        </p>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-800/80 py-6">
                <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-sky-400" />
                        <span>Doctor Tracker Management System</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span>Authorized Admin Access Only</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}