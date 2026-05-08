"use client"

import { useState } from "react"
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Eye,
  ChevronDown,
  Leaf,
  Grid2X2,
  CheckCircle,
  AlertCircle,
  Calendar,
  Droplet,
  Sparkles,
  Bug,
  ChevronRight,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { StatCard } from "@/components/stat-card"
import { FarmMap } from "@/components/farm-map"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const cultures = [
  {
    id: "1",
    icon: "🌽",
    name: "Maïs",
    parcelle: "Parcelle 1",
    surface: "6.2 ha",
    dateSemis: "15 Mars 2024",
    stadeActuel: "Croissance végétative (V6)",
    sante: "Bonne",
    santeColor: "bg-green-500",
    avancement: 45,
  },
  {
    id: "2",
    icon: "🥕",
    name: "Carottes",
    parcelle: "Parcelle 2",
    surface: "4.1 ha",
    dateSemis: "20 Mars 2024",
    stadeActuel: "Développement des racines",
    sante: "À surveiller",
    santeColor: "bg-yellow-500",
    avancement: 60,
  },
  {
    id: "3",
    icon: "🍅",
    name: "Tomates",
    parcelle: "Parcelle 3",
    surface: "3.8 ha",
    dateSemis: "10 Mars 2024",
    stadeActuel: "Floraison",
    sante: "Bonne",
    santeColor: "bg-green-500",
    avancement: 70,
  },
  {
    id: "4",
    icon: "🍇",
    name: "Raisins",
    parcelle: "Parcelle 4",
    surface: "5.3 ha",
    dateSemis: "05 Mars 2024",
    stadeActuel: "Débourrement",
    sante: "Bonne",
    santeColor: "bg-green-500",
    avancement: 30,
  },
  {
    id: "5",
    icon: "🌾",
    name: "Blé",
    parcelle: "Parcelle 5",
    surface: "5.1 ha",
    dateSemis: "12 Fév. 2024",
    stadeActuel: "Montaison",
    sante: "Bonne",
    santeColor: "bg-green-500",
    avancement: 55,
  },
]

const selectedCultureDetails = {
  name: "Maïs - Parcelle 1",
  status: "En bonne santé",
  surface: "6.2 ha",
  variete: "Pioneer P1197",
  dateSemis: "15 Mars 2024",
  stadeActuel: "Croissance végétative (V6)",
  prochaineEtape: "Épiaison (V10)",
  prochaineEtapeDans: "Dans ~10 jours",
  avancement: 45,
  joursTotaux: 100,
  joursEcoules: 45,
  indicateurs: [
    { label: "Santé de la culture", value: "Bonne", color: "bg-green-500", type: "bar" },
    { label: "Humidité du sol", value: "62%", icon: Sparkles, color: "text-primary" },
    { label: "Nutrition", value: "Optimale", icon: Sparkles, color: "text-primary" },
    { label: "Risque maladies", value: "Faible", color: "bg-green-500", type: "dot" },
  ],
  recommandations: [
    {
      icon: Droplet,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      title: "Irrigation",
      subtitle: "Done tannée",
      action: "Irriguer dans 2 jours",
      detail: "Quantité recommandée : 18 mm",
    },
    {
      icon: Leaf,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      title: "Fertilisation",
      subtitle: "Mar bonne",
      action: "Appliquer de l'azote dans 5 jours",
      detail: "Dose recommandée : 120 kg/ha",
    },
    {
      icon: Bug,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      title: "Surveillance",
      subtitle: "Bonne",
      action: "Vérifier la présence de pyrale",
      detail: "Risque modéré cette semaine",
    },
  ],
}

export default function CulturesPage() {
  const [selectedCulture, setSelectedCulture] = useState("mais")
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Cultures</h1>
          <p className="text-sm text-muted-foreground">
            Suivez et gérez vos cultures tout au long de leur cycle.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            Saison
            <span className="font-medium">Printemps 2024</span>
            <ChevronDown className="h-4 w-4" />
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Ajouter une culture
          </Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-5 gap-4">
        <StatCard
          title="Total des cultures"
          value="5"
          subtitle="Sur 18.4 ha"
          icon={Leaf}
          iconBgColor="bg-primary/10"
          iconColor="text-primary"
        />
        <StatCard
          title="Surface cultivée"
          value="18.4 ha"
          subtitle="78% de la surface totale"
          icon={Grid2X2}
          iconBgColor="bg-blue-100"
          iconColor="text-blue-600"
        />
        <StatCard
          title="En bonne santé"
          value="4"
          subtitle="80% des cultures"
          icon={CheckCircle}
          iconBgColor="bg-green-100"
          iconColor="text-green-600"
        />
        <StatCard
          title="À surveiller"
          value="1"
          subtitle="20% des cultures"
          icon={AlertCircle}
          iconBgColor="bg-yellow-100"
          iconColor="text-yellow-600"
        />
        <StatCard
          title="Récoltes prévues"
          value="2"
          subtitle="Dans les 30 prochains jours"
          icon={Calendar}
          iconBgColor="bg-primary/10"
          iconColor="text-primary"
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Map and Table */}
        <div className="col-span-2 space-y-6">
          {/* Map */}
          <Card className="py-0">
            <CardHeader className="py-4 border-b">
              <CardTitle className="text-base font-medium">Carte des cultures</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <FarmMap
                className="h-[300px] rounded-none border-0"
                selectedPlot={selectedCulture}
                onPlotSelect={setSelectedCulture}
              />
            </CardContent>
          </Card>

          {/* Table */}
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-medium">
                  Toutes les cultures
                </CardTitle>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Rechercher une culture..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-64 pl-9"
                    />
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Filtrer
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Culture</TableHead>
                    <TableHead>Parcelle</TableHead>
                    <TableHead>Surface</TableHead>
                    <TableHead>Date de semis</TableHead>
                    <TableHead>Stade actuel</TableHead>
                    <TableHead>Santé</TableHead>
                    <TableHead>Avancement</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cultures.map((culture) => (
                    <TableRow key={culture.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{culture.icon}</span>
                          <span className="font-medium">{culture.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>{culture.parcelle}</TableCell>
                      <TableCell>{culture.surface}</TableCell>
                      <TableCell>{culture.dateSemis}</TableCell>
                      <TableCell className="max-w-[180px] truncate">
                        {culture.stadeActuel}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div
                            className={`h-2 w-2 rounded-full ${culture.santeColor}`}
                          />
                          <span className="text-sm">{culture.sante}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={culture.avancement} className="w-16 h-2" />
                          <span className="text-sm text-muted-foreground">
                            {culture.avancement}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="flex items-center justify-between pt-4 text-sm text-muted-foreground">
                <span>Affichage de 1 à 5 sur 5 cultures</span>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" className="h-8 w-8" disabled>
                    {"<"}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 bg-primary text-primary-foreground"
                  >
                    1
                  </Button>
                  <Button variant="outline" size="icon" className="h-8 w-8" disabled>
                    {">"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Selected Culture Details */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-base font-medium">
                Détails de la culture sélectionnée
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Culture Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-xl">
                    🌽
                  </div>
                  <div>
                    <p className="font-medium">{selectedCultureDetails.name}</p>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                      {selectedCultureDetails.status}
                    </Badge>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Surface</p>
                  <p className="font-medium">{selectedCultureDetails.surface}</p>
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-xs text-muted-foreground">Avancement du cycle</p>
                  <div className="relative h-20 w-20">
                    <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx="18"
                        cy="18"
                        r="15.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        className="text-muted"
                      />
                      <circle
                        cx="18"
                        cy="18"
                        r="15.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeDasharray={`${selectedCultureDetails.avancement} ${100 - selectedCultureDetails.avancement}`}
                        strokeLinecap="round"
                        className="text-primary"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-xl font-semibold">
                        {selectedCultureDetails.avancement}%
                      </span>
                      <span className="text-[10px] text-muted-foreground">du cycle</span>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Variété</p>
                  <p className="font-medium">{selectedCultureDetails.variete}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Jours écoulés</p>
                  <p className="font-medium">
                    {selectedCultureDetails.joursEcoules} /{" "}
                    {selectedCultureDetails.joursTotaux} jours
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Date de semis</p>
                  <p className="font-medium">{selectedCultureDetails.dateSemis}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Stade actuel</p>
                <p className="font-medium">{selectedCultureDetails.stadeActuel}</p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Prochaine étape</p>
                <p className="font-medium">{selectedCultureDetails.prochaineEtape}</p>
                <p className="text-xs text-muted-foreground">
                  {selectedCultureDetails.prochaineEtapeDans}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Key Indicators */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-base font-medium">Indicateurs clés</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {selectedCultureDetails.indicateurs.map((ind, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{ind.label}</span>
                  {ind.type === "bar" ? (
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 rounded-full bg-muted overflow-hidden">
                        <div className={`h-full w-[85%] ${ind.color} rounded-full`} />
                      </div>
                      <span className="text-sm font-medium text-green-600">
                        {ind.value}
                      </span>
                    </div>
                  ) : ind.type === "dot" ? (
                    <div className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${ind.color}`} />
                      <span className="text-sm font-medium text-green-600">
                        {ind.value}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1">
                      {ind.icon && <ind.icon className={`h-4 w-4 ${ind.color}`} />}
                      <span className="text-sm font-medium text-primary">
                        {ind.value}
                      </span>
                    </div>
                  )}
                </div>
              ))}
              <Button variant="outline" className="w-full mt-2">
                Voir tous les indicateurs
              </Button>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-base font-medium">Recommandations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedCultureDetails.recommandations.map((rec, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`rounded-lg p-2 ${rec.iconBg}`}>
                    <rec.icon className={`h-4 w-4 ${rec.iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">{rec.title}</p>
                      <span className="text-xs text-muted-foreground">
                        {rec.subtitle}
                      </span>
                    </div>
                    <p className="text-xs text-primary">{rec.action}</p>
                    <p className="text-xs text-muted-foreground">{rec.detail}</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full gap-2">
                Voir toutes les recommandations
                <ChevronRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
