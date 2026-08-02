"use client"

import * as React from "react"
import { Moon, Sun, Monitor } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { SiteContent } from "@/src/lib/site-content"

interface ThemeToggleProps {
  content: SiteContent
  className?: string
  iconClassName?: string
}

export function ThemeToggle({
  content,
  className,
  iconClassName,
}: ThemeToggleProps) {
  const { theme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  )

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className={className || 'h-9 w-9'}>
        <span className="sr-only">{content.theme.toggle}</span>
      </Button>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={className || 'h-9 w-9'}
        >
          {theme === "dark" ? (
            <Moon className={iconClassName || 'h-5 w-5 text-muted-foreground transition-colors hover:text-foreground'} />
          ) : theme === "light" ? (
            <Sun className={iconClassName || 'h-5 w-5 text-muted-foreground transition-colors hover:text-foreground'} />
          ) : (
            <Monitor className={iconClassName || 'h-5 w-5 text-muted-foreground transition-colors hover:text-foreground'} />
          )}
          <span className="sr-only">{content.theme.toggle}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          <Sun className="mr-2 h-4 w-4" />
          {content.theme.light}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          <Moon className="mr-2 h-4 w-4" />
          {content.theme.dark}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          <Monitor className="mr-2 h-4 w-4" />
          {content.theme.system}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
