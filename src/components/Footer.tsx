import { Github, Linkedin, Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const socialLinks = [
    { icon: Mail, href: "mailto:ajay2005040301@gmail.com", label: "Email" },
    { icon: Phone, href: "tel:+916382765479", label: "Phone" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/ajaym", label: "LinkedIn" },
    { icon: Github, href: "https://github.com/Ajaymeiyyappan01", label: "GitHub" },
  ];

  return (
    <footer className="py-10 px-6 border-t border-border">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-xs text-muted-foreground">
          © {currentYear} Ajay M — Built with React & TypeScript
        </p>
        <div className="flex items-center gap-3">
          {socialLinks.map((social) => {
            const IconComponent = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="p-2 rounded-md border border-border hover:border-foreground/20 hover:bg-foreground/5 transition-all duration-300"
                aria-label={social.label}
              >
                <IconComponent className="w-3.5 h-3.5 text-muted-foreground" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
