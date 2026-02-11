import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Users, Trophy, MessageSquare, Lightbulb, Target } from "lucide-react";
import Layout from "@/components/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative bg-primary py-24 md:py-36">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-4xl font-bold leading-tight text-secondary md:text-6xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Empowering Young Minds Through the Art of Debate
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-lg text-secondary/80"
          >
            A premier programme for children aged 6–16 to build critical thinking, confidence, and leadership skills.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Link
              to="/register"
              className="rounded-md bg-secondary px-8 py-3 text-base font-semibold text-primary transition hover:bg-secondary/90"
            >
              Register Now
            </Link>
            <Link
              to="/programs"
              className="rounded-md border border-secondary/40 px-8 py-3 text-base font-semibold text-secondary transition hover:bg-secondary/10"
            >
              View Programs
            </Link>
          </motion.div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-bold text-foreground md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            What We Offer
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            Our structured programme equips children with skills that last a lifetime.
          </p>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Lightbulb, title: "Critical Thinking", desc: "Learn to analyse arguments, identify flaws, and construct logical reasoning." },
              { icon: MessageSquare, title: "Communication", desc: "Develop confidence in public speaking, persuasion, and articulate expression." },
              { icon: Target, title: "Strategy", desc: "Master debate tactics, rebuttal techniques, and competitive strategy." },
              { icon: BookOpen, title: "Research Skills", desc: "Build the ability to investigate topics, find evidence, and support claims." },
              { icon: Users, title: "Teamwork", desc: "Collaborate effectively in team debates and learn to respect differing viewpoints." },
              { icon: Trophy, title: "Competition", desc: "Compete in internal tournaments and international debate competitions." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="rounded-lg border border-border bg-card p-6 text-center shadow-sm transition hover:shadow-md"
              >
                <item.icon className="mx-auto mb-4 h-10 w-10 text-secondary" />
                <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Age Groups */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-bold text-foreground md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            Tracks for Every Age
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            Tailored programmes to suit every stage of a child's development.
          </p>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { ages: "6–8", label: "Little Debaters", color: "bg-secondary/20" },
              { ages: "9–10", label: "Rising Voices", color: "bg-secondary/30" },
              { ages: "11–13", label: "Junior Champions", color: "bg-secondary/40" },
              { ages: "14–16", label: "Senior League", color: "bg-secondary/50" },
            ].map((track, i) => (
              <motion.div
                key={track.ages}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className={`rounded-lg ${track.color} p-8 text-center`}
              >
                <span className="text-3xl font-bold text-primary">{track.ages}</span>
                <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-primary/80">{track.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Debate */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            Why Debate Matters
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-muted-foreground leading-relaxed">
            Debate is more than words — it's a transformative educational tool. Research shows children who debate develop stronger academic performance, higher self-esteem, and better problem-solving abilities. They learn to listen, think on their feet, and engage with the world around them.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-secondary md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            Ready to Get Started?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-secondary/80">
            Enroll your child today and watch them grow into a confident, articulate leader.
          </p>
          <Link
            to="/register"
            className="mt-8 inline-block rounded-md bg-secondary px-8 py-3 text-base font-semibold text-primary transition hover:bg-secondary/90"
          >
            Register Now
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
