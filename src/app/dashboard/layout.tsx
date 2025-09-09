// app/dashboard/layout.tsx
import type { Metadata } from "next";
import { cookies } from "next/headers";
import AppSidebar from "@/components/layout/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";
import Navbar from "@/components/layout/navbar";
export const metadata: Metadata = {
  title: "Airpro Dashboard",
  description: "Airpro Dashboard",
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Read sidebar state from cookies
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <AppSidebar />
      <SidebarInset>
        <Navbar />
        {/* Page main content */}
        {children}
        {/* Page main content ends */}
      </SidebarInset>
    </SidebarProvider>
  );
}
