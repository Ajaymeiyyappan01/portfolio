import { Card } from "@/components/ui/card";
import { Award, Trophy } from "lucide-react";

const Certifications = () => {
  const items = [
    {
      title: "Introduction to Front-End Development",
      issuer: "Meta",
      date: "Mar 2024",
      description: "Professional certification focused on responsive design and UI/UX best practices.",
      icon: Award,
    },
    {
      title: "Top 10 Finalist — GENBRAINS",
      issuer: "Tamil Nadu State-Level Competition",
      date: "Apr 2025",
      description: "Ranked in the top 10 state-level teams out of 200+ participants for innovative API-driven UI solutions.",
      icon: Trophy,
    },
  ];

  return (
    <section id="certifications" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4 font-mono">Recognition</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="bg-text-gradient bg-clip-text text-transparent">Awards & Certifications</span>
          </h2>
          <div className="w-12 h-px bg-foreground/20 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {items.map((item) => {
            const IconComponent = item.icon;
            return (
              <Card key={item.title} className="p-6 bg-card border-border shadow-card hover:border-foreground/10 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-md bg-foreground/5 flex-shrink-0">
                    <IconComponent className="w-5 h-5 text-foreground/60" />
                  </div>
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                      <h3 className="text-base font-semibold">{item.title}</h3>
                    </div>
                    <p className="text-xs font-mono text-muted-foreground mb-2">{item.issuer} · {item.date}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
