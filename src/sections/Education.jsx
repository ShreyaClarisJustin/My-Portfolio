import { GraduationCap } from "lucide-react";

export const Education = () => {
  return (
    <section id="education" className="py-32 relative overflow-hidden">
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
  lg:text-5xl font-medium tracking-wider animate-fade-in">
            Education
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Academic{" "}
            <span className="font-serif italic font-normal text-dark green">
              Background
            </span>
          </h2>
        </div>

        {/* Education Card */}
        <div className="max-w-4xl mx-auto">
          <div className="glass p-8 rounded-3xl border border-primary/30 animate-fade-in animation-delay-200">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">
                  B.Tech in Computer Science and Engineering
                </h3>
                <p className="text-muted-foreground">
                  Rajiv Gandhi Institute of Technology,Kottayam
                </p>
                <p className="text-sm text-muted-foreground">
                  2023 – 2027
                </p>
              </div>
            </div>

            {/* CGPA (Optional) */}
            <p className="text-sm mb-6">
              <span className="font-medium">Current CGPA:</span>{" "}
              <span className="text-muted-foreground">8.84</span>
            </p>

            {/* Relevant Subjects */}
            <div>
              <h4 className="font-medium mb-3">Relevant Subjects</h4>
              <ul className="grid sm:grid-cols-2 gap-y-2 gap-x-6 text-muted-foreground">
                <li>• Data Structures</li>
                <li>• Database Management Systems</li>
                <li>• Operating Systems</li>
                <li>• Computer Networks</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
