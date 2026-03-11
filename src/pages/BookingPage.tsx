import { useState, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Calendar, Clock, Car, CreditCard, Check, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { parkingLocations, formatINR, generateSlots, ParkingSlot } from "@/lib/mockData";
import Navbar from "@/components/Navbar";
import { QRCodeSVG } from "qrcode.react";

const stepLabels = ["Date & Time", "Select Slot", "Vehicle", "Payment"];

export default function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = parkingLocations.find(l => l.id === id);
  const [step, setStep] = useState(0);
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("14:00");
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null);
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [vehicleType, setVehicleType] = useState("car");
  const [paymentMode, setPaymentMode] = useState<"online" | "on_spot">("online");
  const [booked, setBooked] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  const slots = useMemo(() => location ? generateSlots(location.id, Math.min(location.totalSlots, 48)) : [], [location]);

  if (!location) {
    return <div className="min-h-screen flex items-center justify-center"><p>Location not found</p></div>;
  }

  const duration = (() => {
    if (!startTime || !endTime) return 0;
    const [sh, sm] = startTime.split(":").map(Number);
    const [eh, em] = endTime.split(":").map(Number);
    return Math.max(0, (eh * 60 + em - sh * 60 - sm) / 60);
  })();

  const baseAmount = duration * location.pricePerHour;
  const tax = baseAmount * 0.18;
  const total = baseAmount + tax;

  const canNext = () => {
    if (step === 0) return date && startTime && endTime && duration > 0;
    if (step === 1) return selectedSlot !== null;
    if (step === 2) return vehicleNumber.trim().length >= 4;
    return true;
  };

  const handleBook = () => {
    const ref = `PKG-${date.replace(/-/g, '')}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    setBookingRef(ref);
    setBooked(true);
  };

  if (booked) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 pb-16">
          <div className="container mx-auto px-4 max-w-lg">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card rounded-2xl p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-success" />
              </div>
              <h1 className="text-2xl font-extrabold mb-2">Booking Confirmed!</h1>
              <p className="text-muted-foreground mb-6">Your parking slot has been reserved successfully</p>

              <div className="bg-secondary rounded-xl p-4 mb-6">
                <QRCodeSVG value={bookingRef} size={140} className="mx-auto mb-3" />
                <p className="font-mono text-sm font-semibold">{bookingRef}</p>
              </div>

              <div className="space-y-3 text-left text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Location</span><span className="font-medium">{location.name}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Slot</span><span className="font-mono font-medium">{selectedSlot?.slotNumber} ({selectedSlot?.floor})</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Date</span><span className="font-medium">{date}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Time</span><span className="font-medium">{startTime} — {endTime}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Vehicle</span><span className="font-mono font-medium">{vehicleNumber}</span></div>
                <div className="flex justify-between border-t border-border pt-3"><span className="font-semibold">Total</span><span className="font-bold text-accent">{formatINR(total)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Payment</span><span className="font-medium capitalize">{paymentMode === 'on_spot' ? 'Pay on Arrival' : 'Paid Online'}</span></div>
              </div>

              <div className="flex gap-3 mt-8">
                <Link to="/dashboard" className="flex-1"><Button variant="outline" className="w-full rounded-xl">My Bookings</Button></Link>
                <Link to="/search" className="flex-1"><Button className="w-full bg-accent text-accent-foreground rounded-xl">Book Another</Button></Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
            <ChevronLeft className="w-4 h-4" /> Back
          </button>

          <h1 className="text-2xl font-extrabold mb-1">Book Parking</h1>
          <p className="text-muted-foreground mb-8">{location.name} — {location.city}</p>

          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {stepLabels.map((label, i) => (
              <div key={label} className="flex-1 flex flex-col items-center gap-1">
                <div className={`w-full h-1.5 rounded-full transition-colors ${i <= step ? 'bg-accent' : 'bg-border'}`} />
                <span className={`text-[10px] font-medium ${i <= step ? 'text-accent' : 'text-muted-foreground'}`}>{label}</span>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
              {/* Step 0 — Date & Time */}
              {step === 0 && (
                <div className="glass-card rounded-2xl p-6 space-y-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Calendar className="w-5 h-5 text-accent" />
                    <h2 className="text-lg font-bold">Select Date & Time</h2>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Date</label>
                    <Input type="date" value={date} onChange={e => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} className="rounded-xl" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Start Time</label>
                      <Input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} className="rounded-xl" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">End Time</label>
                      <Input type="time" value={endTime} onChange={e => setEndTime(e.target.value)} className="rounded-xl" />
                    </div>
                  </div>
                  {duration > 0 && (
                    <div className="bg-secondary rounded-xl p-4 flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Duration: <strong>{duration}h</strong></span>
                      <span className="font-bold text-accent">{formatINR(baseAmount)} <span className="text-xs font-normal text-muted-foreground">(excl. tax)</span></span>
                    </div>
                  )}
                </div>
              )}

              {/* Step 1 — Select Slot */}
              {step === 1 && (
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Car className="w-5 h-5 text-accent" />
                    <h2 className="text-lg font-bold">Select Your Slot</h2>
                  </div>
                  <div className="flex gap-4 mb-4 text-xs">
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded slot-available" /> Available</span>
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded slot-selected" /> Selected</span>
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded slot-occupied" /> Occupied</span>
                  </div>
                  {[...new Set(slots.map(s => s.floor))].map(floor => (
                    <div key={floor} className="mb-6">
                      <h3 className="text-sm font-semibold text-muted-foreground mb-2">{floor}</h3>
                      <div className="grid grid-cols-8 sm:grid-cols-12 gap-2">
                        {slots.filter(s => s.floor === floor).map(slot => {
                          const isSelected = selectedSlot?.id === slot.id;
                          const isAvailable = slot.status === 'available';
                          return (
                            <button
                              key={slot.id}
                              disabled={!isAvailable}
                              onClick={() => setSelectedSlot(isSelected ? null : slot)}
                              className={`aspect-square rounded-lg flex items-center justify-center text-[10px] font-mono font-medium transition-all ${
                                isSelected ? 'slot-selected scale-110' :
                                isAvailable ? 'slot-available hover:scale-105 cursor-pointer' :
                                slot.status === 'occupied' ? 'slot-occupied cursor-not-allowed' :
                                slot.status === 'reserved' ? 'slot-reserved cursor-not-allowed' :
                                'slot-maintenance cursor-not-allowed'
                              }`}
                            >
                              {slot.slotNumber}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                  {selectedSlot && (
                    <div className="bg-secondary rounded-xl p-4 text-sm">
                      Selected: <strong className="font-mono">{selectedSlot.slotNumber}</strong> ({selectedSlot.floor}) — {selectedSlot.slotType}
                    </div>
                  )}
                </div>
              )}

              {/* Step 2 — Vehicle */}
              {step === 2 && (
                <div className="glass-card rounded-2xl p-6 space-y-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Car className="w-5 h-5 text-accent" />
                    <h2 className="text-lg font-bold">Vehicle Details</h2>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Vehicle Number</label>
                    <Input placeholder="e.g., DL-01-AB-1234" value={vehicleNumber} onChange={e => setVehicleNumber(e.target.value.toUpperCase())} className="rounded-xl font-mono" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Vehicle Type</label>
                    <div className="grid grid-cols-4 gap-3">
                      {['car', 'bike', 'truck', 'ev'].map(t => (
                        <button
                          key={t}
                          onClick={() => setVehicleType(t)}
                          className={`py-3 rounded-xl border text-sm font-medium capitalize transition-colors ${
                            vehicleType === t ? 'bg-accent text-accent-foreground border-accent' : 'border-border hover:bg-secondary'
                          }`}
                        >
                          {t === 'ev' ? 'EV' : t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3 — Payment */}
              {step === 3 && (
                <div className="glass-card rounded-2xl p-6 space-y-6">
                  <div className="flex items-center gap-3 mb-2">
                    <CreditCard className="w-5 h-5 text-accent" />
                    <h2 className="text-lg font-bold">Payment Summary</h2>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Location</span><span>{location.name}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Slot</span><span className="font-mono">{selectedSlot?.slotNumber}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Duration</span><span>{duration} hours</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Vehicle</span><span className="font-mono">{vehicleNumber}</span></div>
                    <div className="border-t border-border pt-3" />
                    <div className="flex justify-between"><span className="text-muted-foreground">Base Amount</span><span>{formatINR(baseAmount)}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">GST (18%)</span><span>{formatINR(tax)}</span></div>
                    <div className="flex justify-between text-base font-bold border-t border-border pt-3">
                      <span>Total</span><span className="text-accent">{formatINR(total)}</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-3 block">Payment Method</label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { value: 'online' as const, label: 'Pay Online', desc: 'Pay now via UPI/Card' },
                        { value: 'on_spot' as const, label: 'Pay on Spot', desc: 'Pay when you arrive' },
                      ].map(p => (
                        <button
                          key={p.value}
                          onClick={() => setPaymentMode(p.value)}
                          className={`p-4 rounded-xl border text-left transition-colors ${
                            paymentMode === p.value ? 'bg-accent/10 border-accent' : 'border-border hover:bg-secondary'
                          }`}
                        >
                          <span className="font-semibold text-sm">{p.label}</span>
                          <span className="text-xs text-muted-foreground block mt-0.5">{p.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <Button variant="outline" disabled={step === 0} onClick={() => setStep(s => s - 1)} className="rounded-xl gap-2">
              <ChevronLeft className="w-4 h-4" /> Previous
            </Button>
            {step < 3 ? (
              <Button disabled={!canNext()} onClick={() => setStep(s => s + 1)} className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl gap-2">
                Next <ChevronRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button onClick={handleBook} className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl gap-2">
                <QrCode className="w-4 h-4" /> Confirm & Book
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
