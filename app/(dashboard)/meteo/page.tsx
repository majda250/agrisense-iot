"use client"

import {
  Sun,
  Cloud,
  CloudRain,
  CloudSun,
  Wind,
  Droplet,
  Thermometer,
  Eye,
  Gauge,
  Sunrise,
  Snowflake,
  Zap,
  RefreshCw,
  MapPin,
  Calendar,
  ChevronDown,
  AlertTriangle,
  Lightbulb,
  ChevronRight,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const hourlyForecast = [
  { time: "08:00", icon: Sun, temp: 18, feels: 18, humidity: 70, wind: "8", rain: 0 },
  { time: "09:00", icon: Sun, temp: 20, feels: 20, humidity: 65, wind: "10", rain: 0 },
  { time: "10:00", icon: Sun, temp: 22, feels: 22, humidity: 60, wind: "12", rain: 0 },
  { time: "11:00", icon: Sun, temp: 23, feels: 24, humidity: 55, wind: "14", rain: 0 },
  { time: "12:00", icon: Sun, temp: 24, feels: 25, humidity: 50, wind: "16", rain: 0 },
  { time: "13:00", icon: Sun, temp: 25, feels: 26, humidity: 48, wind: "18", rain: 0 },
  { time: "14:00", icon: CloudSun, temp: 26, feels: 27, humidity: 45, wind: "20", rain: 0 },
  { time: "15:00", icon: CloudSun, temp: 26, feels: 27, humidity: 45, wind: "18", rain: 0 },
  { time: "16:00", icon: CloudSun, temp: 25, feels: 26, humidity: 48, wind: "16", rain: 0 },
  { time: "17:00", icon: Cloud, temp: 24, feels: 24, humidity: 55, wind: "12", rain: 0 },
  { time: "18:00", icon: Cloud, temp: 24, feels: 24, humidity: 55, wind: "12", rain: 0 },
  { time: "19:00", icon: Cloud, temp: 20, feels: 20, humidity: 65, wind: "10", rain: 0 },
]

const weeklyForecast = [
  {
    day: "Aujourd'hui",
    icon: Sun,
    tempMin: 14,
    tempMax: 26,
    rainProbability: 0,
    wind: 14,
    humidity: 62,
  },
  {
    day: "Samedi 25 Mai",
    icon: CloudSun,
    tempMin: 15,
    tempMax: 27,
    rainProbability: 10,
    wind: 16,
    humidity: 58,
  },
  {
    day: "Dimanche 26 Mai",
    icon: CloudSun,
    tempMin: 16,
    tempMax: 28,
    rainProbability: 20,
    wind: 18,
    humidity: 56,
  },
  {
    day: "Lundi 27 Mai",
    icon: Cloud,
    tempMin: 15,
    tempMax: 24,
    rainProbability: 60,
    wind: 20,
    humidity: 70,
  },
  {
    day: "Mardi 28 Mai",
    icon: CloudRain,
    tempMin: 14,
    tempMax: 22,
    rainProbability: 70,
    wind: 18,
    humidity: 75,
  },
  {
    day: "Mercredi 29 Mai",
    icon: CloudSun,
    tempMin: 13,
    tempMax: 23,
    rainProbability: 30,
    wind: 14,
    humidity: 65,
  },
  {
    day: "Jeudi 30 Mai",
    icon: Sun,
    tempMin: 14,
    tempMax: 25,
    rainProbability: 10,
    wind: 12,
    humidity: 60,
  },
]

const weatherDetails = [
  { label: "Point de rosée", value: "15 °C", icon: Droplet },
  { label: "Pression atmosphérique", value: "1015 hPa", icon: Gauge },
  { label: "Visibilité", value: "16 km", icon: Eye },
  { label: "Indice UV", value: "6", sublabel: "Élevé", icon: Sun },
  { label: "Évapotranspiration (ET0)", value: "5.2 mm", sublabel: "Aujourd'hui", icon: Thermometer },
  { label: "Rayonnement solaire", value: "650 W/m²", sublabel: "Aujourd'hui", icon: Zap },
  { label: "Heures d'ensoleillement", value: "10.5 h", sublabel: "Aujourd'hui", icon: Sunrise },
  { label: "Risques de gel", value: "0%", sublabel: "Aucun risque", icon: Snowflake },
]

export default function MeteoPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Météo</h1>
          <p className="text-sm text-muted-foreground">
            Conditions météorologiques actuelles et prévisions pour vos parcelles.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <MapPin className="h-4 w-4" />
            Parcelle 1 - Maïs
            <ChevronDown className="h-4 w-4" />
          </Button>
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" />
            24 Mai 2024
            <ChevronDown className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Current Conditions and Day Summary */}
      <div className="grid grid-cols-2 gap-6">
        {/* Current Conditions */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-medium">Conditions actuelles</CardTitle>
              <span className="text-xs text-muted-foreground">
                Dernière mise à jour : 24 Mai 2024 à 09:30
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-4">
                <Sun className="h-20 w-20 text-yellow-500" />
                <div>
                  <p className="text-5xl font-light">22°C</p>
                  <p className="text-lg text-muted-foreground">Ensoleillé</p>
                </div>
              </div>

              <div className="flex-1 grid grid-cols-4 gap-4 border-l pl-8">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Ressenti</p>
                  <p className="text-lg font-medium">23°C</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Humidité</p>
                  <p className="text-lg font-medium">62%</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Vent</p>
                  <p className="text-lg font-medium">14 km/h</p>
                  <p className="text-xs text-muted-foreground">Nord-Ouest</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
                    <Zap className="h-3 w-3" />
                    Pluie
                  </p>
                  <p className="text-lg font-medium">0 mm</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Day Summary */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium">Résumé du jour</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-6 gap-4">
              <div className="text-center">
                <Thermometer className="h-6 w-6 mx-auto text-muted-foreground" />
                <p className="text-sm text-muted-foreground mt-2">Température</p>
                <p className="font-medium">14°C / 26°C</p>
                <p className="text-xs text-muted-foreground">Min / Max</p>
              </div>
              <div className="text-center">
                <Droplet className="h-6 w-6 mx-auto text-muted-foreground" />
                <p className="text-sm text-muted-foreground mt-2">Humidité</p>
                <p className="font-medium">45% / 78%</p>
                <p className="text-xs text-muted-foreground">Min / Max</p>
              </div>
              <div className="text-center">
                <Wind className="h-6 w-6 mx-auto text-muted-foreground" />
                <p className="text-sm text-muted-foreground mt-2">Vent</p>
                <p className="font-medium">8 - 20 km/h</p>
                <p className="text-xs text-muted-foreground">Min / Max</p>
              </div>
              <div className="text-center">
                <CloudRain className="h-6 w-6 mx-auto text-muted-foreground" />
                <p className="text-sm text-muted-foreground mt-2">Pluie</p>
                <p className="font-medium">0 mm</p>
                <p className="text-xs text-muted-foreground">Total prévu</p>
              </div>
              <div className="text-center">
                <Sun className="h-6 w-6 mx-auto text-muted-foreground" />
                <p className="text-sm text-muted-foreground mt-2">Rayonnement</p>
                <p className="font-medium">8.2 kWh/m²</p>
                <p className="text-xs text-muted-foreground">Total prévu</p>
              </div>
              <div className="text-center invisible">
                {/* Placeholder for alignment */}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Hourly Forecast and Weekly Forecast */}
      <div className="grid grid-cols-2 gap-6">
        {/* Hourly Forecast */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium">Prévisions horaires</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16"></TableHead>
                    {hourlyForecast.map((hour) => (
                      <TableHead key={hour.time} className="text-center px-2 min-w-[50px]">
                        {hour.time}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium"></TableCell>
                    {hourlyForecast.map((hour) => (
                      <TableCell key={hour.time} className="text-center p-2">
                        <hour.icon className="h-6 w-6 mx-auto text-yellow-500" />
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-xs text-muted-foreground">
                      Température (°C)
                    </TableCell>
                    {hourlyForecast.map((hour) => (
                      <TableCell key={hour.time} className="text-center text-sm">
                        {hour.temp}
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-xs text-muted-foreground">
                      Ressenti (°C)
                    </TableCell>
                    {hourlyForecast.map((hour) => (
                      <TableCell key={hour.time} className="text-center text-sm">
                        {hour.feels}
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-xs text-muted-foreground">
                      Humidité (%)
                    </TableCell>
                    {hourlyForecast.map((hour) => (
                      <TableCell key={hour.time} className="text-center text-sm">
                        {hour.humidity}
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-xs text-muted-foreground">
                      Vent (km/h)
                    </TableCell>
                    {hourlyForecast.map((hour) => (
                      <TableCell key={hour.time} className="text-center text-sm">
                        <span className="inline-flex items-center gap-1">
                          <Wind className="h-3 w-3" />
                          {hour.wind}
                        </span>
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-xs text-muted-foreground">
                      Pluie (mm)
                    </TableCell>
                    {hourlyForecast.map((hour) => (
                      <TableCell key={hour.time} className="text-center text-sm">
                        {hour.rain}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Forecast */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium">Prévisions sur 7 jours</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Jour</TableHead>
                  <TableHead className="text-center">
                    <span className="text-xs">Temp.</span>
                    <br />
                    <span className="text-xs text-muted-foreground">Min / Max</span>
                  </TableHead>
                  <TableHead className="text-center">
                    <span className="text-xs">Probabilité</span>
                  </TableHead>
                  <TableHead className="text-center">
                    <span className="text-xs">Vent</span>
                    <br />
                    <span className="text-xs text-muted-foreground">Moyen</span>
                  </TableHead>
                  <TableHead className="text-center">
                    <span className="text-xs">Humidité</span>
                    <br />
                    <span className="text-xs text-muted-foreground">Moyenne</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {weeklyForecast.map((day) => (
                  <TableRow key={day.day}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <day.icon className="h-5 w-5 text-yellow-500" />
                        {day.day}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      {day.tempMin}° / {day.tempMax}°
                    </TableCell>
                    <TableCell className="text-center">{day.rainProbability}%</TableCell>
                    <TableCell className="text-center">{day.wind} km/h</TableCell>
                    <TableCell className="text-center">{day.humidity}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Weather Details and Precipitation Map */}
      <div className="grid grid-cols-2 gap-6">
        {/* Weather Details */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium">Détails météorologiques</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-4">
              {weatherDetails.map((detail, i) => (
                <div key={i} className="rounded-lg bg-muted/50 p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-2">{detail.label}</p>
                  <p className="text-xl font-semibold">{detail.value}</p>
                  <detail.icon className="h-6 w-6 mx-auto mt-2 text-primary" />
                  {detail.sublabel && (
                    <p className="text-xs text-muted-foreground mt-1">{detail.sublabel}</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Precipitation Map */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-medium">
                Carte des précipitations
              </CardTitle>
              <Button variant="outline" size="sm" className="gap-2">
                Prochaines 24h
                <ChevronDown className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative h-[200px] rounded-lg overflow-hidden bg-gradient-to-br from-green-100 to-blue-100">
              {/* Placeholder map */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <MapPin className="h-8 w-8 text-primary" />
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary/20 animate-ping" />
                </div>
              </div>

              {/* Map controls */}
              <div className="absolute left-2 top-2 flex flex-col gap-1">
                <Button variant="secondary" size="icon" className="h-7 w-7 bg-card">
                  +
                </Button>
                <Button variant="secondary" size="icon" className="h-7 w-7 bg-card">
                  -
                </Button>
              </div>

              {/* Legend */}
              <div className="absolute right-2 top-2 bg-card/90 rounded p-2 text-xs">
                <p className="font-medium mb-1">Pluie (mm)</p>
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-2 bg-blue-900 rounded-sm" />
                    <span>100</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-2 bg-blue-600 rounded-sm" />
                    <span>50</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-2 bg-blue-400 rounded-sm" />
                    <span>25</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-2 bg-blue-200 rounded-sm" />
                    <span>5</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-2 bg-gray-100 rounded-sm" />
                    <span>0</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts and Tips */}
      <div className="grid grid-cols-2 gap-6">
        {/* Weather Alerts */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-yellow-500" />
              <CardTitle className="text-base font-medium">Alertes météo</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                <Sun className="h-5 w-5 text-green-600" />
              </div>
              <p className="text-sm">Aucune alerte météo en cours pour cette parcelle.</p>
            </div>
          </CardContent>
        </Card>

        {/* Weather Tip */}
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-primary" />
              <CardTitle className="text-base font-medium">Conseil météo</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Conditions idéales pour les activités agricoles. Profitez de cette journée ensoleillée !
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
