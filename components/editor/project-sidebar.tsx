"use client"

import { Plus, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

interface ProjectSidebarProps {
  isOpen: boolean
  onClose: () => void
}

function EmptyProjectsState() {
  return (
    <div className="flex flex-1 items-center justify-center px-5 text-center text-sm text-copy-muted">
      No projects to show yet.
    </div>
  )
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <aside
      aria-hidden={!isOpen}
      className={cn(
        "absolute inset-y-3 left-3 z-10 flex w-80 flex-col rounded-2xl border border-surface-border bg-surface shadow-2xl transition-transform duration-200 ease-out",
        isOpen ? "translate-x-0" : "-translate-x-[calc(100%+1.5rem)]"
      )}
    >
      <div className="flex h-12 items-center justify-between border-b border-surface-border px-4">
        <h2 className="text-sm font-medium text-copy-primary">Projects</h2>
        <Button aria-label="Close project sidebar" onClick={onClose} size="icon-sm" variant="ghost">
          <X className="h-5 w-5" />
        </Button>
      </div>

      <Tabs className="min-h-0 flex-1 p-3" defaultValue="my-projects">
        <TabsList className="w-full" variant="line">
          <TabsTrigger className="flex-1" value="my-projects">
            My Projects
          </TabsTrigger>
          <TabsTrigger className="flex-1" value="shared">
            Shared
          </TabsTrigger>
        </TabsList>
        <TabsContent className="flex min-h-0 flex-1" value="my-projects">
          <EmptyProjectsState />
        </TabsContent>
        <TabsContent className="flex min-h-0 flex-1" value="shared">
          <EmptyProjectsState />
        </TabsContent>
      </Tabs>

      <div className="border-t border-surface-border p-3">
        <Button className="w-full" size="lg">
          <Plus className="h-4 w-4" />
          New project
        </Button>
      </div>
    </aside>
  )
}
