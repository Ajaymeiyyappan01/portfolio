import { Card } from "@/components/ui/card";
import profilePhoto from "@/assets/profile-photo.jpg";

const About = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4 font-mono">About</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="bg-text-gradient bg-clip-text text-transparent">About Me</span>
          </h2>
          <div className="w-12 h-px bg-foreground/20 mx-auto mt-6"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-1 flex justify-center">
            <div className="w-56 h-56 rounded-lg overflow-hidden border border-border shadow-card">
              <img src={profilePhoto} alt="Ajay M" className="w-full h-full object-cover grayscale" />
            </div>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <h3 className="text-xl font-semibold text-foreground">Software Developer & Problem Solver</h3>
            <p className="text-muted-foreground leading-relaxed">
              As a Software Developer, I have a strong foundation in Core Java, Spring Boot, and SQL. 
              I am experienced in building scalable backend architectures and RESTful APIs using 
              Object-Oriented Programming (OOP) principles.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I have a proven track record of designing responsive user interfaces and optimizing database 
              schemas to enhance system efficiency. I am committed to writing clean, maintainable code 
              and solving complex algorithmic challenges.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <Card className="p-8 bg-card border-border shadow-card">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/60 mb-3">Education</h4>
                <h5 className="font-semibold text-foreground">B.Tech in Information Technology</h5>
                <p className="text-muted-foreground text-sm">K.L.N. College of Engineering</p>
                <p className="text-foreground/50 font-mono text-xs mt-1">CGPA: 8.42/10 · Expected 2026</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/60 mb-3">Location</h4>
                <p className="text-muted-foreground text-sm">Madurai, Tamil Nadu, India</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/60 mb-3">Status</h4>
                <p className="text-foreground font-medium">Open to opportunities</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
