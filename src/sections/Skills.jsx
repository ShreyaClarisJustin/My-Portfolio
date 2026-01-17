import {
  Code,
  Database,
  Wrench,
  Globe,
} from "lucide-react";

const skillsData = [
  {
    title: "Languages",
    icon: Code,
    skills: ["C", "Java", "Python", "JavaScript"],
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: ["HTML", "CSS", "React JS", "Tailwind"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MySQL","MongoDB"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git & GitHub", "VS Code"],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-highlight/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-serif font-bold tracking-wider uppercase 
  text-secondary-foreground  text-3xl 
  md:text-4xl 
  lg:text-5xl text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Skills
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            What I{" "}
            <span className="font-serif italic font-normal text-dark green">
              Know
            </span>
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillsData.map((category, index) => (
            <div
              key={index}
              className="glass p-8 rounded-3xl border border-primary/30 animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <category.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">
                  {category.title}
                </h3>
              </div>

              <ul className="space-y-3">
                {category.skills.map((skill, i) => (
                  <li
                    key={i}
                    className="flex items-center font-bold leading-tight gap-3 text-muted-foreground"
                  >
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
