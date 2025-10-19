import { Cloud, Code, Database, Zap, Palette, GitBranch } from "lucide-react"

const skillCategories = [
  {
    category: "Cloud & AI",
    icon: Cloud,
    skills: [
      "Prompt Engineering",
      "GenAI Pipelines",
      "Agentic Workflows",
      "Gemini CLI",
      "Qwen Code CLI",
      "n8n Automation",
    ],
  },
  {
    category: "Backend & APIs",
    icon: Database,
    skills: [
      "FastAPI",
      "Node.js",
      "Serverless Databases",
      "SQL Server",
      "MySQL",
      "Stored Procedures",
      "Performance Tuning",
    ],
  },
  {
    category: "Frontend & Stacks",
    icon: Code,
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Responsive Design", "UI/UX"],
  },
  {
    category: "DevOps & Tools",
    icon: GitBranch,
    skills: ["Git", "CI/CD", "Automated Testing", "API Integrations", "Terraform", "Cloud Infrastructure"],
  },
  {
    category: "Data & DBA",
    icon: Zap,
    skills: [
      "Database Design",
      "Backup & Recovery",
      "Indexing",
      "Transaction Tuning",
      "Analytics Reporting",
      "Query Optimization",
    ],
  },
  {
    category: "Design & Media",
    icon: Palette,
    skills: ["Adobe Photoshop", "Canva", "Figma", "Midjourney", "DALL-E", "Video Editing", "Graphics Design"],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card/50">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 text-foreground">Skills & Expertise</h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={index}
                className="group p-6 bg-card rounded-xl border border-primary/20 hover:border-primary/50 transition-all duration-300 card-hover"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="w-6 h-6 text-accent group-hover:text-primary transition-colors" />
                  <h3 className="text-lg font-bold text-foreground">{category.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 text-xs font-semibold bg-gradient-to-r from-primary/15 to-secondary/15 text-primary rounded-full border border-primary/30 hover:border-primary/60 hover:from-primary/25 hover:to-secondary/25 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
