"use client"

import { Plus, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface ProjectSidebarProps {
  isOpen: boolean
  onClose: () => void
}

function EmptyProjects() {
  return (
    <div className="flex min-h-32 items-center justify-center rounded-2xl border border-dashed border-border-default px-4 text-center text-sm text-copy-muted">
      No projects yet
    </div>
  )
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <aside
      aria-label="Project sidebar"
      aria-hidden={!isOpen}
      inert={!isOpen ? true : undefined}
      className={`fixed bottom-0 left-0 top-0 z-50 flex w-72 flex-col border-r border-border-default bg-bg-surface/95 shadow-2xl backdrop-blur transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "-translate-x-full pointer-events-none"
      }`}
    >
      <div className="flex h-16 items-center justify-between border-b border-border-default px-4">
        <h2 className="text-base font-semibold text-copy-primary">Projects</h2>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Close project sidebar"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </Button>
      </div>

      <Tabs defaultValue="my-projects" className="flex min-h-0 flex-1 flex-col p-4">
        <TabsList className="grid w-full grid-cols-2 bg-bg-subtle">
          <TabsTrigger value="my-projects">My Projects</TabsTrigger>
          <TabsTrigger value="shared">Shared</TabsTrigger>
        </TabsList>
        <TabsContent value="my-projects" className="flex-1">
          <EmptyProjects />
        </TabsContent>
        <TabsContent value="shared" className="flex-1">
          <EmptyProjects />
        </TabsContent>

        <Button type="button" className="mt-auto w-full">
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </Tabs>
    </aside>
  )
}
