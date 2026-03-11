import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/mockData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plans = [
  {
    name: "Basic",
    price: 999,
    features: ["Up to 20 bookings/month", "2 selected cities", "Standard slots only", "Email support"],
  },
  {
    name: "Premium",
    price: 2499,
    popular: true,
    features: ["Unlimited bookings", "All 8 cities", "All slot types including EV", "Priority booking (30-min hold)", "10% discount on extra charges", "Phone + Email support"],
  },
  {
    name: "Enterprise",
    price: 4999,
    features: ["Everything in Premium", "Up to 5 vehicles", "Dedicated slot reservation", "Monthly invoice + GST receipt", "Dedicated account manager"],
  },
];

export default function SubscriptionPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold mb-4">Subscription Plans</h1>
            <p className="text-muted-foreground">Save more with a monthly subscription. Cancel anytime.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-2xl p-8 relative ${plan.popular ? 'bg-primary text-primary-foreground ring-2 ring-accent' : 'glass-card'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                      <Star className="w-3 h-3" /> Recommended
                    </span>
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-extrabold">{formatINR(plan.price)}</span>
                  <span className={`text-sm ${plan.popular ? 'text-primary-foreground/60' : 'text-muted-foreground'}`}>/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.popular ? 'text-accent' : 'text-success'}`} />
                      <span className={plan.popular ? 'text-primary-foreground/80' : ''}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button className={`w-full rounded-xl h-12 font-semibold ${
                  plan.popular ? 'bg-accent text-accent-foreground hover:bg-accent/90' : ''
                }`}>
                  Subscribe Now
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
