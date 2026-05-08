import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: LucideIcon
  iconBgColor?: string
  iconColor?: string
  trend?: {
    value: string
    positive?: boolean
  }
  action?: {
    label: string
    onClick?: () => void
  }
  className?: string
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBgColor = "bg-primary/10",
  iconColor = "text-primary",
  trend,
  action,
  className,
}: StatCardProps) {
  return (
    <div className={cn("rounded-xl border bg-card p-4", className)}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <div className="flex items-baseline gap-1">
            <p className="text-2xl font-semibold">{value}</p>
          </div>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
          {trend && (
            <p
              className={cn(
                "text-xs font-medium",
                trend.positive ? "text-primary" : "text-destructive"
              )}
            >
              {trend.value}
            </p>
          )}
          {action && (
            <button
              onClick={action.onClick}
              className="text-xs font-medium text-destructive hover:underline"
            >
              {action.label}
            </button>
          )}
        </div>
        {Icon && (
          <div className={cn("rounded-lg p-2", iconBgColor)}>
            <Icon className={cn("h-5 w-5", iconColor)} />
          </div>
        )}
      </div>
    </div>
  )
}
