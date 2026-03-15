import { Card } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Java Full Stack Developer Intern",
      company: "Gateways Software Solution",
      period: "Dec 2025 – Jan 2026",
      points: [
        "Engineered robust backend modules using Spring Boot and Core Java to ensure 99.9% system availability.",
        "Architected and documented 10+ RESTful APIs, improving data flow efficiency between MySQL and client-side systems by 25%.",
        "Applied advanced OOP concepts to build reusable components, reducing overall code redundancy by 20%.",
      ],
    },
    {
      title: "Front-End Developer Intern",
      company: "Visionary Technologies",
      period: "Oct 2024 – Mar 2025",
      points: [
        "Developed 15+ interactive and responsive user interfaces using HTML, CSS, and modern JavaScript.",
        "Optimized frontend performance, resulting in a 30% reduction in page load times across mobile and desktop platforms.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4 font-mono">Career</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="bg-text-gradient bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="w-12 h-px bg-foreground/20 mx-auto mt-6"></div>
        </div>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <Card key={exp.title} className="p-6 md:p-8 bg-card border-border shadow-card hover:border-foreground/10 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-md bg-foreground/5 mt-1 flex-shrink-0">
                  <Briefcase className="w-5 h-5 text-foreground/60" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                    <h3 className="text-lg font-semibold">{exp.title}</h3>
                    <span className="text-xs font-mono text-muted-foreground">{exp.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{exp.company}</p>
                  <ul className="space-y-2">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                        <div className="w-1 h-1 bg-foreground/30 rounded-full mt-2 flex-shrink-0"></div>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
