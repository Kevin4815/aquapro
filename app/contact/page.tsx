"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulation de l'envoi du formulaire
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance">
              <span className="text-primary">Contactez-nous</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
              Une question ? Un projet ? Besoin d'une intervention urgente ? Notre équipe est à votre disposition.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="border-2 border-primary">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-foreground">Téléphone</h3>
                      <p className="text-2xl font-bold text-primary">06 12 34 56 78</p>
                      <p className="text-sm text-muted-foreground">Disponible 24h/24 et 7j/7</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-foreground">Email</h3>
                      <p className="text-foreground">contact@aquapro.fr</p>
                      <p className="text-sm text-muted-foreground">Réponse sous 24h</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-foreground">Zone d'intervention</h3>
                      <p className="text-foreground">Paris & Île-de-France</p>
                      <p className="text-sm text-muted-foreground">Tous départements 75, 92, 93, 94</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-foreground">Horaires</h3>
                      <div className="text-sm space-y-1">
                        <p className="text-foreground">Lun - Ven: 8h00 - 19h00</p>
                        <p className="text-foreground">Samedi: 9h00 - 17h00</p>
                        <p className="text-accent font-medium">Urgences: 24h/24, 7j/7</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-2">
                <CardContent className="p-8">
                  {!isSubmitted ? (
                    <>
                      <div className="mb-6">
                        <h2 className="text-2xl md:text-3xl font-bold mb-2">Demandez votre devis gratuit</h2>
                        <p className="text-muted-foreground">
                          Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="name">Nom complet *</Label>
                            <Input
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="Jean Dupont"
                              required
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="phone">Téléphone *</Label>
                            <Input
                              id="phone"
                              name="phone"
                              type="tel"
                              value={formData.phone}
                              onChange={handleChange}
                              placeholder="06 12 34 56 78"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="jean.dupont@email.com"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="subject">Sujet *</Label>
                          <Input
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="Ex: Rénovation salle de bain, Fuite d'eau, Devis..."
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message">Message *</Label>
                          <Textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Décrivez votre projet ou votre problème en détail..."
                            className="min-h-[150px]"
                            required
                          />
                        </div>

                        <Button type="submit" size="lg" className="w-full gap-2">
                          <Send className="w-5 h-5" />
                          Envoyer ma demande
                        </Button>

                        <p className="text-sm text-muted-foreground text-center">
                          En soumettant ce formulaire, vous acceptez d'être contacté par notre équipe concernant votre
                          demande.
                        </p>
                      </form>
                    </>
                  ) : (
                    <div className="py-12 text-center space-y-4">
                      <div className="bg-primary/10 text-primary p-4 rounded-full w-fit mx-auto">
                        <CheckCircle2 className="w-12 h-12" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground">Demande envoyée avec succès !</h3>
                      <p className="text-muted-foreground max-w-md mx-auto">
                        Merci pour votre message. Notre équipe vous contactera dans les plus brefs délais pour répondre
                        à votre demande.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Emergency Banner */}
              <Card className="mt-6 bg-accent text-accent-foreground border-0">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
                    <div className="bg-accent-foreground/10 p-3 rounded-full">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1">Urgence plomberie ?</h3>
                      <p className="text-sm opacity-90">
                        Pour une intervention immédiate, appelez-nous directement au{" "}
                        <span className="font-bold">06 12 34 56 78</span>
                      </p>
                    </div>
                    <Button asChild variant="secondary" size="lg">
                      <a href="tel:0612345678">Appeler maintenant</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
