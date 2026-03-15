import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Phone, ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import profilePhoto from "@/assets/profile-photo.jpg";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-hero-gradient" />
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-10 flex justify-center">
          <div className="relative">
            <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-2 border-foreground/20 shadow-card">
              <img 
                src={profilePhoto} 
                alt="Ajay M - Software Developer" 
                className="w-full h-full object-cover grayscale"
              />
            </div>
          </div>
        </div>

        <div className="mb-10">
          <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4 font-mono">
            Software Developer
          </p>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight animate-fade-in">
            <span className="bg-text-gradient bg-clip-text text-transparent">
              Ajay M
            </span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Strong foundation in Core Java, Spring Boot, and SQL. Experienced in building 
            scalable backend architectures and RESTful APIs. Committed to clean, maintainable code.
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-10">
          {[
            { href: "mailto:ajay2005040301@gmail.com", Icon: Mail },
            { href: "tel:+916382765479", Icon: Phone },
            { href: "https://www.linkedin.com/in/ajaym", Icon: Linkedin, external: true },
            { href: "https://github.com/Ajaymeiyyappan01", Icon: Github, external: true },
          ].map(({ href, Icon, external }) => (
            <a
              key={href}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="p-3 rounded-full border border-border bg-card/40 backdrop-blur-sm hover:bg-foreground/10 hover:border-foreground/30 transition-all duration-300"
            >
              <Icon className="w-4 h-4 text-foreground/70" />
            </a>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button 
            onClick={() => scrollToSection('projects')}
            className="bg-foreground text-background hover:bg-foreground/90 transition-all duration-300 font-medium tracking-wide"
            size="lg"
          >
            View My Work
          </Button>
          <Button 
            onClick={() => scrollToSection('contact')}
            variant="outline"
            className="border-foreground/20 text-foreground hover:bg-foreground/5 transition-all duration-300 font-medium tracking-wide"
            size="lg"
          >
            Get In Touch
          </Button>
        </div>

        <div className="animate-bounce-slow">
          <ArrowDown 
            className="w-5 h-5 mx-auto text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
            onClick={() => scrollToSection('about')}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
