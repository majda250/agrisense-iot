"use client"

import { useState } from "react"
import {
  Plus,
  Search,
  Filter,
  Radio,
  AlertTriangle,
  WifiOff,
  Wifi,
  ChevronRight,
  Battery,
  Clock,
  MapPin,
  Droplet,
  Thermometer,
  Cloud,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StatCard } from "@/components/stat-card"
import { cn } from "@/lib/utils"

interface Sensor {
  id: string
  name: string
  sensorId: string
  parcelle: string
  culture: string
  status: "online" | "defectueux" | "offline"
  battery?: number
  lastUpdate?: string
  icon: "humidity" | "temperature" | "weather"
}

const sensors: Sensor[] = [
  {
    id: "1",
    name: "Sonde d'humidité du sol - Parcelle 1",
    sensorId: "SHS-P1-001",
    parcelle: "Parcelle 1",
    culture: "Maïs",
    status: "online",
    battery: 78,
    lastUpdate: "Il y a 5 min",
    icon: "humidity",
  },
  {
    id: "2",
    name: "Station météo - Parcelle 1",
    sensorId: "MET-P1-002",
    parcelle: "Parcelle 1",
    culture: "Maïs",
    status: "online",
    battery: 92,
    lastUpdate: "Il y a 3 min",
    icon: "weather",
  },
  {
    id: "3",
    name: "Sonde d'humidité du sol - Parcelle 2",
    sensorId: "IDSHS-P2-001",
    parcelle: "Parcelle 2",
    culture: "Carottes",
    status: "online",
    battery: 65,
    lastUpdate: "Il y a 7 min",
    icon: "humidity",
  },
  {
    id: "4",
    name: "Capteur de température - Parcelle 2",
    sensorId: "TMP-P2-002",
    parcelle: "Parcelle 2",
    culture: "Carottes",
    status: "defectueux",
    lastUpdate: "Aucune réponse",
    icon: "temperature",
  },
  {
    id: "5",
    name: "Sonde d'humidité du sol - Parcelle 3",
    sensorId: "SHS-P3-001",
    parcelle: "Parcelle 3",
    culture: "Tomates",
    status: "online",
    battery: 80,
    lastUpdate: "Il y a 2 min",
    icon: "humidity",
  },
  {
    id: "6",
    name: "Capteur de température - Parcelle 3",
    sensorId: "TMP-P3-002",
    parcelle: "Parcelle 3",
    culture: "Tomates",
    status: "offline",
    lastUpdate: "Hors ligne",
    icon: "temperature",
  },
  {
    id: "7",
    name: "Sonde d'humidité du sol - Parcelle 4",
    sensorId: "SHS-P4-001",
    parcelle: "Parcelle 4",
    culture: "Raisins",
    status: "defectueux",
    lastUpdate: "Aucune réponse",
    icon: "humidity",
  },
  {
    id: "8",
    name: "Station météo - Parcelle 4",
    sensorId: "MET-P4-002",
    parcelle: "Parcelle 4",
    culture: "Raisins",
    status: "online",
    battery: 89,
    lastUpdate: "Il y a 4 min",
    icon: "weather",
  },
]

const sensorMapPositions = [
  { id: "1", x: 15, y: 35, status: "online" },
  { id: "2", x: 25, y: 45, status: "online" },
  { id: "3", x: 45, y: 25, status: "online" },
  { id: "4", x: 55, y: 40, status: "defectueux" },
  { id: "5", x: 50, y: 65, status: "online" },
  { id: "6", x: 40, y: 55, status: "offline" },
  { id: "7", x: 70, y: 30, status: "defectueux" },
  { id: "8", x: 85, y: 45, status: "online" },
]

const defectiveSensorDetails = {
  name: "Capteur de température - Parcelle 2",
  id: "TMP-P2-002",
  status: "Défectueux",
  lastResponse: "Il y a 2 jours",
  battery: "—",
  installedDate: "15/04/2024",
  location: {
    parcelle: "Parcelle 2 - Carottes",
    coordinates: "45.7642° N, 4.8357° E",
  },
  instructions: [
    "Localisez le capteur sur la carte (Parcelle 2 - Zone Est).",
    "Remplacez les piles ou le capteur défectueux.",
    "Appuyez sur le bouton de réinitialisation pendant 5 secondes.",
    'Vérifiez que le statut passe à "En ligne".',
  ],
}

function getSensorIcon(type: Sensor["icon"]) {
  switch (type) {
    case "humidity":
      return Droplet
    case "temperature":
      return Thermometer
    case "weather":
      return Cloud
    default:
      return Radio
  }
}

function getStatusBadge(status: Sensor["status"]) {
  switch (status) {
    case "online":
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
          En ligne
        </Badge>
      )
    case "defectueux":
      return (
        <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
          Défectueux
        </Badge>
      )
    case "offline":
      return (
        <Badge variant="secondary" className="bg-gray-100 text-gray-700">
          Hors ligne
        </Badge>
      )
  }
}

export default function CapteursPage() {
  const [selectedTab, setSelectedTab] = useState("all")
  const [selectedSensor, setSelectedSensor] = useState<string | null>("4")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredSensors = sensors.filter((sensor) => {
    if (selectedTab === "all") return true
    if (selectedTab === "online") return sensor.status === "online"
    if (selectedTab === "defectueux") return sensor.status === "defectueux"
    if (selectedTab === "offline") return sensor.status === "offline"
    return true
  })

  const onlineCount = sensors.filter((s) => s.status === "online").length
  const defectueuxCount = sensors.filter((s) => s.status === "defectueux").length
  const offlineCount = sensors.filter((s) => s.status === "offline").length

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Capteurs</h1>
          <p className="text-sm text-muted-foreground">
            {"Surveillez l'état et les données de vos capteurs en temps réel."}
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Ajouter un capteur
        </Button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard
          title="Capteurs totaux"
          value="18"
          subtitle="Sur toutes les parcelles"
          icon={Radio}
          iconBgColor="bg-primary/10"
          iconColor="text-primary"
        />
        <StatCard
          title="En ligne"
          value="14"
          subtitle="77.8%"
          icon={Wifi}
          iconBgColor="bg-green-100"
          iconColor="text-green-600"
        />
        <StatCard
          title="Défectueux"
          value="3"
          subtitle="16.7%"
          icon={AlertTriangle}
          iconBgColor="bg-red-100"
          iconColor="text-red-600"
        />
        <StatCard
          title="Hors ligne"
          value="1"
          subtitle="5.6%"
          icon={WifiOff}
          iconBgColor="bg-gray-100"
          iconColor="text-gray-600"
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-2 gap-6">
        {/* Left Column - Sensor List */}
        <Card>
          <CardContent className="p-0">
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <div className="border-b px-4 pt-4">
                <TabsList className="grid w-full grid-cols-4 bg-muted/50">
                  <TabsTrigger value="all">Tous ({sensors.length})</TabsTrigger>
                  <TabsTrigger value="online">En ligne ({onlineCount})</TabsTrigger>
                  <TabsTrigger value="defectueux">
                    Défectueux ({defectueuxCount})
                  </TabsTrigger>
                  <TabsTrigger value="offline">Hors ligne ({offlineCount})</TabsTrigger>
                </TabsList>
              </div>

              <div className="p-4 border-b">
                <div className="flex items-center gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Rechercher un capteur..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Filtrer
                  </Button>
                </div>
              </div>

              <TabsContent value={selectedTab} className="mt-0">
                <div className="divide-y max-h-[500px] overflow-auto">
                  {filteredSensors.map((sensor) => {
                    const Icon = getSensorIcon(sensor.icon)
                    const isSelected = selectedSensor === sensor.id
                    return (
                      <button
                        key={sensor.id}
                        className={cn(
                          "w-full flex items-center gap-4 p-4 text-left hover:bg-muted/50 transition-colors",
                          isSelected && "bg-muted/50"
                        )}
                        onClick={() => setSelectedSensor(sensor.id)}
                      >
                        <div
                          className={cn(
                            "flex h-10 w-10 items-center justify-center rounded-full",
                            sensor.status === "online"
                              ? "bg-blue-100"
                              : sensor.status === "defectueux"
                              ? "bg-red-100"
                              : "bg-gray-100"
                          )}
                        >
                          <Icon
                            className={cn(
                              "h-5 w-5",
                              sensor.status === "online"
                                ? "text-blue-600"
                                : sensor.status === "defectueux"
                                ? "text-red-600"
                                : "text-gray-600"
                            )}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-medium truncate">{sensor.name}</p>
                            {getStatusBadge(sensor.status)}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            ID: {sensor.sensorId}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {sensor.parcelle} - {sensor.culture}
                          </p>
                        </div>
                        <div className="text-right space-y-1">
                          {sensor.battery && (
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Battery className="h-4 w-4" />
                              {sensor.battery}%
                            </div>
                          )}
                          <div
                            className={cn(
                              "flex items-center gap-1 text-xs",
                              sensor.status === "defectueux"
                                ? "text-red-600"
                                : "text-muted-foreground"
                            )}
                          >
                            <Clock className="h-3 w-3" />
                            {sensor.lastUpdate}
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </button>
                    )
                  })}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Right Column - Map and Details */}
        <div className="space-y-6">
          {/* Sensor Map */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">
                Position des capteurs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative h-[280px] rounded-lg overflow-hidden">
                {/* Background - satellite-like texture */}
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
                  <defs>
                    <pattern
                      id="sensor-field-pattern"
                      patternUnits="userSpaceOnUse"
                      width="10"
                      height="10"
                    >
                      <rect width="10" height="10" fill="#4A7C59" />
                      <line
                        x1="0"
                        y1="0"
                        x2="10"
                        y2="0"
                        stroke="#3D6B4A"
                        strokeWidth="0.5"
                      />
                    </pattern>
                    {/* Plot colors */}
                    <linearGradient id="plot1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.5" />
                    </linearGradient>
                    <linearGradient id="plot2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#A855F7" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#A855F7" stopOpacity="0.5" />
                    </linearGradient>
                    <linearGradient id="plot3" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#EF4444" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#EF4444" stopOpacity="0.5" />
                    </linearGradient>
                    <linearGradient id="plot4" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.5" />
                    </linearGradient>
                    <linearGradient id="plot5" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#84CC16" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#84CC16" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                  <rect width="100" height="100" fill="url(#sensor-field-pattern)" />

                  {/* Simplified plot areas */}
                  <path d="M 5 40 L 15 25 L 35 30 L 35 55 L 15 60 Z" fill="url(#plot1)" />
                  <path
                    d="M 35 15 L 55 10 L 65 25 L 60 45 L 40 40 Z"
                    fill="url(#plot2)"
                  />
                  <path
                    d="M 40 50 L 60 45 L 70 60 L 65 80 L 45 75 Z"
                    fill="url(#plot3)"
                  />
                  <path
                    d="M 60 10 L 80 5 L 90 20 L 85 40 L 65 35 Z"
                    fill="url(#plot4)"
                  />
                  <path
                    d="M 80 30 L 95 25 L 98 45 L 92 60 L 78 55 Z"
                    fill="url(#plot5)"
                  />

                  {/* Sensor markers */}
                  {sensorMapPositions.map((pos) => (
                    <g key={pos.id}>
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r="3"
                        fill={
                          pos.status === "online"
                            ? "#22C55E"
                            : pos.status === "defectueux"
                            ? "#EF4444"
                            : "#9CA3AF"
                        }
                        stroke="white"
                        strokeWidth="1"
                        className={cn(
                          "cursor-pointer",
                          selectedSensor === pos.id && "stroke-2"
                        )}
                        onClick={() => setSelectedSensor(pos.id)}
                      />
                      {pos.status === "defectueux" && (
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r="5"
                          fill="none"
                          stroke="#EF4444"
                          strokeWidth="1"
                          className="animate-ping"
                        />
                      )}
                    </g>
                  ))}
                </svg>

                {/* Map controls */}
                <div className="absolute left-2 top-2 flex flex-col gap-1">
                  <Button variant="secondary" size="icon" className="h-7 w-7 bg-card">
                    +
                  </Button>
                  <Button variant="secondary" size="icon" className="h-7 w-7 bg-card">
                    -
                  </Button>
                </div>
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-6 mt-3 text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                  <span className="text-muted-foreground">En ligne</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <span className="text-muted-foreground">Défectueux</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-gray-400" />
                  <span className="text-muted-foreground">Hors ligne</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Selected Sensor Details */}
          {selectedSensor === "4" && (
            <Card className="border-red-200 bg-red-50/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium">
                  Capteur défectueux sélectionné
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
                    <Thermometer className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <p className="font-medium">{defectiveSensorDetails.name}</p>
                    <p className="text-sm text-muted-foreground">
                      ID: {defectiveSensorDetails.id}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Statut</p>
                    <Badge className="bg-red-100 text-red-700 hover:bg-red-100 mt-1">
                      {defectiveSensorDetails.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Dernière réponse</p>
                    <p className="font-medium">{defectiveSensorDetails.lastResponse}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Batterie</p>
                    <p className="font-medium">{defectiveSensorDetails.battery}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Installé le</p>
                    <p className="font-medium">{defectiveSensorDetails.installedDate}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Emplacement</p>
                  <p className="font-medium">{defectiveSensorDetails.location.parcelle}</p>
                  <p className="text-sm text-muted-foreground">
                    {defectiveSensorDetails.location.coordinates}
                  </p>
                  <Button variant="link" className="p-0 h-auto text-primary text-sm">
                    Voir sur la carte
                  </Button>
                </div>

                <div className="bg-card rounded-lg p-4 space-y-2">
                  <p className="font-medium text-sm">Informations pour remplacement</p>
                  <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                    {defectiveSensorDetails.instructions.map((instruction, i) => (
                      <li key={i}>{instruction}</li>
                    ))}
                  </ol>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90">
                  Marquer comme remplacé
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
