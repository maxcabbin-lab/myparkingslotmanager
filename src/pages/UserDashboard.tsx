import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Car, MapPin, Clock, Calendar, IndianRupee, ArrowRight, QrCode, Star, Bell, User, LogOut, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { sampleBookings, formatINR } from "@/lib/mockData";
import Navbar from "@/components/Navbar";

const statusStyles: Record<string, string> = {
  active: "bg-success/10 text-success",
  confirmed: "bg-accent/10 text-accent",
  completed: "bg-muted text-muted-foreground",
  cancelled: "bg-destructive/10 text-destructive",
};

export default function UserDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-extrabold">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back! Here's your parking overview.</p>
            </div>
            <Link to="/search">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl gap-2">
                <Search className="w-4 h-4" /> Find Parking
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Active Bookings", value: "1", icon: Car, color: "text-success" },
              { label: "Total Spent", value: formatINR(4520), icon: IndianRupee, color: "text-accent" },
              { label: "Bookings This Month", value: "3", icon: Calendar, color: "text-warning" },
              { label: "Favourite Location", value: "CP, Delhi", icon: Star, color: "text-accent" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-5"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                    <s.icon className={`w-5 h-5 ${s.color}`} />
                  </div>
                </div>
                <p className="text-2xl font-extrabold">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <Link to="/search" className="glass-card rounded-2xl p-5 hover:shadow-lg transition-all hover:-translate-y-0.5 group">
              <Search className="w-6 h-6 text-accent mb-3" />
              <h3 className="font-bold">Search Parking</h3>
              <p className="text-xs text-muted-foreground">Find and book a parking spot</p>
            </Link>
            <Link to="/subscription" className="glass-card rounded-2xl p-5 hover:shadow-lg transition-all hover:-translate-y-0.5 group">
              <Star className="w-6 h-6 text-accent mb-3" />
              <h3 className="font-bold">Subscription Plans</h3>
              <p className="text-xs text-muted-foreground">Save with monthly plans</p>
            </Link>
            <Link to="/profile" className="glass-card rounded-2xl p-5 hover:shadow-lg transition-all hover:-translate-y-0.5 group">
              <User className="w-6 h-6 text-accent mb-3" />
              <h3 className="font-bold">My Profile</h3>
              <p className="text-xs text-muted-foreground">Manage vehicles & settings</p>
            </Link>
          </div>

          {/* My Bookings */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">My Bookings</h2>
              <Link to="/my-bookings" className="text-sm text-accent hover:underline">View All</Link>
            </div>
            <div className="space-y-4">
              {sampleBookings.map((b, i) => (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card rounded-2xl p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold">{b.locationName}</h3>
                        <Badge className={`text-xs ${statusStyles[b.bookingStatus]} border-0`}>
                          {b.bookingStatus}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Slot {b.slotNumber}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {new Date(b.startTime).toLocaleDateString('en-IN')} • {new Date(b.startTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })} — {new Date(b.endTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                        <span className="flex items-center gap-1"><Car className="w-3.5 h-3.5" /> {b.vehicleNumber}</span>
                      </div>
                      <p className="text-xs text-muted-foreground/60 mt-1 font-mono">{b.bookingRef}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-accent">{formatINR(b.totalAmount)}</p>
                      <p className="text-xs text-muted-foreground capitalize">{b.paymentStatus}</p>
                    </div>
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
