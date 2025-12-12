import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Zap,
  ShowerHead,
  Pipette as Pipe,
  Droplets,
  Search,
  Thermometer,
  WashingMachine,
  Wrench,
  CheckCircle2,
  ArrowRight,
  Phone,
} from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: Zap,
      title: "Dépannage d'urgence 24/7",
      description: "Intervention rapide pour toutes vos urgences de plomberie",
      features: [
        "Fuite d'eau importante",
        "Canalisation bouchée",
        "Robinetterie défectueuse",
        "WC qui ne fonctionne plus",
        "Chauffe-eau en panne",
      ],
      badge: "24/7",
    },
    {
      icon: ShowerHead,
      title: "Rénovation salle de bain",
      description: "Projet complet de A à Z pour votre nouvelle salle de bain",
      features: [
        "Installation douche italienne",
        "Pose de baignoire",
        "Installation vasque et meuble",
        "Carrelage et faïence",
        "Robinetterie haut de gamme",
      ],
    },
    {
      icon: Pipe,
      title: "Installation sanitaire",
      description: "Pose et raccordement de tous équipements",
      features: [
        "Installation WC et lavabo",
        "Raccordement lave-linge",
        "Installation lave-vaisselle",
        "Création d'arrivée d'eau",
        "Pose d'évacuation",
      ],
    },
    {
      icon: Droplets,
      title: "Débouchage canalisation",
      description: "Solutions efficaces pour canalisations bouchées",
      features: [
        "Débouchage évier et lavabo",
        "Débouchage WC",
        "Curage des canalisations",
        "Débouchage haute pression",
        "Inspection caméra",
      ],
    },
    {
      icon: Search,
      title: "Détection de fuite",
      description: "Localisation précise des fuites invisibles",
      features: [
        "Détection électronique",
        "Recherche de fuite enterrée",
        "Caméra thermique",
        "Rapport détaillé",
        "Réparation ciblée",
      ],
    },
    {
      icon: Thermometer,
      title: "Chauffe-eau et chauffage",
      description: "Installation et maintenance de vos équipements",
      features: [
        "Installation chauffe-eau",
        "Entretien chaudière",
        "Détartrage ballon d'eau chaude",
        "Réparation fuite chauffe-eau",
        "Remplacement résistance",
      ],
    },
    {
      icon: WashingMachine,
      title: "Raccordement électroménager",
      description: "Installation de vos appareils ménagers",
      features: [
        "Raccordement lave-linge",
        "Installation lave-vaisselle",
        "Pose de robinet d'arrêt",
        "Vérification étanchéité",
        "Mise en service",
      ],
    },
    {
      icon: Wrench,
      title: "Entretien et maintenance",
      description: "Prévenir les pannes par un entretien régulier",
      features: [
        "Contrôle annuel plomberie",
        "Détartrage robinetterie",
        "Vérification joint et flexibles",
        "Test de pression",
        "Conseils personnalisés",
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
              Nos services de <span className="text-primary">plomberie</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
              Des solutions complètes et professionnelles pour tous vos besoins en plomberie. Intervention rapide et
              travail garanti.
            </p>
            <Button asChild size="lg" className="gap-2">
              <Link href="/contact">
                <Phone className="w-5 h-5" />
                Demander un devis gratuit
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="group hover:shadow-xl transition-all border-2 hover:border-primary">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="w-8 h-8" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="text-2xl font-bold text-foreground">{service.title}</h3>
                          {service.badge && (
                            <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap">
                              {service.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button
                      asChild
                      variant="outline"
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors gap-2 bg-transparent"
                    >
                      <Link href="/contact">
                        Demander ce service
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Notre engagement qualité</h2>
            <p className="text-muted-foreground text-lg text-pretty">
              Des garanties solides pour votre tranquillité d'esprit
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardContent className="p-6 space-y-3">
                <div className="bg-primary/10 text-primary p-4 rounded-full w-fit mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Devis gratuit</h3>
                <p className="text-muted-foreground text-sm">
                  Estimation détaillée sans engagement avant toute intervention
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6 space-y-3">
                <div className="bg-primary/10 text-primary p-4 rounded-full w-fit mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Garantie travaux</h3>
                <p className="text-muted-foreground text-sm">
                  Tous nos travaux sont garantis et couverts par notre assurance
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6 space-y-3">
                <div className="bg-primary/10 text-primary p-4 rounded-full w-fit mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Prix transparents</h3>
                <p className="text-muted-foreground text-sm">Aucun frais caché, le prix annoncé est le prix final</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-0">
            <CardContent className="p-8 md:p-12 text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">Un projet de plomberie en tête ?</h2>
              <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto leading-relaxed text-pretty">
                Contactez-nous pour un devis gratuit et personnalisé. Notre équipe vous répond rapidement.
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
                    Formulaire de contact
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
