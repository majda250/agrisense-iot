"use client"

import { useState } from "react"
import { Plus, Minus, Layers, Crosshair, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Plot {
  id: string
  name: string
  area: string
  color: string
  emoji: string
  path: string
  centerX: number
  centerY: number
}

interface Alert {
  id: string
  plotId: string
  type: "warning" | "danger"
  x: number
  y: number
  message: string
}

const plots: Plot[] = [
  {
    id: "mais",
    name: "Maïs",
    area: "6.2 ha",
    color: "#F59E0B",
    emoji: "🌽",
    path: "M 40 200 L 100 130 L 180 140 L 200 220 L 160 290 L 60 270 Z",
    centerX: 120,
    centerY: 210,
  },
  {
    id: "carottes",
    name: "Carottes",
    area: "4.1 ha",
    color: "#A855F7",
    emoji: "🥕",
    path: "M 180 80 L 320 50 L 360 110 L 340 170 L 200 160 L 180 140 Z",
    centerX: 270,
    centerY: 110,
  },
  {
    id: "tomates",
    name: "Tomates",
    area: "3.8 ha",
    color: "#EF4444",
    emoji: "🍅",
    path: "M 220 200 L 340 170 L 380 230 L 360 310 L 240 300 L 200 240 Z",
    centerX: 290,
    centerY: 245,
  },
  {
    id: "raisins",
    name: "Raisins",
    area: "5.3 ha",
    color: "#8B5CF6",
    emoji: "🍇",
    path: "M 360 50 L 500 30 L 540 90 L 520 170 L 380 160 L 360 110 Z",
    centerX: 450,
    centerY: 100,
  },
  {
    id: "ble",
    name: "Blé",
    area: "5.1 ha",
    color: "#84CC16",
    emoji: "🌾",
    path: "M 520 90 L 610 70 L 640 130 L 620 220 L 540 200 L 520 170 Z",
    centerX: 575,
    centerY: 145,
  },
]

const alerts: Alert[] = [
  {
    id: "alert-1",
    plotId: "tomates",
    type: "warning",
    x: 260,
    y: 270,
    message: "Risque de stress hydrique",
  },
  {
    id: "alert-2",
    plotId: "ble",
    type: "danger",
    x: 590,
    y: 180,
    message: "Humidité du sol faible",
  },
]

interface FarmMapProps {
  onPlotSelect?: (plotId: string) => void
  selectedPlot?: string
  showLegend?: boolean
  showAlerts?: boolean
  className?: string
}

export function FarmMap({
  onPlotSelect,
  selectedPlot,
  showLegend = true,
  showAlerts = true,
  className,
}: FarmMapProps) {
  const [zoom, setZoom] = useState(1)
  const [hoveredPlot, setHoveredPlot] = useState<string | null>(null)

  return (
    <div className={cn("relative rounded-lg border bg-card overflow-hidden", className)}>
      {/* Map Controls */}
      <div className="absolute left-3 top-3 z-10 flex flex-col gap-1">
        <Button
          variant="secondary"
          size="icon"
          className="h-8 w-8 bg-card shadow-sm"
          onClick={() => setZoom((z) => Math.min(z + 0.2, 2))}
        >
          <Plus className="h-4 w-4" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          className="h-8 w-8 bg-card shadow-sm"
          onClick={() => setZoom((z) => Math.max(z - 0.2, 0.5))}
        >
          <Minus className="h-4 w-4" />
        </Button>
        <Button variant="secondary" size="icon" className="h-8 w-8 bg-card shadow-sm">
          <Layers className="h-4 w-4" />
        </Button>
        <Button variant="secondary" size="icon" className="h-8 w-8 bg-card shadow-sm">
          <Crosshair className="h-4 w-4" />
        </Button>
      </div>

      {/* Map SVG */}
      <svg
        viewBox="0 0 680 340"
        className="h-full w-full"
        style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}
      >
        {/* Background - satellite-like texture */}
        <defs>
          <pattern id="field-pattern" patternUnits="userSpaceOnUse" width="20" height="20">
            <rect width="20" height="20" fill="#4A7C59" />
            <line x1="0" y1="0" x2="20" y2="0" stroke="#3D6B4A" strokeWidth="1" />
            <line x1="0" y1="10" x2="20" y2="10" stroke="#3D6B4A" strokeWidth="0.5" />
          </pattern>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.3" />
          </filter>
        </defs>
        <rect width="100%" height="100%" fill="url(#field-pattern)" />

        {/* Plot areas */}
        {plots.map((plot) => (
          <g key={plot.id}>
            <path
              d={plot.path}
              fill={plot.color}
              fillOpacity={hoveredPlot === plot.id || selectedPlot === plot.id ? 0.9 : 0.75}
              stroke={selectedPlot === plot.id ? "#ffffff" : plot.color}
              strokeWidth={selectedPlot === plot.id ? 3 : 2}
              className="cursor-pointer transition-all duration-200"
              onMouseEnter={() => setHoveredPlot(plot.id)}
              onMouseLeave={() => setHoveredPlot(null)}
              onClick={() => onPlotSelect?.(plot.id)}
            />
            
            {/* Emoji icon */}
            <text
              x={plot.centerX}
              y={plot.centerY - 20}
              textAnchor="middle"
              className="pointer-events-none text-3xl"
              style={{ filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.3))" }}
            >
              {plot.emoji}
            </text>
            
            {/* Plot name */}
            <text
              x={plot.centerX}
              y={plot.centerY + 10}
              textAnchor="middle"
              className="pointer-events-none fill-white text-sm font-semibold"
              style={{ textShadow: "0 1px 3px rgba(0,0,0,0.7)" }}
            >
              {plot.name}
            </text>
            
            {/* Area */}
            <text
              x={plot.centerX}
              y={plot.centerY + 28}
              textAnchor="middle"
              className="pointer-events-none fill-white/90 text-xs font-medium"
              style={{ textShadow: "0 1px 2px rgba(0,0,0,0.6)" }}
            >
              {plot.area}
            </text>
          </g>
        ))}

        {/* Alert markers */}
        {showAlerts && alerts.map((alert) => (
          <g key={alert.id} className="cursor-pointer">
            {/* Alert background circle */}
            <circle
              cx={alert.x}
              cy={alert.y}
              r="16"
              fill={alert.type === "danger" ? "#EF4444" : "#F59E0B"}
              filter="url(#shadow)"
            />
            {/* Alert icon */}
            <g transform={`translate(${alert.x - 8}, ${alert.y - 8})`}>
              <AlertTriangle className="h-4 w-4 text-white" fill="white" stroke="none" />
              <path
                d="M8 1.5L15 14H1L8 1.5Z"
                fill="none"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line x1="8" y1="6" x2="8" y2="9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="8" cy="11.5" r="0.75" fill="white" />
            </g>
          </g>
        ))}
      </svg>

      {/* Legend */}
      {showLegend && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-4 rounded-lg bg-card/95 px-4 py-2.5 shadow-md backdrop-blur-sm border">
          {plots.map((plot) => (
            <div key={plot.id} className="flex items-center gap-1.5">
              <span className="text-base">{plot.emoji}</span>
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: plot.color }}
              />
              <span className="text-xs text-muted-foreground">
                {plot.name}
              </span>
              <span className="text-xs font-medium">{plot.area}</span>
            </div>
          ))}
        </div>
      )}

      {/* Alert legend */}
      {showAlerts && alerts.length > 0 && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-3 rounded-lg bg-card/95 px-3 py-1.5 shadow-sm backdrop-blur-sm border text-xs">
          <div className="flex items-center gap-1">
            <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            <span className="text-muted-foreground">Avertissement</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
            <span className="text-muted-foreground">Critique</span>
          </div>
        </div>
      )}
    </div>
  )
}
