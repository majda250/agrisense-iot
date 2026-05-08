"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Grid3X3,
  Leaf,
  Droplets,
  Radio,
  CloudSun,
  Bell,
  Lightbulb,
  FileText,
  Settings,
  HelpCircle,
  ChevronDown,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Parcelles", href: "/parcelles", icon: Grid3X3 },
  { name: "Cultures", href: "/cultures", icon: Leaf },
  { name: "Irrigation", href: "/irrigation", icon: Droplets },
  { name: "Capteurs", href: "/capteurs", icon: Radio },
  { name: "Météo", href: "/meteo", icon: CloudSun },
  { name: "Alertes", href: "/alertes", icon: Bell, badge: 3 },
  { name: "Recommandations", href: "/recommandations", icon: Lightbulb },
  { name: "Rapports", href: "/rapports", icon: FileText },
  { name: "Paramètres", href: "/parametres", icon: Settings },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex h-screen w-56 flex-col border-r border-sidebar-border bg-sidebar">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <Leaf className="h-5 w-5 text-primary-foreground" />
        </div>
        <span className="text-lg font-semibold text-primary">Agrisense</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-2 py-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="flex-1">{item.name}</span>
              {item.badge && (
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full text-xs font-medium",
                    isActive
                      ? "bg-primary-foreground text-primary"
                      : "bg-destructive text-destructive-foreground"
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* User Profile */}
      <div className="border-t border-sidebar-border p-3">
        <button className="flex w-full items-center gap-3 rounded-lg px-2 py-2 hover:bg-sidebar-accent">
          <Avatar className="h-9 w-9">
            <AvatarImage src="/placeholder-user.jpg" alt="Jean Dupont" />
            <AvatarFallback className="bg-primary/10 text-primary">JD</AvatarFallback>
          </Avatar>
          <div className="flex-1 text-left">
            <p className="text-sm font-medium text-sidebar-foreground">Jean Dupont</p>
            <p className="text-xs text-muted-foreground">Administrateur</p>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </button>
        
        {/* Notification indicator */}
        <div className="mt-2 flex items-center justify-center">
          <Bell className="h-5 w-5 text-warning" />
        </div>
      </div>

      {/* Help */}
      <div className="border-t border-sidebar-border p-3">
        <Link
          href="/aide"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <HelpCircle className="h-5 w-5" />
          <span>Aide</span>
        </Link>
      </div>
    </aside>
  )
}
