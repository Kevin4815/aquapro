import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, ArrowRight, MapPin, Calendar } from "lucide-react"

export default function RealisationsPage() {
  const projects = [
    {
      title: "Rénovation complète salle de bain",
      location: "Paris 16ème",
      date: "Décembre 2024",
      category: "Rénovation",
      image: "/luxury-modern-bathroom-renovation.jpg",
      description:
        "Transformation complète d'une salle de bain avec installation d'une douche italienne, pose de carrelage grand format et création d'un meuble vasque sur mesure.",
      details: [
        "Douche italienne avec paroi vitrée",
        "Carrelage effet marbre",
        "Robinetterie chromée haut de gamme",
        "Meuble double vasque",
        "Éclairage LED intégré",
      ],
    },
    {
      title: "Installation cuisine équipée",
      location: "Versailles",
      date: "Novembre 2024",
      category: "Installation",
      image: "/modern-kitchen-plumbing-installation.jpg",
      description:
        "Raccordement complet d'une cuisine avec installation d'un évier double bac, lave-vaisselle et robinetterie mitigeur.",
      details: [
        "Évier double bac encastré",
        "Robinet mitigeur avec douchette",
        "Raccordement lave-vaisselle",
        "Évacuation et arrivée d'eau",
        "Test d'étanchéité complet",
      ],
    },
    {
      title: "Détection et réparation fuite",
      location: "Boulogne-Billancourt",
      date: "Novembre 2024",
      category: "Dépannage",
      image: "/leak-detection-repair-plumbing.jpg",
      description:
        "Intervention d'urgence pour localiser et réparer une fuite cachée dans une cloison. Détection par caméra thermique et réparation sans casse importante.",
      details: [
        "Détection par caméra thermique",
        "Localisation précise de la fuite",
        "Ouverture ciblée du mur",
        "Réparation de la canalisation",
        "Remise en état de la cloison",
      ],
    },
    {
      title: "Installation chauffe-eau thermodynamique",
      location: "Neuilly-sur-Seine",
      date: "Octobre 2024",
      category: "Installation",
      image: "/water-heater-installation-modern.jpg",
      description:
        "Remplacement d'un ancien ballon d'eau chaude par un chauffe-eau thermodynamique 300L. Installation conforme aux normes RT2012.",
      details: [
        "Chauffe-eau thermodynamique 300L",
        "Démontage ancien équipement",
        "Raccordement électrique et plomberie",
        "Mise en service et réglages",
        "Formation du client",
      ],
    },
    {
      title: "Création salle d'eau PMR",
      location: "Saint-Cloud",
      date: "Octobre 2024",
      category: "Rénovation",
      image: "/accessible-bathroom-handicap-shower.jpg",
      description:
        "Aménagement d'une salle d'eau adaptée PMR avec douche de plain-pied, barres d'appui et WC surélevé.",
      details: [
        "Douche plain-pied sans ressaut",
        "Barres d'appui chromées",
        "WC surélevé avec accoudoirs",
        "Lavabo à hauteur adaptée",
        "Sol antidérapant",
      ],
    },
    {
      title: "Débouchage et curage canalisation",
      location: "Levallois-Perret",
      date: "Septembre 2024",
      category: "Dépannage",
      image: "/drain-cleaning-professional-equipment.jpg",
      description:
        "Débouchage d'une canalisation principale avec inspection caméra et curage haute pression. Remise en état complète du réseau d'évacuation.",
      details: [
        "Inspection caméra vidéo",
        "Débouchage haute pression",
        "Curage complet de la canalisation",
        "Détection de points faibles",
        "Rapport avec images",
      ],
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance">
              Nos <span className="text-primary">réalisations</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
              Découvrez une sélection de nos projets récents. Chaque intervention témoigne de notre savoir-faire et de
              notre engagement qualité.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary text-primary-foreground">{project.category}</Badge>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-3 text-balance">{project.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {project.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {project.date}
                        </div>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                    </div>

                    <div className="border-t border-border pt-4">
                      <h4 className="font-semibold mb-3">Détails du projet :</h4>
                      <ul className="space-y-2">
                        {project.details.map((detail, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Nos chiffres en 2024</h2>
              <p className="text-muted-foreground text-lg">Une année riche en projets et en satisfactions clients</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">350+</div>
                  <div className="text-sm text-muted-foreground">Interventions</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">98%</div>
                  <div className="text-sm text-muted-foreground">Clients satisfaits</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">45</div>
                  <div className="text-sm text-muted-foreground">Salles de bain</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Disponibilité</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-0">
            <CardContent className="p-8 md:p-12 text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">Votre projet sera le prochain ?</h2>
              <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto leading-relaxed text-pretty">
                Confiez-nous votre projet de plomberie. Nous vous accompagnons de A à Z avec professionnalisme et
                expertise.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary" className="gap-2">
                  <Link href="/contact">
                    <Phone className="w-5 h-5" />
                    06 12 34 56 78
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary gap-2"
                >
                  <Link href="/contact">
                    Demander un devis
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
