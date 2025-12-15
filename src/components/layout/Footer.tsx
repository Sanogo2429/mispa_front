import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-3xl font-semibold mb-4">MISPA</h3>
            <p className="text-taupe text-sm leading-relaxed mb-6">
              Votre sanctuaire de beauté et de bien-être. Découvrez l'art du soin personnalisé dans un cadre d'exception.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="h-10 w-10 rounded-full border border-taupe/30 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full border border-taupe/30 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl mb-6">Navigation</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/services" className="text-taupe hover:text-primary transition-colors text-sm">
                  Nos Services
                </Link>
              </li>
              <li>
                <Link to="/boutique" className="text-taupe hover:text-primary transition-colors text-sm">
                  Boutique
                </Link>
              </li>
              <li>
                <Link to="/rendez-vous" className="text-taupe hover:text-primary transition-colors text-sm">
                  Prendre Rendez-vous
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-taupe hover:text-primary transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-xl mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-taupe text-sm">
                  25 Avenue des Champs-Élysées<br />75008 Paris
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a href="tel:+33142000000" className="text-taupe hover:text-primary transition-colors text-sm">
                  01 42 00 00 00
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a href="mailto:contact@mispa.fr" className="text-taupe hover:text-primary transition-colors text-sm">
                  contact@mispa.fr
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display text-xl mb-6">Horaires</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary shrink-0" />
                <div className="text-sm">
                  <p className="text-ivory">Lundi - Vendredi</p>
                  <p className="text-taupe">9h00 - 19h00</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary shrink-0" />
                <div className="text-sm">
                  <p className="text-ivory">Samedi</p>
                  <p className="text-taupe">9h00 - 18h00</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary shrink-0" />
                <div className="text-sm">
                  <p className="text-ivory">Dimanche</p>
                  <p className="text-taupe">Fermé</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-taupe/20 mt-12 pt-8 text-center">
          <p className="text-taupe text-sm">
            © {new Date().getFullYear()} Mispa Institut de Beauté. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
