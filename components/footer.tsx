import Link from "next/link"
import { Phone, Mail, MapPin, Clock, Droplets } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary mb-4">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Droplets className="w-5 h-5" />
              </div>
              <span className="text-foreground">AquaPro</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Votre expert en plomberie depuis plus de 15 ans. Service professionnel et intervention rapide garantis.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/realisations"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Réalisations
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Services</h3>
            <ul className="space-y-3">
              <li className="text-muted-foreground text-sm">Dépannage d'urgence</li>
              <li className="text-muted-foreground text-sm">Installation sanitaire</li>
              <li className="text-muted-foreground text-sm">Rénovation salle de bain</li>
              <li className="text-muted-foreground text-sm">Débouchage</li>
              <li className="text-muted-foreground text-sm">Détection de fuite</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-muted-foreground text-sm">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                <div>
                  <div className="font-medium text-foreground">06 12 34 56 78</div>
                  <div className="text-xs">Disponible 24/7</div>
                </div>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground text-sm">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>contact@aquapro.fr</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>Paris & Île-de-France</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground text-sm">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                <div>
                  <div>Lun - Ven: 8h - 19h</div>
                  <div>Sam: 9h - 17h</div>
                  <div className="text-accent font-medium">Urgences 24/7</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} AquaPro Services. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
