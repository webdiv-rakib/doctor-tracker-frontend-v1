import PortalShell from "@/components/PortalShell";


export default function ProtectedGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PortalShell>{children}</PortalShell>;
}