"use client"

import { useState } from "react"
import {
  Droplet,
  Leaf,
  Shield,
  Lightbulb,
  ChevronRight,
  ChevronDown,
  Calendar,
  MapPin,
  Filter,
  MoreVertical,
  Bug,
  Sprout,
  RefreshCw,
  Layers,
  Sparkles,
  Clock,
  Info,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

const priorityRecommendations = [
  {
    icon: Droplet,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    title: "Irrigation recommandée",
    priority: "Priorité élevée",
    priorityColor: "text-primary",
    description: "Vos cultures ont besoin d'eau dans les prochaines 24 heures.",
    details: [
      { label: "Quantité recommandée", value: "18 mm", sublabel: "Soit 72 m³/ha" },
      { label: "Date recommandée", value: "25 Mai 2024", sublabel: "Dans 24 heures" },
    ],
    method: {
      label: "Méthode recommandée",
      icon: Droplet,
      value: "Irrigation goutte à goutte",
    },
  },
  {
    icon: Leaf,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    title: "Apport d'engrais",
    priority: "Priorité élevée",
    priorityColor: "text-primary",
    description: "Apport en azote recommandé pour soutenir la croissance.",
    details: [
      { label: "Engrais recommandé", value: "Urée (46% N)" },
      { label: "Dose recommandée", value: "120 kg/ha" },
      { label: "Date recommandée", value: "26 Mai 2024", sublabel: "Dans 2 jours" },
      { label: "Stade de la culture", value: "Croissance végétative (V6)" },
    ],
  },
  {
    icon: Bug,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
    title: "Surveillance des ravageurs",
    priority: "Priorité moyenne",
    priorityColor: "text-yellow-600",
    description: "Surveillez la présence de chenilles légionnaires dans votre parcelle.",
    details: [
      { label: "Risque actuel", value: "Modéré", valueColor: "text-yellow-600" },
      { label: "Action recommandée", value: "Surveillance" },
      { label: "Fréquence", value: "2 fois par semaine" },
      { label: "Zones à surveiller", value: "Bordures et zones humides" },
    ],
  },
]

const allRecommendations = [
  {
    id: "1",
    icon: Droplet,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    title: "Irrigation : Apport en eau nécessaire",
    description: "Vos cultures montrent des signes de stress hydrique.",
    parcelle: "Parcelle 1 - Maïs",
    surface: "6.2 ha",
    category: "Irrigation",
    categoryColor: "bg-blue-100 text-blue-700",
    level: "Élevé",
    levelColor: "bg-red-100 text-red-700",
    date: "25 Mai 2024",
    dateInfo: "Dans 24 heures",
  },
  {
    id: "2",
    icon: Leaf,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    title: "Fertilisation : Apport en azote (urée)",
    description: "Soutenir la croissance végétative et le développement.",
    parcelle: "Parcelle 1 - Maïs",
    surface: "6.2 ha",
    category: "Fertilisation",
    categoryColor: "bg-green-100 text-green-700",
    level: "Élevé",
    levelColor: "bg-red-100 text-red-700",
    date: "26 Mai 2024",
    dateInfo: "Dans 2 jours",
  },
  {
    id: "3",
    icon: Shield,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
    title: "Surveillance : Chenilles légionnaires",
    description: "Risque modéré détecté dans votre région.",
    parcelle: "Parcelle 1 - Maïs",
    surface: "6.2 ha",
    category: "Protection",
    categoryColor: "bg-orange-100 text-orange-700",
    level: "Moyen",
    levelColor: "bg-yellow-100 text-yellow-700",
    date: "27 Mai 2024",
    dateInfo: "Dans 3 jours",
  },
  {
    id: "4",
    icon: Sprout,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    title: "Désherbage : Mauvaises herbes présentes",
    description: "Intervenir pour éviter la concurrence des adventices.",
    parcelle: "Parcelle 1 - Maïs",
    surface: "6.2 ha",
    category: "Astuces",
    categoryColor: "bg-purple-100 text-purple-700",
    level: "Faible",
    levelColor: "bg-green-100 text-green-700",
    date: "28 Mai 2024",
    dateInfo: "Dans 4 jours",
  },
]

const farmingTips = [
  {
    icon: Layers,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    title: "Paillage organique",
    description:
      "Utilisez du paillage organique pour conserver l'humidité du sol et réduire les mauvaises herbes.",
  },
  {
    icon: RefreshCw,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    title: "Rotation des cultures",
    description:
      "Pratiquez la rotation des cultures pour améliorer la fertilité du sol et réduire les maladies.",
  },
  {
    icon: Sprout,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    title: "Compost",
    description:
      "Apportez du compost pour améliorer la structure du sol et augmenter sa capacité de rétention d'eau.",
  },
  {
    icon: Droplet,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    title: "Irrigation tôt le matin",
    description:
      "Irriguez tôt le matin pour réduire l'évaporation et maximiser l'absorption par les plantes.",
  },
]

export default function RecommandationsPage() {
  const [selectedTab, setSelectedTab] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [levelFilter, setLevelFilter] = useState("all")

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Recommandations</h1>
          <p className="text-sm text-muted-foreground">
            Des recommandations personnalisées pour optimiser votre exploitation.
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
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="bg-muted/50 h-auto p-1">
          <TabsTrigger value="all" className="gap-2">
            <Sparkles className="h-4 w-4" />
            Toutes
          </TabsTrigger>
          <TabsTrigger value="irrigation" className="gap-2">
            <Droplet className="h-4 w-4" />
            Irrigation
          </TabsTrigger>
          <TabsTrigger value="fertilisation" className="gap-2">
            <Leaf className="h-4 w-4" />
            Fertilisation
          </TabsTrigger>
          <TabsTrigger value="protection" className="gap-2">
            <Shield className="h-4 w-4" />
            Protection
          </TabsTrigger>
          <TabsTrigger value="astuces" className="gap-2">
            <Lightbulb className="h-4 w-4" />
            Astuces
          </TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTab} className="mt-6 space-y-6">
          {/* Priority Recommendations */}
          <div>
            <h2 className="text-lg font-medium mb-4">Recommandations prioritaires</h2>
            <div className="grid grid-cols-3 gap-4">
              {priorityRecommendations.map((rec, i) => (
                <Card key={i} className="border-l-4 border-l-primary">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={cn("rounded-lg p-2", rec.iconBg)}>
                          <rec.icon className={cn("h-5 w-5", rec.iconColor)} />
                        </div>
                        <div>
                          <CardTitle className="text-base font-medium">
                            {rec.title}
                          </CardTitle>
                        </div>
                      </div>
                      <Badge
                        variant="secondary"
                        className={cn(
                          "bg-primary/10",
                          rec.priorityColor
                        )}
                      >
                        {rec.priority}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{rec.description}</p>

                    <div className="grid grid-cols-2 gap-3">
                      {rec.details.map((detail, j) => (
                        <div key={j}>
                          <p className="text-xs text-muted-foreground">{detail.label}</p>
                          <p
                            className={cn(
                              "font-medium",
                              (detail as { valueColor?: string }).valueColor
                            )}
                          >
                            {detail.value}
                          </p>
                          {detail.sublabel && (
                            <p className="text-xs text-muted-foreground">
                              {detail.sublabel}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>

                    {rec.method && (
                      <div>
                        <p className="text-xs text-muted-foreground">{rec.method.label}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <rec.method.icon className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">{rec.method.value}</span>
                        </div>
                      </div>
                    )}

                    <Button variant="outline" className="w-full gap-2">
                      Voir les détails
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-3 gap-6">
            {/* All Recommendations Table */}
            <div className="col-span-2">
              <Card>
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-medium">
                      Toutes les recommandations
                    </CardTitle>
                    <div className="flex items-center gap-3">
                      <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Toutes les catégories" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Toutes les catégories</SelectItem>
                          <SelectItem value="irrigation">Irrigation</SelectItem>
                          <SelectItem value="fertilisation">Fertilisation</SelectItem>
                          <SelectItem value="protection">Protection</SelectItem>
                          <SelectItem value="astuces">Astuces</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={levelFilter} onValueChange={setLevelFilter}>
                        <SelectTrigger className="w-[150px]">
                          <SelectValue placeholder="Tous les niveaux" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Tous les niveaux</SelectItem>
                          <SelectItem value="high">Élevé</SelectItem>
                          <SelectItem value="medium">Moyen</SelectItem>
                          <SelectItem value="low">Faible</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Filter className="h-4 w-4" />
                        Trier par date
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Recommandation</TableHead>
                        <TableHead>Parcelle / Culture</TableHead>
                        <TableHead>Catégorie</TableHead>
                        <TableHead>Niveau</TableHead>
                        <TableHead>Date recommandée</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {allRecommendations.map((rec) => (
                        <TableRow key={rec.id}>
                          <TableCell>
                            <div className="flex items-start gap-3">
                              <div className={cn("rounded-lg p-2", rec.iconBg)}>
                                <rec.icon className={cn("h-4 w-4", rec.iconColor)} />
                              </div>
                              <div>
                                <p className="font-medium text-sm">{rec.title}</p>
                                <p className="text-xs text-muted-foreground">
                                  {rec.description}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <p className="text-sm">{rec.parcelle}</p>
                            <p className="text-xs text-muted-foreground">{rec.surface}</p>
                          </TableCell>
                          <TableCell>
                            <Badge className={rec.categoryColor}>{rec.category}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={rec.levelColor}>{rec.level}</Badge>
                          </TableCell>
                          <TableCell>
                            <p className="text-sm">{rec.date}</p>
                            <p className="text-xs text-muted-foreground">{rec.dateInfo}</p>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="link"
                                size="sm"
                                className="text-primary gap-1 px-0"
                              >
                                Voir détails
                                <ChevronRight className="h-3 w-3" />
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
                </CardContent>
              </Card>
            </div>

            {/* Farming Tips Sidebar */}
            <div>
              <Card>
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-primary" />
                    <CardTitle className="text-base font-medium">
                      {"Astuces pour l'agriculteur"}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {farmingTips.map((tip, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className={cn("rounded-lg p-2", tip.iconBg)}>
                        <tip.icon className={cn("h-4 w-4", tip.iconColor)} />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{tip.title}</p>
                        <p className="text-xs text-muted-foreground">{tip.description}</p>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full">
                    {"Voir plus d'astuces"}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Footer Info */}
          <Card className="bg-muted/30">
            <CardContent className="py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Info className="h-4 w-4" />
                  Ces recommandations sont basées sur les données de vos capteurs, les
                  prévisions météorologiques et le stade de vos cultures.
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  Dernière mise à jour : 24 Mai 2024 à 09:30
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
