import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  Clock,
  Shield,
  Wrench,
  Zap,
  CheckCircle2,
  Star,
  ArrowRight,
  Pipette as Pipe,
  ShowerHead,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/water-pipes-pattern.jpg')] opacity-5"></div>
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-accent text-accent-foreground w-fit">⚡ Disponible 24/7</Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
                Votre expert en plomberie <span className="text-primary">professionnel</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
                Intervention rapide, travaux de qualité et garantie complète. Plus de 15 ans d'expérience à votre
                service.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="text-base gap-2">
                  <Link href="/contact">
                    <Phone className="w-5 h-5" />
                    Demander un devis gratuit
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-base gap-2 bg-transparent">
                  <Link href="/services">
                    Nos services
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap gap-6 pt-6 border-t border-border">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">15+ ans d'expérience</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">Certifié RGE</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">Devis gratuit</span>
                </div>
              </div>
            </div>

            <div className="relative h-[400px] md:h-[500px]">
              <img
                src="/professional-plumber-working.png"
                alt="Plombier professionnel au travail"
                className="rounded-2xl shadow-2xl object-cover w-full h-full"
              />
              {/* Floating Card */}
              <Card className="absolute bottom-6 left-6 right-6 bg-background/95 backdrop-blur">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-accent text-accent-foreground p-3 rounded-full">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Urgence 24/7</p>
                      <p className="text-xl font-bold">06 12 34 56 78</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Pourquoi choisir AquaPro ?</h2>
            <p className="text-muted-foreground text-lg text-pretty">
              Une équipe de professionnels certifiés à votre écoute
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="p-6 space-y-4">
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Clock className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Intervention rapide</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Disponible 24/7 pour toutes vos urgences. Intervention sous 1h en cas de besoin.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="p-6 space-y-4">
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Garantie qualité</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Tous nos travaux sont garantis. Certifications professionnelles et assurance décennale.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="p-6 space-y-4">
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Wrench className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Expertise reconnue</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Plus de 15 ans d'expérience et des centaines de clients satisfaits.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="p-6 space-y-4">
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Zap className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Tarifs transparents</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Devis détaillé gratuit avant intervention. Aucune surprise sur la facture finale.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Nos services de plomberie</h2>
            <p className="text-muted-foreground text-lg text-pretty">
              Solutions complètes pour tous vos besoins en plomberie
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="group hover:shadow-lg transition-all">
              <CardContent className="p-0">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <img
                    src="/emergency-plumbing-repair.png"
                    alt="Dépannage d'urgence"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                    24/7
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-primary">
                    <Zap className="w-5 h-5" />
                    <h3 className="text-xl font-bold text-foreground">Dépannage d'urgence</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Fuite d'eau, robinet cassé, WC bouché ? Intervention rapide 24h/24 et 7j/7 pour tous vos problèmes
                    urgents.
                  </p>
                  <Button asChild variant="link" className="p-0 h-auto gap-2">
                    <Link href="/services">
                      En savoir plus
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all">
              <CardContent className="p-0">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <img
                    src="/modern-bathroom-renovation.png"
                    alt="Rénovation salle de bain"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-primary">
                    <ShowerHead className="w-5 h-5" />
                    <h3 className="text-xl font-bold text-foreground">Rénovation salle de bain</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Installation complète de salle de bain : douche, baignoire, vasque, WC. Projet clé en main avec
                    suivi personnalisé.
                  </p>
                  <Button asChild variant="link" className="p-0 h-auto gap-2">
                    <Link href="/services">
                      En savoir plus
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all">
              <CardContent className="p-0">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <img
                    src="/water-pipes-installation.jpg"
                    alt="Installation sanitaire"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-primary">
                    <Pipe className="w-5 h-5" />
                    <h3 className="text-xl font-bold text-foreground">Installation sanitaire</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Pose et raccordement de tous vos équipements sanitaires. Travail soigné selon les normes en vigueur.
                  </p>
                  <Button asChild variant="link" className="p-0 h-auto gap-2">
                    <Link href="/services">
                      En savoir plus
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Button asChild size="lg" variant="outline" className="gap-2 bg-transparent">
              <Link href="/services">
                Voir tous les services
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Ils nous font confiance</h2>
            <p className="text-muted-foreground text-lg text-pretty">
              Des centaines de clients satisfaits en Île-de-France
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed">
                  "Intervention très rapide suite à une fuite importante. Travail professionnel et propre. Je recommande
                  vivement !"
                </p>
                <div>
                  <p className="font-semibold">Sophie M.</p>
                  <p className="text-sm text-muted-foreground">Paris 15ème</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed">
                  "Rénovation complète de ma salle de bain. Excellent travail, respect des délais et du budget. Très
                  satisfait du résultat !"
                </p>
                <div>
                  <p className="font-semibold">Jean-Luc D.</p>
                  <p className="text-sm text-muted-foreground">Versailles</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed">
                  "Plombier sérieux et compétent. Tarifs honnêtes et travail de qualité. Mon plombier de confiance
                  désormais !"
                </p>
                <div>
                  <p className="font-semibold">Marie T.</p>
                  <p className="text-sm text-muted-foreground">Boulogne-Billancourt</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-0">
            <CardContent className="p-8 md:p-12">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <h2 className="text-3xl md:text-4xl font-bold text-balance">Besoin d'un plombier rapidement ?</h2>
                  <p className="text-primary-foreground/90 text-lg leading-relaxed text-pretty">
                    Notre équipe est disponible 24h/24 et 7j/7 pour toutes vos urgences. Devis gratuit et intervention
                    rapide garantie.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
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
                </div>
                <div className="relative h-64 lg:h-full min-h-[300px]">
                  <img
                    src="/plumber-with-tools-smiling.jpg"
                    alt="Plombier professionnel"
                    className="rounded-lg object-cover w-full h-full"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
