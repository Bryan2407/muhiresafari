import aboutHiking from "@/assets/about-hiking.jpg";
import aboutGroup from "@/assets/about-group.jpg";
import aboutTeam from "@/assets/about-team.jpg";
import aboutSafari from "@/assets/about-safari.jpg";
import { Card } from "@/components/ui/card";
import { Users, Award, Globe, Heart } from "lucide-react";

const About = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            About Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Turning dreams into reality for over 15 years, offering unique travel experiences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="grid grid-cols-2 gap-6">
            <img 
              src={aboutHiking}
              alt="Hiking in Rwanda"
              className="w-full h-72 object-cover rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
            />
            <img 
              src={aboutGroup}
              alt="Tour Group"
              className="w-full h-72 object-cover rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 mt-8"
            />
            <img 
              src={aboutTeam}
              alt="Our Team"
              className="w-full h-72 object-cover rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 -mt-8"
            />
            <img 
              src={aboutSafari}
              alt="Safari Tours"
              className="w-full h-72 object-cover rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
            />
          </div>

          <Card className="p-8 hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Our Story</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Founded in 2009, our agency was born from a passion for connecting people to incredible destinations around the world. 
              We started as a small operator and today we are a reference in quality tourism.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With a dedicated team of travel experts, we work tirelessly to create memorable experiences 
              that exceed our clients' expectations.
            </p>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Users, number: "50,000+", label: "Satisfied Clients" },
            { icon: Globe, number: "150+", label: "Destinations" },
            { icon: Award, number: "15+", label: "Years of Experience" },
            { icon: Heart, number: "98%", label: "Satisfaction Rate" }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent mb-3">
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <div className="text-3xl font-bold text-primary mb-1">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default About;
