"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    LogOut,
    Stethoscope,
    Users,
} from "lucide-react";
import { logoutAction } from "@/app/(authGroup)/_actions/logoutAction";


const navItems = [
    {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "Doctors",
        href: "/doctors",
        icon: Stethoscope,
    },
    {
        label: "Patients",
        href: "/patients",
        icon: Users,
    },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 shrink-0 bg-slate-900/90 border-r border-slate-800 flex flex-col justify-between min-h-screen sticky top-0">
            <div>
                {/* Brand Logo */}
                <div className="h-16 px-6 border-b border-slate-800 flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400">
                        <Stethoscope className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-lg tracking-tight text-white">
                        Doctor<span className="text-sky-400">Tracker</span>
                    </span>
                </div>

                {/* Navigation Links */}
                <nav className="p-4 space-y-1.5">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive =
                            pathname === item.href || pathname.startsWith(`${item.href}/`);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${isActive
                                        ? "bg-sky-500/15 text-sky-400 border border-sky-500/30"
                                        : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
                                    }`}
                            >
                                <Icon className="w-4 h-4" />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Logout Button */}
            <div className="p-4 border-t border-slate-800">
                <form action={logoutAction}>
                    <button
                        type="submit"
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                    >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                    </button>
                </form>
            </div>
        </aside>
    );
}