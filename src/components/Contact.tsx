import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    { icon: Mail, label: "Email", value: "ajay2005040301@gmail.com", action: () => window.open("mailto:ajay2005040301@gmail.com") },
    { icon: Phone, label: "Phone", value: "+91 6382765479", action: () => window.open("tel:+916382765479") },
    { icon: MapPin, label: "Location", value: "Madurai, Tamil Nadu, India" },
  ];

  return (
    <section id="contact" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4 font-mono">Contact</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="bg-text-gradient bg-clip-text text-transparent">Get In Touch</span>
          </h2>
          <div className="w-12 h-px bg-foreground/20 mx-auto mt-6"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            {contactInfo.map((info) => {
              const IconComponent = info.icon;
              return (
                <Card
                  key={info.label}
                  className={`p-5 bg-card border-border hover:border-foreground/10 transition-all duration-300 ${info.action ? 'cursor-pointer' : ''}`}
                  onClick={info.action}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-md bg-foreground/5">
                      <IconComponent className="w-4 h-4 text-foreground/60" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{info.label}</p>
                      <p className="text-foreground font-medium text-sm">{info.value}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <Card className="p-8 bg-card border-border shadow-card">
            <h3 className="text-xl font-semibold mb-3">Ready to Work Together?</h3>
            <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
              I'm currently open to new opportunities in software development, 
              particularly in backend development with Java and Spring Boot.
            </p>
            <div className="space-y-3">
              <Button
                onClick={() => window.open('mailto:ajay2005040301@gmail.com?subject=Job Opportunity', '_blank')}
                className="w-full bg-foreground text-background hover:bg-foreground/90 font-medium tracking-wide"
                size="lg"
              >
                <Mail className="w-4 h-4 mr-2" />
                Send Email
              </Button>
              <Button
                onClick={() => window.open('https://www.linkedin.com/in/ajaym', '_blank')}
                variant="outline"
                className="w-full border-foreground/20 text-foreground hover:bg-foreground/5 font-medium tracking-wide"
                size="lg"
              >
                <Linkedin className="w-4 h-4 mr-2" />
                Connect on LinkedIn
              </Button>
            </div>
            <div className="mt-6 pt-5 border-t border-border text-xs text-muted-foreground space-y-1">
              <p><span className="text-foreground/70">Status:</span> Open to opportunities</p>
              <p><span className="text-foreground/70">Preferred:</span> Backend / Full-Stack Developer</p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
