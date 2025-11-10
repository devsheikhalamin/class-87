"use client"

import * as React from "react"
import { Logs } from 'lucide-react';

import { NavMain } from "@/components/nav-main"
// import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
// import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "Md Alamin Sheikh",
    email: "dev.alamin100@gmail.com",
    avatar: "/avatars/shadcn.jpg",
  },

  navMain: [
    {
      title: "Blog Categories",
      url: "#",
      icon: Logs,
      isActive: false,
      items: [
        {
          title: "All Categories",
          url: "/me/all-Categories",
        },
        {
          title: "Create Category",
          url: "/me/create-category",
        },

      ],
    },
    {
      title: "Blogs",
      url: "#",
      icon: Logs,
      isActive: false,
      items: [
        {
          title: "All Blogs",
          url: "/me/all-blogs",
        },
        {
          title: "Create Blog",
          url: "/me/create-blog",
        },

      ],
    },

  ],

}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        {/* <TeamSwitcher teams={data.teams} /> */}
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavProjects projects={data.projects} /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
