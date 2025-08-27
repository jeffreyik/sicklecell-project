"use client";

import LayoutWrapper from "@/components/layout"; // your enhanced layout with Navbar + Sidebar + Footer

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LayoutWrapper>{children}</LayoutWrapper>;
}
