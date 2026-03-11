import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Car, Plus, Trash2, Edit2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";

const initialVehicles = [
  { id: '1', number: 'DL-01-AB-1234', type: 'car', brand: 'Hyundai', model: 'Creta', isDefault: true },
  { id: '2', number: 'DL-02-CD-5678', type: 'bike', brand: 'Royal Enfield', model: 'Classic 350', isDefault: false },
];

export default function ProfilePage() {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [showAddVehicle, setShowAddVehicle] = useState(false);
  const [newVehicle, setNewVehicle] = useState({ number: '', type: 'car', brand: '', model: '' });

  const addVehicle = () => {
    if (!newVehicle.number) return;
    setVehicles([...vehicles, { id: Date.now().toString(), ...newVehicle, isDefault: false }]);
    setNewVehicle({ number: '', type: 'car', brand: '', model: '' });
    setShowAddVehicle(false);
    toast.success("Vehicle added successfully!");
  };

  const removeVehicle = (id: string) => {
    setVehicles(vehicles.filter(v => v.id !== id));
    toast.success("Vehicle removed.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-2xl">
          <h1 className="text-3xl font-extrabold mb-8">My Profile</h1>

          {/* Profile Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                <User className="w-8 h-8 text-accent" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Rahul Sharma</h2>
                <p className="text-sm text-muted-foreground">Member since March 2026</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Full Name</label>
                <Input defaultValue="Rahul Sharma" className="rounded-xl" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Email</label>
                <Input defaultValue="rahul.sharma@email.com" type="email" className="rounded-xl" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Phone</label>
                <Input defaultValue="+91 98765 43210" className="rounded-xl" />
              </div>
              <Button onClick={() => toast.success("Profile updated!")} className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl gap-2">
                <Save className="w-4 h-4" /> Save Changes
              </Button>
            </div>
          </motion.div>

          {/* Vehicles */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">My Vehicles</h2>
              <Button variant="outline" size="sm" onClick={() => setShowAddVehicle(!showAddVehicle)} className="rounded-xl gap-2">
                <Plus className="w-4 h-4" /> Add Vehicle
              </Button>
            </div>

            {showAddVehicle && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-secondary rounded-xl p-4 mb-4 space-y-3">
                <Input placeholder="Vehicle Number (e.g., DL-01-AB-1234)" value={newVehicle.number} onChange={e => setNewVehicle({ ...newVehicle, number: e.target.value.toUpperCase() })} className="rounded-xl font-mono" />
                <div className="grid grid-cols-3 gap-3">
                  <Input placeholder="Brand" value={newVehicle.brand} onChange={e => setNewVehicle({ ...newVehicle, brand: e.target.value })} className="rounded-xl" />
                  <Input placeholder="Model" value={newVehicle.model} onChange={e => setNewVehicle({ ...newVehicle, model: e.target.value })} className="rounded-xl" />
                  <select
                    value={newVehicle.type}
                    onChange={e => setNewVehicle({ ...newVehicle, type: e.target.value })}
                    className="rounded-xl border border-input bg-background px-3 text-sm"
                  >
                    <option value="car">Car</option>
                    <option value="bike">Bike</option>
                    <option value="truck">Truck</option>
                    <option value="ev">EV</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <Button onClick={addVehicle} size="sm" className="bg-accent text-accent-foreground rounded-xl">Add</Button>
                  <Button onClick={() => setShowAddVehicle(false)} size="sm" variant="ghost" className="rounded-xl">Cancel</Button>
                </div>
              </motion.div>
            )}

            <div className="space-y-3">
              {vehicles.map(v => (
                <div key={v.id} className="flex items-center justify-between bg-secondary rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <Car className="w-5 h-5 text-accent" />
                    <div>
                      <p className="font-mono font-semibold text-sm">{v.number}</p>
                      <p className="text-xs text-muted-foreground">{v.brand} {v.model} • {v.type}</p>
                    </div>
                    {v.isDefault && <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full">Default</span>}
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeVehicle(v.id)} className="text-destructive hover:text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
