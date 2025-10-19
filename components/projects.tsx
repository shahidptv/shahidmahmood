import { Code2, Target, TrendingUp } from "lucide-react"

const projects = [
  {
    title: "PTV Payroll Management System",
    role: "Lead Developer",
    description:
      "Full-stack payroll engine handling 5,000+ employees with tax calculations, payslips, vouchers and budget reports.",
    problem: "Payroll was spread across spreadsheets and legacy systems; monthly closures were slow and error-prone.",
    approach:
      "Built a web-based payroll engine with robust schema, tax calc modules, payslip generation and reporting dashboards.",
    outcome:
      "Centralized payroll for 5,000+ employees with automated reporting and reduced manual reconciliation by 80%.",
    tech: ["SQL Server", "ASP.NET", "JavaScript", "Bootstrap", "Database Design"],
    year: "2014-2022",
    impact: "80% reduction in manual work",
  },
  {
    title: "TV-Fee License & Analytical System",
    role: "Full-Stack Developer",
    description: "Survey data capture, analytics and reporting system for national TV operations.",
    problem: "Manual data collection and reporting was time-consuming and error-prone.",
    approach: "Developed a comprehensive web-based system with real-time data capture and advanced analytics.",
    outcome: "Automated data collection and reporting, reducing processing time by 70%.",
    tech: ["SQL Server", "ASP.NET", "Analytics", "Reporting"],
    year: "2018-2021",
    impact: "70% faster processing",
  },
  {
    title: "Transfinity VR Arcade",
    role: "Technical Lead & Digital Marketing",
    description: "Led technical deployment and digital marketing of Pakistan's first VR arcade (HTC VIVE).",
    problem: "New VR arcade needed technical setup, staff training, and digital marketing strategy.",
    approach: "Managed hardware setup, staff training, and executed comprehensive digital marketing campaign.",
    outcome: "Successfully launched and operated Pakistan's first VR arcade with strong market presence.",
    tech: ["HTC VIVE", "Hardware Setup", "Digital Marketing", "Midjourney", "Canva"],
    year: "2019-2020",
    impact: "Market leader in VR",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card/50 to-background">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 text-foreground">Featured Projects</h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full"></div>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative p-8 bg-card border-2 border-primary/20 rounded-xl hover:border-primary/50 transition-all duration-300 card-hover overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-secondary/3 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-2">
                    <Code2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
                      <p className="text-sm text-primary font-semibold mt-1">{project.role}</p>
                    </div>
                  </div>
                </div>
                <span className="text-sm text-foreground/60 whitespace-nowrap px-3 py-1 bg-primary/10 rounded-full">
                  {project.year}
                </span>
              </div>

              <p className="text-foreground/70 mb-6 leading-relaxed">{project.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6 py-6 border-y border-primary/10">
                <div className="flex gap-3">
                  <Target className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1 text-sm uppercase tracking-wide">Problem</h4>
                    <p className="text-sm text-foreground/60">{project.problem}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Code2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1 text-sm uppercase tracking-wide">Approach</h4>
                    <p className="text-sm text-foreground/60">{project.approach}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <TrendingUp className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1 text-sm uppercase tracking-wide">Outcome</h4>
                    <p className="text-sm text-foreground/60">{project.outcome}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full border border-primary/30 hover:border-primary/60 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-accent font-semibold text-sm whitespace-nowrap">
                  <TrendingUp size={16} />
                  {project.impact}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
