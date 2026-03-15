import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Code2, Database, Globe } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    { title: "Programming", icon: Code2, skills: ["Core Java", "Spring", "Spring Boot", "JDBC", "Servlets"] },
    { title: "Web & Databases", icon: Globe, skills: ["HTML", "CSS", "SQL", "MySQL", "RESTful APIs"] },
    { title: "Core Concepts", icon: Database, skills: ["OOP", "Data Structures & Algorithms", "Microservices"] },
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4 font-mono">Expertise</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="bg-text-gradient bg-clip-text text-transparent">Skills & Technologies</span>
          </h2>
          <div className="w-12 h-px bg-foreground/20 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card key={category.title} className="p-6 bg-card border-border shadow-card hover:border-foreground/10 transition-all duration-300">
                <div className="flex items-center mb-4">
                  <div className="p-2 rounded-md bg-foreground/5 mr-3">
                    <IconComponent className="w-5 h-5 text-foreground/60" />
                  </div>
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="outline" className="border-border text-muted-foreground text-xs hover:text-foreground hover:border-foreground/20 transition-colors">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
