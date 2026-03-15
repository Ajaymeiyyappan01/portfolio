import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, Brain, ShoppingCart, BookOpen } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "CareerWarmUp",
      subtitle: "AI-Powered Mock Interview System",
      period: "Oct 2025 – Nov 2025",
      description: "Spearheaded the development of an AI-driven platform to simulate realistic technical interview scenarios with automated evaluation logic processing user performance metrics with 95% accuracy.",
      icon: Brain,
      technologies: ["AI/ML", "Java", "Spring Boot", "REST APIs"],
      highlights: ["95% evaluation accuracy", "Facial absence detection", "Realistic interview simulation"],
    },
    {
      title: "TechTrove",
      subtitle: "E-Commerce Platform",
      period: "Jan 2026 – Feb 2026",
      description: "Developed a full-stack electronic resale platform handling concurrent inventory updates for 500+ products with streamlined order processing and secure Role-Based Access Control.",
      icon: ShoppingCart,
      technologies: ["Java", "Spring Boot", "MySQL", "RBAC"],
      highlights: ["500+ products", "15% reduced latency", "Role-based access control"],
    },
    {
      title: "Course Registration System",
      subtitle: "Academic Management Platform",
      period: "Mar 2025 – Apr 2025",
      description: "Built a scalable system to automate student enrollment, successfully managing 1,000+ registration entries with optimized relational database schemas.",
      icon: BookOpen,
      technologies: ["Spring Boot", "Spring Data JPA", "MySQL", "REST APIs"],
      highlights: ["1,000+ registrations", "20% faster data retrieval", "Automated enrollment"],
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4 font-mono">Work</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="bg-text-gradient bg-clip-text text-transparent">Featured Projects</span>
          </h2>
          <div className="w-12 h-px bg-foreground/20 mx-auto mt-6"></div>
        </div>

        <div className="space-y-6">
          {projects.map((project) => {
            const IconComponent = project.icon;
            return (
              <Card key={project.title} className="p-6 md:p-8 bg-card border-border shadow-card hover:border-foreground/10 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-md bg-foreground/5 mt-1 flex-shrink-0">
                    <IconComponent className="w-5 h-5 text-foreground/60" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                      <h3 className="text-lg font-semibold">{project.title}</h3>
                      <span className="text-xs font-mono text-muted-foreground">{project.period}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{project.subtitle}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.highlights.map((h) => (
                        <span key={h} className="text-xs font-mono text-foreground/50 bg-foreground/5 px-2 py-0.5 rounded">
                          {h}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs border-border text-muted-foreground">{tech}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button
            onClick={() => window.open('https://github.com/Ajaymeiyyappan01', '_blank')}
            variant="outline"
            className="border-foreground/20 text-foreground hover:bg-foreground/5 font-medium tracking-wide"
            size="lg"
          >
            <Github className="w-4 h-4 mr-2" />
            View All on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
