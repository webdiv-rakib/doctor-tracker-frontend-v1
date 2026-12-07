"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Calendar, Filter, RotateCcw, Search } from "lucide-react";

interface DoctorsToolbarProps {
    specializations: string[];
}

export default function DoctorsToolbar({
    specializations,
}: DoctorsToolbarProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const [search, setSearch] = useState(searchParams.get("search") || "");
    const [specialization, setSpecialization] = useState(
        searchParams.get("specialization") || ""
    );
    const [date, setDate] = useState(searchParams.get("date") || "");

    // Debounced search update
    useEffect(() => {
        const timer = setTimeout(() => {
            const params = new URLSearchParams(searchParams.toString());
            if (search.trim()) {
                params.set("search", search.trim());
            } else {
                params.delete("search");
            }
            params.set("page", "1");
            router.push(`${pathname}?${params.toString()}`);
        }, 350);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search]);

    const handleFilterChange = (key: "specialization" | "date", value: string) => {
        if (key === "specialization") setSpecialization(value);
        if (key === "date") setDate(value);

        const params = new URLSearchParams(searchParams.toString());
        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        params.set("page", "1");
        router.push(`${pathname}?${params.toString()}`);
    };

    const handleReset = () => {
        setSearch("");
        setSpecialization("");
        setDate("");
        router.push(pathname);
    };

    const hasActiveFilters = Boolean(search || specialization || date);

    return (
        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col md:flex-row items-stretch md:items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search doctor by name, hospital, or email..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
                />
            </div>

            {/* Specialization Filter */}
            <div className="relative sm:w-52">
                <Filter className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                    value={specialization}
                    onChange={(e) => handleFilterChange("specialization", e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                >
                    <option value="">All Specializations</option>
                    {specializations.map((spec) => (
                        <option key={spec} value={spec}>
                            {spec}
                        </option>
                    ))}
                </select>
            </div>

            {/* Date-wise Filter */}
            <div className="relative sm:w-44">
                <Calendar className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                    type="date"
                    value={date}
                    onChange={(e) => handleFilterChange("date", e.target.value)}
                    className="w-full pl-10 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                />
            </div>

            {/* Reset Button */}
            {hasActiveFilters && (
                <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition cursor-pointer"
                >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                </button>
            )}
        </div>
    );
}