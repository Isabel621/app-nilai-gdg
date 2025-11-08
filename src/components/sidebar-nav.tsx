"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, Users, Book, LayoutDashboard } from "lucide-react";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarContent,
} from "@/components/ui/sidebar";
import { useSidebar } from "@/components/ui/sidebar";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/students", label: "Students", icon: Users },
  { href: "/subjects", label: "Subjects", icon: Book },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { state } = useSidebar();

  const isActive = (href: string) => {
    return pathname === href;
  };

  return (
    <>
      <SidebarHeader className="hidden md:flex items-center gap-2 justify-center">
        <div className="flex-shrink-0 bg-primary text-primary-foreground p-2 rounded-lg">
          <GraduationCap className="w-6 h-6" />
        </div>
        <div className="flex flex-col">
          <h2 className="text-lg font-semibold tracking-tight text-primary">GradeCentral</h2>
        </div>
      </SidebarHeader>
      <SidebarContent className="justify-center">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={isActive(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="hidden md:flex justify-center">
        {state === "expanded" && (
            <div className="w-full text-center text-xs text-muted-foreground">
                Press <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                    <span className="text-xs">⌘</span>B
                </kbd> to toggle
            </div>
        )}
        <SidebarTrigger />
      </SidebarFooter>
    </>
  );
}
