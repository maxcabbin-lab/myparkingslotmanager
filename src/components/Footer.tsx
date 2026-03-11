import { Link } from "react-router-dom";
import { Car, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center">
                <Car className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="text-xl font-bold">ParkSmart</span>
            </div>
            <p className="text-sm text-primary-foreground/60">
              India's smartest parking management system. Find, book, and park with ease across 8+ major cities.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm text-primary-foreground/60">
              <Link to="/search" className="hover:text-accent transition-colors">Search Parking</Link>
              <Link to="/pricing" className="hover:text-accent transition-colors">Pricing Plans</Link>
              <Link to="/contact" className="hover:text-accent transition-colors">Contact Us</Link>
              <Link to="/login" className="hover:text-accent transition-colors">Sign In</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Cities</h4>
            <div className="flex flex-col gap-2 text-sm text-primary-foreground/60">
              {['New Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune'].map(c => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-primary-foreground/60">
              <span className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@parksmart.in</span>
              <span className="flex items-center gap-2"><Phone className="w-4 h-4" /> +91 98765 43210</span>
              <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Connaught Place, New Delhi</span>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 mt-8 pt-6 text-center text-sm text-primary-foreground/40">
          © 2026 ParkSmart. All rights reserved. Built for smarter cities.
        </div>
      </div>
    </footer>
  );
}
