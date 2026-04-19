import { BookOpen, IndianRupee, Lightbulb, ListChecks, Globe } from "lucide-react";

const features = [
  { icon: BookOpen, title: "Beginner Friendly", desc: "Koi bhi samajh sake, itna simple" },
  { icon: IndianRupee, title: "India Focused 🇮🇳", desc: "₹ mein budget, desi methods" },
  { icon: Lightbulb, title: "No Experience Required", desc: "Zero se hero tak ka guide" },
  { icon: ListChecks, title: "Step-by-Step Guidance", desc: "A to Z complete plan milega" },
  { icon: Globe, title: "Works for ANY Business", desc: "Chai stall se tech startup tak" },
];

const FeaturesSection = () => {
  return (
    <section className="container py-16 px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
        Why <span className="text-gradient">EarnCraft AI</span>? 🌟
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
        {features.map((f, i) => (
          <div
            key={i}
            className="gradient-card rounded-xl border border-border p-5 text-center shadow-card hover:border-primary/40 hover:shadow-glow transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mx-auto mb-3">
              <f.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-1 text-sm">{f.title}</h3>
            <p className="text-xs text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
