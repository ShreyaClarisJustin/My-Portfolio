import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  // {
  //   icon: Code2,
  //   title: "Clean Code",
  //   description:
  //     "Writing maintainable, scalable code that stands the test of time.",
  // },
  // {
  //   icon: Rocket,
  //   title: "Performance",
  //   description:
  //     "Optimizing for speed and delivering lightning-fast user experiences.",
  // },
  // {
  //   icon: Users,
  //   title: "Collaboration",
  //   description: "Working closely with teams to bring ideas to life.",
  // },
  // {
  //   icon: Lightbulb,
  //   title: "Innovation",
  //   description:
  //     "Staying ahead with the latest technologies and best practices.",
  // },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8 text-center mx-auto max-w-2xl font-bold leading-tight">
            <div className="animate-fade-in">
              <span className="font-serif font-bold tracking-wider uppercase 
  text-secondary-foreground  text-3xl 
  md:text-4xl 
  lg:text-5xl font-bold leading-tight text-secondary-foreground text-lg font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 >
              {/* Building the future,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time.
              </span> */}
            </h2>

            <div className=" text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I am a 3rd year Computer Science Engineering student with a strong interest in software development and problem solving. I enjoy building web applications using modern technologies and continuously improving my technical skills. 
                Core strengths include teamwork,collaboration and communication,with a keen interest in exploring new opportunities.
                I am eager to apply my knowledge to real-world projects and grow as a developer.

              </p>
              <p>
                
              </p>
              <p>
                
              </p>
            </div>

            <div >
              {/* <p className="text-lg font-medium italic text-foreground">
                "My mission is to create digital experiences that are not just
                functional, but truly delightful — products that users love to
                use and developers love to maintain."
              </p> */}
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
