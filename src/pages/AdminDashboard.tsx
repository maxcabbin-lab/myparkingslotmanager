import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Car, Users, IndianRupee, TrendingUp, MapPin, AlertTriangle, Settings, LayoutDashboard, Building2, Ticket, UserCog, Tag, FileText } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { formatINR, parkingLocations } from "@/lib/mockData";
import Navbar from "@/components/Navbar";

const revenueData = [
  { day: "Mon", revenue: 12400 }, { day: "Tue", revenue: 18200 },
  { day: "Wed", revenue: 15600 }, { day: "Thu", revenue: 21300 },
  { day: "Fri", revenue: 28900 }, { day: "Sat", revenue: 34200 },
  { day: "Sun", revenue: 22100 },
];

const occupancyData = [
  { name: "Available", value: 312, color: "hsl(142, 71%, 45%)" },
  { name: "Occupied", value: 408, color: "hsl(0, 84%, 60%)" },
  { name: "Reserved", value: 56, color: "hsl(38, 92%, 50%)" },
  { name: "Maintenance", value: 24, color: "hsl(215, 16%, 47%)" },
];

const sidebarLinks = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
  { icon: Building2, label: "Locations", path: "/admin/locations" },
  { icon: Car, label: "Slots", path: "/admin/slots" },
  { icon: Ticket, label: "Bookings", path: "/admin/bookings" },
  { icon: UserCog, label: "Users", path: "/admin/users" },
  { icon: Tag, label: "Pricing", path: "/admin/pricing" },
  { icon: FileText, label: "Reports", path: "/admin/reports" },
  { icon: Settings, label: "Settings", path: "/admin/settings" },
];

const recentBookings = [
  { ref: "PKG-20260307-XK4M2", user: "Rahul S.", location: "CP, Delhi", amount: 240, status: "active" },
  { ref: "PKG-20260307-LP9N1", user: "Priya P.", location: "BKC, Mumbai", amount: 640, status: "confirmed" },
  { ref: "PKG-20260306-QR7T5", user: "Amit K.", location: "MG Road, BLR", amount: 200, status: "completed" },
  { ref: "PKG-20260306-WS3D8", user: "Sneha R.", location: "FC Road, Pune", amount: 160, status: "completed" },
  { ref: "PKG-20260305-BH6Y4", user: "Vikram S.", location: "CG Road, AHM", amount: 120, status: "cancelled" },
];

const statusColor: Record<string, string> = {
  active: "text-success", confirmed: "text-accent", completed: "text-muted-foreground", cancelled: "text-destructive",
};

export default function AdminDashboard() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-16 flex">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-60 border-r border-border bg-card min-h-[calc(100vh-4rem)] p-4 sticky top-16">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-3">Admin Panel</h2>
          <nav className="space-y-1">
            {sidebarLinks.map(l => (
              <Link
                key={l.path}
                to={l.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  location.pathname === l.path ? 'bg-accent/10 text-accent' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`}
              >
                <l.icon className="w-4 h-4" /> {l.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-extrabold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground mb-8">Real-time overview of parking operations</p>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Today's Revenue", value: formatINR(34200), icon: IndianRupee, change: "+12%", color: "text-accent" },
                { label: "Active Bookings", value: "47", icon: Ticket, change: "+5", color: "text-success" },
                { label: "Occupancy Rate", value: "68%", icon: TrendingUp, change: "+3%", color: "text-warning" },
                { label: "Total Users", value: "2,847", icon: Users, change: "+23 today", color: "text-accent" },
              ].map((kpi, i) => (
                <motion.div
                  key={kpi.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                      <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
                    </div>
                    <span className="text-xs text-success font-medium">{kpi.change}</span>
                  </div>
                  <p className="text-2xl font-extrabold">{kpi.value}</p>
                  <p className="text-xs text-muted-foreground">{kpi.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-8">
              {/* Revenue Chart */}
              <div className="lg:col-span-2 glass-card rounded-2xl p-6">
                <h3 className="font-bold mb-4">Weekly Revenue</h3>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                    <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '12px' }} />
                    <Bar dataKey="revenue" fill="hsl(var(--accent))" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Occupancy Pie */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-bold mb-4">Slot Occupancy</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={occupancyData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={4}>
                      {occupancyData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {occupancyData.map(d => (
                    <div key={d.name} className="flex items-center gap-2 text-xs">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                      <span className="text-muted-foreground">{d.name}: {d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Locations */}
            <div className="glass-card rounded-2xl p-6 mb-8">
              <h3 className="font-bold mb-4">Top Locations by Occupancy</h3>
              <div className="space-y-3">
                {parkingLocations.slice(0, 5).map(loc => {
                  const occ = ((loc.totalSlots - loc.availableSlots) / loc.totalSlots * 100);
                  return (
                    <div key={loc.id} className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium">{loc.name}</span>
                          <span className="text-xs text-muted-foreground">{occ.toFixed(0)}%</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all ${occ > 80 ? 'bg-destructive' : occ > 50 ? 'bg-warning' : 'bg-success'}`}
                            style={{ width: `${occ}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-bold mb-4">Recent Bookings</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 font-medium text-muted-foreground">Ref</th>
                      <th className="text-left py-3 font-medium text-muted-foreground">User</th>
                      <th className="text-left py-3 font-medium text-muted-foreground">Location</th>
                      <th className="text-left py-3 font-medium text-muted-foreground">Amount</th>
                      <th className="text-left py-3 font-medium text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map(b => (
                      <tr key={b.ref} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                        <td className="py-3 font-mono text-xs">{b.ref}</td>
                        <td className="py-3">{b.user}</td>
                        <td className="py-3 text-muted-foreground">{b.location}</td>
                        <td className="py-3 font-medium">{formatINR(b.amount)}</td>
                        <td className={`py-3 capitalize font-medium ${statusColor[b.status]}`}>{b.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
