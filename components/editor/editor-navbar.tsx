"use client"

import { PanelLeftClose, PanelLeftOpen } from "lucide-react"

import { Button } from "@/components/ui/button"

interface EditorNavbarProps {
  isSidebarOpen: boolean
  onSidebarToggle: () => void
}

export function EditorNavbar({
  isSidebarOpen,
  onSidebarToggle,
}: EditorNavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center border-b border-border-default bg-bg-surface/95 backdrop-blur">
      <div className="flex w-1/3 items-center px-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={isSidebarOpen ? "Close project sidebar" : "Open project sidebar"}
          aria-expanded={isSidebarOpen}
          onClick={onSidebarToggle}
        >
          {isSidebarOpen ? (
            <PanelLeftClose className="h-5 w-5 text-copy-primary" strokeWidth={2.5} />
          ) : (
            <PanelLeftOpen className="h-5 w-5 text-copy-primary" strokeWidth={2.5} />
          )}
        </Button>
      </div>
      <div className="w-1/3" aria-hidden="true" />
      <div className="w-1/3" aria-hidden="true" />
    </header>
  )
}
