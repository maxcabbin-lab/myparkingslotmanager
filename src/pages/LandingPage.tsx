import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, MapPin, Clock, Shield, Zap, Star, ChevronRight, Car, CreditCard, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { parkingLocations, formatINR } from "@/lib/mockData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const stats = [
  { label: "Parking Locations", value: "8+" },
  { label: "Cities Covered", value: "8" },
  { label: "Happy Drivers", value: "50K+" },
  { label: "Slots Managed", value: "800+" },
];

const steps = [
  { icon: Search, title: "Search", desc: "Find parking near your destination with real-time availability" },
  { icon: CreditCard, title: "Book & Pay", desc: "Reserve your slot instantly with secure online payment" },
  { icon: QrCode, title: "Park & Go", desc: "Scan QR code at entry — hassle-free parking experience" },
];

const amenityIcons: Record<string, string> = {
  'EV Charging': '⚡', 'CCTV': '📷', 'Security Guard': '💂', 'Covered': '🏗️', 'Valet': '🚗', 'Car Wash': '🧽',
};

export default function LandingPage() {
  const featuredCities = [...new Set(parkingLocations.map(l => l.city))];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Zap className="w-4 h-4" /> Smart Parking for Smart Cities
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Find & Book Parking{" "}
              <span className="text-gradient">in Seconds</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Real-time slot availability, instant booking, and QR-based entry across India's major cities. Never circle for parking again.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <Link to="/search">
                <div className="glass-card rounded-2xl p-2 flex items-center gap-2 cursor-pointer hover:shadow-xl transition-shadow">
                  <div className="flex-1 flex items-center gap-3 px-4 py-3">
                    <MapPin className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-muted-foreground text-left">Search by city, area, or landmark...</span>
                  </div>
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl px-6">
                    <Search className="w-4 h-4 mr-2" /> Search
                  </Button>
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-extrabold text-accent">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-md mx-auto">Three simple steps to stress-free parking</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-8 text-center hover:shadow-xl transition-shadow group"
              >
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-accent/20 transition-colors">
                  <step.icon className="w-7 h-7 text-accent" />
                </div>
                <div className="text-sm text-accent font-semibold mb-1">Step {i + 1}</div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Locations */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-2">Featured Locations</h2>
              <p className="text-muted-foreground">Premium parking across India's top cities</p>
            </div>
            <Link to="/search">
              <Button variant="outline" className="gap-2">
                View All <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {parkingLocations.slice(0, 4).map((loc, i) => (
              <motion.div
                key={loc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <Link to={`/location/${loc.id}`}>
                  <div className="glass-card rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 group">
                    <div className="h-36 bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                      <Car className="w-12 h-12 text-accent/40 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-base mb-1 truncate">{loc.name}</h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mb-3">
                        <MapPin className="w-3 h-3" /> {loc.city}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-accent">{formatINR(loc.pricePerHour)}<span className="text-xs text-muted-foreground font-normal">/hr</span></span>
                        <span className="flex items-center gap-1 text-sm">
                          <Star className="w-3.5 h-3.5 fill-warning text-warning" /> {loc.rating}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          loc.availableSlots > loc.totalSlots * 0.3
                            ? 'bg-success/10 text-success'
                            : loc.availableSlots > loc.totalSlots * 0.1
                            ? 'bg-warning/10 text-warning'
                            : 'bg-destructive/10 text-destructive'
                        }`}>
                          {loc.availableSlots} slots free
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Available in {featuredCities.length} Cities</h2>
          <p className="text-muted-foreground mb-10">And expanding rapidly across India</p>
          <div className="flex flex-wrap justify-center gap-3">
            {featuredCities.map((city) => (
              <Link key={city} to={`/search?city=${city}`}>
                <div className="glass-card rounded-xl px-6 py-3 hover:shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer">
                  <span className="font-semibold">{city}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Why ParkSmart?</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: MapPin, title: "Real-Time Availability", desc: "Live slot status powered by IoT sensors" },
              { icon: Shield, title: "Secure & Safe", desc: "CCTV monitored with 24/7 security" },
              { icon: Clock, title: "Instant Booking", desc: "Reserve in seconds, enter with QR code" },
              { icon: Zap, title: "Smart Pricing", desc: "Dynamic pricing — pay less during off-peak" },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <f.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-3xl p-10 md:p-16 text-center text-primary-foreground">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Ready to Park Smarter?</h2>
            <p className="text-primary-foreground/60 mb-8 max-w-md mx-auto">
              Join thousands of drivers who never worry about parking. Sign up today and get your first booking free.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/register">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl px-8">
                  Get Started Free
                </Button>
              </Link>
              <Link to="/search">
                <Button size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 rounded-xl px-8">
                  Explore Parking
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
