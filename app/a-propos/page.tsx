import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Target, Heart, Shield, Clock, CheckCircle2, Phone, ArrowRight } from "lucide-react"

export default function AProposPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance">
              À propos <span className="text-primary">d'AquaPro</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
              Une équipe passionnée au service de votre confort depuis plus de 15 ans
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">Notre histoire</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Fondée en 2009 par Marc Dubois, AquaPro est née d'une passion pour le métier de plombier et d'une
                  volonté de proposer un service de qualité irréprochable aux particuliers et professionnels
                  d'Île-de-France.
                </p>
                <p>
                  Au fil des années, notre entreprise s'est développée grâce à la confiance de nos clients et à notre
                  engagement constant envers l'excellence. Aujourd'hui, nous sommes une équipe de 8 plombiers qualifiés
                  et certifiés, prêts à intervenir 24h/24 et 7j/7.
                </p>
                <p>
                  Notre succès repose sur des valeurs simples : écoute, réactivité, professionnalisme et transparence.
                  Chaque intervention est pour nous l'occasion de tisser une relation de confiance durable avec nos
                  clients.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Card className="flex-1 min-w-[140px]">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-primary mb-1">15+</div>
                    <div className="text-sm text-muted-foreground">Ans d'expérience</div>
                  </CardContent>
                </Card>
                <Card className="flex-1 min-w-[140px]">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-primary mb-1">8</div>
                    <div className="text-sm text-muted-foreground">Plombiers qualifiés</div>
                  </CardContent>
                </Card>
                <Card className="flex-1 min-w-[140px]">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-primary mb-1">2000+</div>
                    <div className="text-sm text-muted-foreground">Clients satisfaits</div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="relative">
              <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
                <img src="/professional-plumbing-team-working.jpg" alt="L'équipe AquaPro" className="object-cover w-full h-full" />
              </div>
              <Card className="absolute -bottom-6 -left-6 bg-background/95 backdrop-blur max-w-xs">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-accent text-accent-foreground p-3 rounded-full">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-bold text-foreground">Certifié RGE</div>
                      <div className="text-sm text-muted-foreground">Qualité garantie</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Nos valeurs</h2>
            <p className="text-muted-foreground text-lg text-pretty">
              Les principes qui guident notre travail au quotidien
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-8 space-y-4">
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Target className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Excellence</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nous visons l'excellence dans chaque intervention, avec un souci constant du détail et de la qualité.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 space-y-4">
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Écoute</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Chaque client est unique. Nous prenons le temps d'écouter vos besoins pour y répondre au mieux.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 space-y-4">
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Transparence</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Devis détaillé, tarifs clairs, aucune mauvaise surprise. Nous croyons en une relation de confiance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Certifications et garanties</h2>
              <p className="text-muted-foreground text-lg text-pretty">
                Votre sécurité et votre satisfaction sont nos priorités
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-2">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg">
                      <Award className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold">Certification RGE</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Reconnu Garant de l'Environnement, gage de qualité pour vos installations économes en énergie.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg">
                      <Shield className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold">Assurance décennale</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Tous nos travaux sont couverts par une assurance décennale pour votre tranquillité d'esprit.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg">
                      <Users className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold">Équipe qualifiée</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Tous nos plombiers sont diplômés et suivent des formations régulières aux nouvelles techniques.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold">Garantie travaux</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Nous garantissons tous nos travaux et intervenons gratuitement en cas de problème.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Pourquoi nous choisir ?</h2>
            </div>

            <div className="space-y-4">
              {[
                "Plus de 15 ans d'expérience dans tous types de travaux de plomberie",
                "Intervention rapide 24h/24 et 7j/7 pour les urgences",
                "Devis gratuit et détaillé avant toute intervention",
                "Tarifs transparents sans frais cachés",
                "Travail soigné et respect des délais",
                "Garantie sur tous nos travaux",
                "Équipe professionnelle et courtoise",
                "Conseils personnalisés pour l'entretien de vos installations",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3 bg-background p-4 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-0">
            <CardContent className="p-8 md:p-12 text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">Prêt à travailler avec nous ?</h2>
              <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto leading-relaxed text-pretty">
                Contactez-nous dès maintenant pour un devis gratuit. Notre équipe se fera un plaisir de répondre à
                toutes vos questions.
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
