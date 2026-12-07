import { serverFetch } from "@/lib/serverFetch";
import Sidebar from "./SideBar";
import Navbar from "./NavBar";

interface MeResponse {
  success: boolean;
  data?: {
    name?: string;
    email?: string;
  };
}

export default async function PortalShell({
  children,
}: {
  children: React.ReactNode;
}) {
  let adminData: MeResponse["data"] = undefined;

  try {
    const res = await serverFetch<MeResponse>("/api/v1/auth/me");
    adminData = res?.data;
  } catch {
    // serverFetch redirects automatically if 401/unauthenticated
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar adminName={adminData?.name} adminEmail={adminData?.email} />
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}