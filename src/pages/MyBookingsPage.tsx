import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Clock, Car, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { sampleBookings, formatINR } from "@/lib/mockData";
import Navbar from "@/components/Navbar";

const statusStyles: Record<string, string> = {
  active: "bg-success/10 text-success",
  confirmed: "bg-accent/10 text-accent",
  completed: "bg-muted text-muted-foreground",
  cancelled: "bg-destructive/10 text-destructive",
};

const allBookings = [
  ...sampleBookings,
  {
    id: 'b4', bookingRef: 'PKG-20260301-M8N9O', locationName: 'Jubilee Hills Smart Parking', slotNumber: 'D2',
    vehicleNumber: 'TS-08-GH-3456', startTime: '2026-03-01T11:00:00', endTime: '2026-03-01T15:00:00',
    totalAmount: 188.8, paymentStatus: 'paid' as const, bookingStatus: 'completed' as const, createdAt: '2026-02-28',
  },
  {
    id: 'b5', bookingRef: 'PKG-20260225-P1Q2R', locationName: 'FC Road Parking Hub', slotNumber: 'E7',
    vehicleNumber: 'MH-12-IJ-7890', startTime: '2026-02-25T14:00:00', endTime: '2026-02-25T18:00:00',
    totalAmount: 188.8, paymentStatus: 'paid' as const, bookingStatus: 'completed' as const, createdAt: '2026-02-24',
  },
];

export default function MyBookingsPage() {
  const active = allBookings.filter(b => b.bookingStatus === 'active' || b.bookingStatus === 'confirmed');
  const past = allBookings.filter(b => b.bookingStatus === 'completed' || b.bookingStatus === 'cancelled');

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-extrabold">My Bookings</h1>
              <p className="text-muted-foreground">{allBookings.length} total bookings</p>
            </div>
            <Link to="/search">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl gap-2">
                <Car className="w-4 h-4" /> New Booking
              </Button>
            </Link>
          </div>

          {active.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-bold mb-4">Active & Upcoming</h2>
              <div className="space-y-4">
                {active.map((b, i) => (
                  <motion.div key={b.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card rounded-2xl p-5 border-l-4 border-accent">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-bold">{b.locationName}</h3>
                          <Badge className={`text-xs ${statusStyles[b.bookingStatus]} border-0`}>{b.bookingStatus}</Badge>
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Slot {b.slotNumber}</span>
                          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {new Date(b.startTime).toLocaleDateString('en-IN')}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {new Date(b.startTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })} — {new Date(b.endTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <p className="text-xs text-muted-foreground/60 font-mono mt-1">{b.bookingRef}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-accent">{formatINR(b.totalAmount)}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-lg font-bold mb-4">Past Bookings</h2>
            <div className="space-y-4">
              {past.map((b, i) => (
                <motion.div key={b.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card rounded-2xl p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold">{b.locationName}</h3>
                        <Badge className={`text-xs ${statusStyles[b.bookingStatus]} border-0`}>{b.bookingStatus}</Badge>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Slot {b.slotNumber}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {new Date(b.startTime).toLocaleDateString('en-IN')}</span>
                        <span className="flex items-center gap-1"><Car className="w-3.5 h-3.5" /> {b.vehicleNumber}</span>
                      </div>
                      <p className="text-xs text-muted-foreground/60 font-mono mt-1">{b.bookingRef}</p>
                    </div>
                    <p className="text-lg font-bold">{formatINR(b.totalAmount)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
