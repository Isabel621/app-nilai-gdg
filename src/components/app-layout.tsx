"use client"

import * as React from "react"
import { Sidebar, SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { SidebarNav } from "@/components/sidebar-nav"

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen">
        <Sidebar>
          <SidebarNav />
        </Sidebar>
        <SidebarInset>
            <div className="p-4 md:p-6">
                <div className="md:hidden pb-4">
                    <SidebarTrigger />
                </div>
                {children}
            </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
