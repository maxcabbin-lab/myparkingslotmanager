import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, MapPin, Star, Filter, SlidersHorizontal, Car, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { parkingLocations, formatINR, getAvailabilityColor } from "@/lib/mockData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cities = [...new Set(parkingLocations.map(l => l.city))];
const allAmenities = [...new Set(parkingLocations.flatMap(l => l.amenities))];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);

  const filtered = useMemo(() => {
    return parkingLocations.filter(l => {
      const matchesQuery = !query || l.name.toLowerCase().includes(query.toLowerCase()) || l.city.toLowerCase().includes(query.toLowerCase()) || l.address.toLowerCase().includes(query.toLowerCase());
      const matchesCity = !selectedCity || l.city === selectedCity;
      const matchesAmenities = selectedAmenities.length === 0 || selectedAmenities.every(a => l.amenities.includes(a));
      const matchesPrice = l.pricePerHour >= priceRange[0] && l.pricePerHour <= priceRange[1];
      return matchesQuery && matchesCity && matchesAmenities && matchesPrice;
    });
  }, [query, selectedCity, selectedAmenities, priceRange]);

  const toggleAmenity = (a: string) => {
    setSelectedAmenities(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4">
          {/* Search Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold mb-2">Find Parking</h1>
            <p className="text-muted-foreground">Search across {parkingLocations.length} locations in {cities.length} cities</p>
          </div>

          {/* Search & Filters */}
          <div className="flex gap-3 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by location, city, or area..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="pl-10 h-12 rounded-xl"
              />
            </div>
            <Button
              variant="outline"
              className="h-12 rounded-xl gap-2"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </Button>
          </div>

          {/* City pills */}
          <div className="flex flex-wrap gap-2 mb-4">
            <button
              onClick={() => setSelectedCity(null)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                !selectedCity ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              All Cities
            </button>
            {cities.map(c => (
              <button
                key={c}
                onClick={() => setSelectedCity(selectedCity === c ? null : c)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedCity === c ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="glass-card rounded-2xl p-6 mb-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold">Filters</h3>
                <button onClick={() => { setSelectedAmenities([]); setPriceRange([0, 100]); }} className="text-sm text-accent">
                  Clear All
                </button>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium mb-2">Amenities</p>
                <div className="flex flex-wrap gap-2">
                  {allAmenities.map(a => (
                    <button
                      key={a}
                      onClick={() => toggleAmenity(a)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        selectedAmenities.includes(a) ? 'bg-accent text-accent-foreground border-accent' : 'border-border hover:bg-secondary'
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium mb-2">Price Range: {formatINR(priceRange[0])} — {formatINR(priceRange[1])}/hr</p>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={priceRange[1]}
                  onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-full accent-[hsl(var(--accent))]"
                />
              </div>
            </motion.div>
          )}

          {/* Results */}
          <div className="mb-4 text-sm text-muted-foreground">
            {filtered.length} location{filtered.length !== 1 ? 's' : ''} found
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((loc, i) => {
              const avColor = getAvailabilityColor(loc.availableSlots, loc.totalSlots);
              return (
                <motion.div
                  key={loc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link to={`/location/${loc.id}`}>
                    <div className="glass-card rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 group">
                      <div className="h-40 bg-gradient-to-br from-accent/20 to-accent/5 relative flex items-center justify-center">
                        <Car className="w-16 h-16 text-accent/30 group-hover:scale-110 transition-transform" />
                        <div className="absolute top-3 right-3">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                            avColor === 'success' ? 'bg-success/10 text-success' :
                            avColor === 'warning' ? 'bg-warning/10 text-warning' :
                            'bg-destructive/10 text-destructive'
                          }`}>
                            {loc.availableSlots} / {loc.totalSlots} slots
                          </span>
                        </div>
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold text-lg mb-1">{loc.name}</h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3">
                          <MapPin className="w-3.5 h-3.5" /> {loc.address}, {loc.city}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {loc.amenities.slice(0, 3).map(a => (
                            <Badge key={a} variant="secondary" className="text-xs font-normal">{a}</Badge>
                          ))}
                          {loc.amenities.length > 3 && (
                            <Badge variant="secondary" className="text-xs font-normal">+{loc.amenities.length - 3}</Badge>
                          )}
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-xl font-bold text-accent">{formatINR(loc.pricePerHour)}</span>
                            <span className="text-xs text-muted-foreground">/hr</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-warning text-warning" />
                            <span className="font-semibold text-sm">{loc.rating}</span>
                            <span className="text-xs text-muted-foreground">({loc.totalReviews})</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <Car className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">No parking locations found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
