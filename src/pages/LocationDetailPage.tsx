import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Star, Clock, Shield, Zap, ChevronLeft, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { parkingLocations, sampleReviews, formatINR, generateSlots, getAvailabilityColor } from "@/lib/mockData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const amenityIcons: Record<string, string> = {
  'EV Charging': '⚡', 'CCTV': '📷', 'Security Guard': '💂', 'Covered': '🏗️', 'Valet': '🚗', 'Car Wash': '🧽',
};

export default function LocationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = parkingLocations.find(l => l.id === id);

  if (!location) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Location not found</h1>
          <Link to="/search"><Button>Back to Search</Button></Link>
        </div>
      </div>
    );
  }

  const slots = generateSlots(location.id, Math.min(location.totalSlots, 48));
  const avColor = getAvailabilityColor(location.availableSlots, location.totalSlots);
  const floors = [...new Set(slots.map(s => s.floor))];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4">
          {/* Back */}
          <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
            <ChevronLeft className="w-4 h-4" /> Back to search
          </button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Header */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="h-56 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center mb-6">
                  <Car className="w-20 h-20 text-accent/30" />
                </div>
                <h1 className="text-3xl font-extrabold mb-2">{location.name}</h1>
                <p className="text-muted-foreground flex items-center gap-2 mb-4">
                  <MapPin className="w-4 h-4" /> {location.address}, {location.city}, {location.state}
                </p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 fill-warning text-warning" /> {location.rating} ({location.totalReviews} reviews)
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-muted-foreground" /> {location.openingTime} — {location.closingTime}
                  </span>
                  <span className={`font-medium ${
                    avColor === 'success' ? 'text-success' : avColor === 'warning' ? 'text-warning' : 'text-destructive'
                  }`}>
                    {location.availableSlots} of {location.totalSlots} slots available
                  </span>
                </div>
              </motion.div>

              {/* Amenities */}
              <div>
                <h2 className="text-xl font-bold mb-4">Amenities</h2>
                <div className="flex flex-wrap gap-3">
                  {location.amenities.map(a => (
                    <div key={a} className="glass-card rounded-xl px-4 py-3 flex items-center gap-2">
                      <span className="text-lg">{amenityIcons[a] || '✓'}</span>
                      <span className="text-sm font-medium">{a}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slot Map */}
              <div>
                <h2 className="text-xl font-bold mb-4">Slot Availability</h2>
                <div className="flex gap-4 mb-4 text-xs">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded slot-available" /> Available</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded slot-occupied" /> Occupied</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded slot-reserved" /> Reserved</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded slot-maintenance" /> Maintenance</span>
                </div>
                {floors.map(floor => (
                  <div key={floor} className="mb-6">
                    <h3 className="text-sm font-semibold text-muted-foreground mb-2">{floor}</h3>
                    <div className="grid grid-cols-8 sm:grid-cols-12 gap-2">
                      {slots.filter(s => s.floor === floor).map(slot => (
                        <div
                          key={slot.id}
                          className={`aspect-square rounded-lg flex items-center justify-center text-[10px] font-mono font-medium cursor-default ${
                            slot.status === 'available' ? 'slot-available' :
                            slot.status === 'occupied' ? 'slot-occupied' :
                            slot.status === 'reserved' ? 'slot-reserved' :
                            'slot-maintenance'
                          }`}
                          title={`${slot.slotNumber} — ${slot.slotType} — ${slot.status}`}
                        >
                          {slot.slotNumber}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Reviews */}
              <div>
                <h2 className="text-xl font-bold mb-4">Reviews</h2>
                <div className="space-y-4">
                  {sampleReviews.map(r => (
                    <div key={r.id} className="glass-card rounded-xl p-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">{r.userName}</span>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={`w-3.5 h-3.5 ${i < r.rating ? 'fill-warning text-warning' : 'text-border'}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{r.comment}</p>
                      <p className="text-xs text-muted-foreground/60 mt-2">{r.createdAt}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar — Booking Card */}
            <div className="lg:col-span-1">
              <div className="glass-card rounded-2xl p-6 sticky top-24 space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-1">Pricing</h3>
                  <div className="space-y-2 mt-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Per Hour</span>
                      <span className="font-bold text-accent">{formatINR(location.pricePerHour)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Per Day</span>
                      <span className="font-bold">{formatINR(location.pricePerDay)}</span>
                    </div>
                  </div>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="text-sm text-muted-foreground mb-1">Available Slots</p>
                  <p className={`text-3xl font-extrabold ${
                    avColor === 'success' ? 'text-success' : avColor === 'warning' ? 'text-warning' : 'text-destructive'
                  }`}>
                    {location.availableSlots}
                    <span className="text-base font-normal text-muted-foreground"> / {location.totalSlots}</span>
                  </p>
                </div>
                <Link to={`/booking/${location.id}`}>
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl h-12 text-base font-semibold">
                    Book Now
                  </Button>
                </Link>
                <p className="text-xs text-center text-muted-foreground">No cancellation charges up to 30 mins before start time</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
