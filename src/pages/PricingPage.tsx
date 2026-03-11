import { motion } from "framer-motion";
import { Check, Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/mockData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plans = [
  {
    name: "Basic",
    price: 999,
    popular: false,
    features: [
      "Up to 20 bookings/month",
      "2 selected cities",
      "Standard slots only",
      "Email support",
      "Basic dashboard",
    ],
  },
  {
    name: "Premium",
    price: 2499,
    popular: true,
    features: [
      "Unlimited bookings",
      "All 8 cities",
      "All slot types including EV",
      "Priority booking (30-min hold)",
      "10% discount on extra charges",
      "Phone + Email support",
    ],
  },
  {
    name: "Enterprise",
    price: 4999,
    popular: false,
    features: [
      "Everything in Premium",
      "Up to 5 vehicles",
      "Dedicated slot reservation",
      "Monthly invoice + GST receipt",
      "Dedicated account manager",
      "Custom integrations",
    ],
  },
];

const faqs = [
  { q: "Can I cancel my subscription anytime?", a: "Yes, you can cancel anytime. We offer prorated refunds for the remaining period." },
  { q: "How does the priority booking work?", a: "Premium and Enterprise users get a 30-minute advance hold on slots during peak hours." },
  { q: "Are all cities included in the Basic plan?", a: "No, Basic plan covers 2 cities of your choice. Premium and Enterprise cover all cities." },
  { q: "Do you offer GST invoices?", a: "Yes, Enterprise plan includes monthly GST-compliant invoices. Other plans receive digital receipts." },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold mb-4">Simple, Transparent Pricing</h1>
            <p className="text-muted-foreground max-w-md mx-auto">Choose the plan that fits your parking needs. All plans include GST.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-20">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`rounded-2xl p-8 relative ${plan.popular ? 'bg-primary text-primary-foreground ring-2 ring-accent' : 'glass-card'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                      <Star className="w-3 h-3" /> Most Popular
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
                  plan.popular ? 'bg-accent text-accent-foreground hover:bg-accent/90' : 'bg-primary text-primary-foreground hover:bg-primary/90'
                }`}>
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Subscribe Now'}
                </Button>
              </motion.div>
            ))}
          </div>

          {/* FAQs */}
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-extrabold text-center mb-8">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map(f => (
                <details key={f.q} className="glass-card rounded-xl p-5 group">
                  <summary className="font-semibold cursor-pointer list-none flex items-center justify-between">
                    {f.q}
                    <span className="text-muted-foreground group-open:rotate-45 transition-transform text-xl">+</span>
                  </summary>
                  <p className="text-sm text-muted-foreground mt-3">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
