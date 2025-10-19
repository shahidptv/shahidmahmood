import Link from "next/link"
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-primary/20 bg-gradient-to-b from-card/50 to-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-bold text-xl mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Shahid Mahmood
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Cloud & AI Engineer building scalable systems, intelligent automation, and user-facing products.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#about" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="#projects"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="#skills"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  Skills
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-foreground">Social</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center gap-2"
                >
                  <Github size={16} />
                  GitHub
                </Link>
              </li>
              <li>
                <Link
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-secondary transition-colors duration-300 flex items-center gap-2"
                >
                  <Linkedin size={16} />
                  LinkedIn
                </Link>
              </li>
              <li>
                <Link
                  href="mailto:shahid@example.com"
                  className="text-muted-foreground hover:text-accent transition-colors duration-300 flex items-center gap-2"
                >
                  <Mail size={16} />
                  Email
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start md:items-end justify-between">
            <Link
              href="#"
              className="p-3 bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 rounded-lg hover:from-primary hover:to-secondary hover:text-primary-foreground transition-all duration-300"
            >
              <ArrowUp size={20} />
            </Link>
          </div>
        </div>

        <div className="border-t border-primary/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {currentYear} Shahid Mahmood. All rights reserved.</p>
          <p className="text-center sm:text-right">Crafted with expertise using modern web technologies.</p>
        </div>
      </div>
    </footer>
  )
}
