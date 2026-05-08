"use client"

import { useState } from "react"
import {
  Grid2X2,
  Droplet,
  Droplets,
  Layers,
  AlertTriangle,
  Sun,
  Cloud,
  CloudRain,
  ChevronRight,
  Calendar,
  List,
  Leaf,
  Lightbulb,
  Carrot,
  Grape,
  Wheat,
  Cherry,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatCard } from "@/components/stat-card"
import { FarmMap } from "@/components/farm-map"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts"

const humidityData = [
  { date: "18 Mai", value: 55 },
  { date: "19 Mai", value: 52 },
  { date: "20 Mai", value: 58 },
  { date: "21 Mai", value: 60 },
  { date: "22 Mai", value: 65 },
  { date: "23 Mai", value: 63 },
  { date: "24 Mai", value: 62 },
]

const waterConsumptionData = [
  { day: "Lun", prevu: 120, reel: 115 },
  { day: "Mar", prevu: 140, reel: 135 },
  { day: "Mer", prevu: 160, reel: 150 },
  { day: "Jeu", prevu: 130, reel: 125 },
  { day: "Ven", prevu: 150, reel: 145 },
  { day: "Sam", prevu: 180, reel: 170 },
  { day: "Dim", prevu: 100, reel: 95 },
]

const weatherForecast = [
  { day: "Sam", date: "25 Mai", icon: Sun, temp: "22°", low: "14°", rain: "5 mm" },
  { day: "Dim", date: "26 Mai", icon: Sun, temp: "24°", low: "15°", rain: "0 mm" },
  { day: "Lun", date: "27 Mai", icon: Cloud, temp: "25°", low: "16°", rain: "2 mm" },
  { day: "Mar", date: "28 Mai", icon: Sun, temp: "23°", low: "14°", rain: "8 mm" },
  { day: "Mer", date: "29 Mai", icon: CloudRain, temp: "21°", low: "13°", rain: "1 mm" },
]

const irrigationRecommendations = [
  { icon: "🌽", name: "Maïs - Parcelle 1", area: "6.2 ha", amount: "12.5 mm", volume: "77.5 m³" },
  { icon: "🥕", name: "Carottes - Parcelle 2", area: "4.1 ha", amount: "8.0 mm", volume: "32.8 m³" },
  { icon: "🍅", name: "Tomates - Parcelle 3", area: "3.8 ha", amount: "10.0 mm", volume: "38.0 m³" },
  { icon: "🍇", name: "Raisins - Parcelle 4", area: "5.3 ha", amount: "9.5 mm", volume: "50.4 m³" },
  { icon: "🌾", name: "Blé - Parcelle 5", area: "5.1 ha", amount: "7.5 mm", volume: "38.3 m³" },
]

const recentAlerts = [
  {
    type: "warning",
    title: "Risque de stress hydrique",
    location: "Parcelle Tomates - Parcelle 3",
    time: "Il y a 2 heures",
  },
  {
    type: "error",
    title: "Humidité du sol faible",
    location: "Parcelle Blé - Parcelle 5",
    time: "Il y a 5 heures",
  },
]

export default function DashboardPage() {
  const [selectedPlot, setSelectedPlot] = useState<string | null>(null)

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            {"Vue d'ensemble de votre exploitation"}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" />
            24 Mai 2024
          </Button>
          <div className="flex items-center gap-2 rounded-lg bg-card px-3 py-2 border">
            <Sun className="h-5 w-5 text-yellow-500" />
            <span className="font-medium">22°C</span>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-5 gap-4">
        <StatCard
          title="Surface totale"
          value="24.5 ha"
          trend={{ value: "+2.5 ha ce mois", positive: true }}
          icon={Grid2X2}
          iconBgColor="bg-primary/10"
          iconColor="text-primary"
        />
        <StatCard
          title="Humidité moyenne du sol"
          value="62%"
          subtitle="Optimal"
          icon={Droplet}
          iconBgColor="bg-blue-100"
          iconColor="text-blue-600"
        />
        <StatCard
          title="Irrigation aujourd'hui"
          value="15.8 mm"
          subtitle="Recommandé"
          icon={Droplets}
          iconBgColor="bg-cyan-100"
          iconColor="text-cyan-600"
        />
        <StatCard
          title="Parcelles actives"
          value="6 / 7"
          subtitle="Actives"
          icon={Layers}
          iconBgColor="bg-green-100"
          iconColor="text-green-600"
        />
        <StatCard
          title="Alertes"
          value="2"
          action={{ label: "Voir les alertes" }}
          icon={AlertTriangle}
          iconBgColor="bg-red-100"
          iconColor="text-red-600"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Map */}
        <div className="col-span-2 space-y-6">
          <Card className="py-0">
            <CardHeader className="py-4 border-b flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <CardTitle className="text-base font-medium">
                  Carte de votre exploitation
                </CardTitle>
                <button className="text-muted-foreground hover:text-foreground">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <circle cx="12" cy="12" r="10" strokeWidth="2" />
                    <path strokeWidth="2" d="M12 16v-4M12 8h.01" />
                  </svg>
                </button>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <List className="h-4 w-4" />
                Vue liste
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <FarmMap
                className="h-[340px] rounded-none border-0"
                selectedPlot={selectedPlot || undefined}
                onPlotSelect={setSelectedPlot}
              />
            </CardContent>
          </Card>

          {/* Charts Row */}
          <div className="grid grid-cols-2 gap-6">
            {/* Humidity Chart */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-medium">
                    Humidité du sol
                  </CardTitle>
                  <span className="text-xs text-muted-foreground">
                    Moyenne des 7 derniers jours
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[180px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={humidityData}>
                      <defs>
                        <linearGradient id="humidityGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis
                        dataKey="date"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11 }}
                      />
                      <YAxis
                        domain={[0, 100]}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11 }}
                        tickFormatter={(v) => `${v}%`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="hsl(var(--chart-2))"
                        strokeWidth={2}
                        fill="url(#humidityGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 text-right">
                  <span className="text-2xl font-semibold">62%</span>
                </div>
              </CardContent>
            </Card>

            {/* Water Consumption Chart */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-medium">
                    {"Consommation d'eau"}
                  </CardTitle>
                  <span className="text-xs text-muted-foreground">Cette semaine</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[180px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={waterConsumptionData} barGap={4}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis
                        dataKey="day"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11 }}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11 }}
                        tickFormatter={(v) => `${v}`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Legend
                        iconType="circle"
                        iconSize={8}
                        wrapperStyle={{ fontSize: 11, paddingTop: 10 }}
                      />
                      <Bar
                        dataKey="prevu"
                        name="Prévu"
                        fill="hsl(var(--chart-2))"
                        opacity={0.4}
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="reel"
                        name="Réel"
                        fill="hsl(var(--chart-2))"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">m³</div>
              </CardContent>
            </Card>
          </div>

          {/* Weather and Alerts Row */}
          <div className="grid grid-cols-3 gap-6">
            {/* Weather Forecast */}
            <Card className="col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium">Prévisions météo</CardTitle>
                <p className="text-xs text-muted-foreground">Les 5 prochains jours</p>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between">
                  {weatherForecast.map((day) => (
                    <div key={day.day} className="flex flex-col items-center gap-1">
                      <span className="text-sm font-medium">{day.day}</span>
                      <span className="text-xs text-muted-foreground">{day.date}</span>
                      <day.icon className="h-8 w-8 text-yellow-500 my-2" />
                      <span className="text-lg font-semibold">{day.temp}</span>
                      <span className="text-xs text-muted-foreground">/ {day.low}</span>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                        <Droplet className="h-3 w-3" />
                        {day.rain}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Alerts */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  <CardTitle className="text-base font-medium">Alertes récentes</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentAlerts.map((alert, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-lg bg-muted/50 p-3"
                  >
                    <div
                      className={`mt-0.5 h-2 w-2 rounded-full ${
                        alert.type === "error" ? "bg-red-500" : "bg-yellow-500"
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{alert.title}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {alert.location}
                      </p>
                      <p className="text-xs text-muted-foreground">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Daily Tip */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="py-4 flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Lightbulb className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Conseil du jour</p>
                <p className="text-sm text-muted-foreground">
                  {"Les conditions sont idéales pour l'irrigation du maïs. Nous recommandons d'irriguer le matin pour une meilleure efficacité."}
                </p>
              </div>
              <Button variant="link" className="text-primary gap-1">
                Voir tous les conseils
                <ChevronRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Irrigation Recommendations */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">
                {"Recommandations d'irrigation"}
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Basé sur les données météo et capteurs
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {irrigationRecommendations.map((rec, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-2 border-b last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-lg">
                      {rec.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{rec.name}</p>
                      <p className="text-xs text-muted-foreground">{rec.area}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{rec.amount}</p>
                    <p className="text-xs text-muted-foreground">{rec.volume}</p>
                  </div>
                </div>
              ))}

              <div className="flex items-center justify-between pt-3 border-t">
                <span className="text-sm text-muted-foreground">{"Total aujourd'hui"}</span>
                <div className="text-right">
                  <p className="text-lg font-semibold">47.5 mm</p>
                  <p className="text-xs text-muted-foreground">237.0 m³</p>
                </div>
              </div>

              <Button className="w-full mt-2">
                {"Appliquer l'irrigation recommandée"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
