import { Suspense } from "react";
import PortalShell from "@/components/PortalShell";

function PortalFallback() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center text-sm">
      Loading clinical portal...
    </div>
  );
}

export default function ProtectedGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<PortalFallback />}>
      <PortalShell>
        <Suspense
          fallback={
            <div className="py-12 text-center text-sm text-slate-400">
              Loading module data...
            </div>
          }
        >
          {children}
        </Suspense>
      </PortalShell>
    </Suspense>
  );
}