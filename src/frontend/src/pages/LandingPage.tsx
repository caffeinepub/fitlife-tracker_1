import { Button } from "@/components/ui/button";
import {
  Activity,
  ArrowRight,
  CheckCircle,
  Moon,
  Sun,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

interface Props {
  onGetStarted: () => void;
  dark: boolean;
  toggleDark: () => void;
}

const features = [
  {
    icon: CheckCircle,
    title: "Habit Tracking",
    desc: "Build and maintain healthy daily habits with streak tracking and progress insights.",
  },
  {
    icon: Zap,
    title: "Fitness Workouts",
    desc: "Follow structured workout plans for core, cardio, and yoga — all in one place.",
  },
  {
    icon: TrendingUp,
    title: "Progress Analytics",
    desc: "Visualize your weekly progress and stay motivated with consistency scores.",
  },
  {
    icon: Users,
    title: "For Students & Pros",
    desc: "Designed for busy schedules — track everything in minutes, not hours.",
  },
];

export function LandingPage({ onGetStarted, dark, toggleDark }: Props) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Nav */}
      <nav className="sticky top-0 z-40 bg-navy dark:bg-navy-deep border-b border-navy-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-green-fit/20 flex items-center justify-center">
              <Activity size={18} className="text-green-fit" />
            </div>
            <span className="font-bold text-white text-base font-display tracking-tight">
              FitLife Tracker
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a
              href="#features"
              className="text-white/70 hover:text-white text-sm transition-colors"
            >
              Features
            </a>
            <a
              href="#how"
              className="text-white/70 hover:text-white text-sm transition-colors"
            >
              How It Works
            </a>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleDark}
              className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              type="button"
              data-ocid="landing.login.link"
              onClick={onGetStarted}
              className="text-white/80 hover:text-white text-sm font-medium transition-colors hidden sm:block"
            >
              Log In
            </button>
            <Button
              data-ocid="landing.get_started.button"
              onClick={onGetStarted}
              className="bg-green-fit hover:bg-green-dark text-white font-semibold rounded-full px-5 h-9 text-sm"
            >
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-navy dark:bg-navy-deep relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-deep via-navy to-navy-light opacity-80" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="inline-block text-green-fit text-xs font-bold uppercase tracking-widest">
                🏃 Your Fitness Companion
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Track Habits.
                <br />
                <span className="text-green-fit">Build Fitness.</span>
                <br />
                Live Better.
              </h1>
              <p className="text-white/70 text-lg leading-relaxed max-w-md">
                FitLife Tracker helps students and young professionals build
                lasting healthy habits and stay consistent with their fitness
                goals — all in one beautiful app.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  data-ocid="hero.get_started.primary_button"
                  onClick={onGetStarted}
                  size="lg"
                  className="bg-green-fit hover:bg-green-dark text-white font-semibold rounded-full px-8"
                >
                  Get Started Free <ArrowRight size={16} className="ml-2" />
                </Button>
                <Button
                  data-ocid="hero.login.secondary_button"
                  onClick={onGetStarted}
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 rounded-full px-8"
                >
                  Log In
                </Button>
              </div>
              <div className="flex items-center gap-6 pt-2">
                {[
                  { label: "Active Users", value: "10K+" },
                  { label: "Habits Tracked", value: "500K+" },
                  { label: "Workouts Done", value: "2M+" },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center">
                    <div className="font-bold text-white text-xl font-display">
                      {value}
                    </div>
                    <div className="text-white/50 text-xs mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-green-fit/10 rounded-3xl blur-2xl" />
                <img
                  src="/assets/generated/hero-runner.dim_800x600.jpg"
                  alt="Runner at sunset"
                  className="relative rounded-2xl w-full object-cover shadow-navy"
                  style={{ maxHeight: 420 }}
                />
                {/* Floating stats card */}
                <div className="absolute -bottom-4 -left-4 bg-white dark:bg-card rounded-2xl p-4 shadow-card border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-fit/15 flex items-center justify-center">
                      <TrendingUp size={18} className="text-green-fit" />
                    </div>
                    <div>
                      <div className="font-bold text-foreground text-sm">
                        7-day streak 🔥
                      </div>
                      <div className="text-muted-foreground text-xs">
                        Keep going!
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 lg:py-24 bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Everything you need to{" "}
              <span className="text-green-fit">stay on track</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              One place for habits, workouts, and progress — designed for your
              busy lifestyle.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-card rounded-2xl p-6 border border-border shadow-card hover:shadow-card-hover transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-green-fit/10 flex items-center justify-center mb-4">
                  <Icon size={22} className="text-green-fit" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground mb-12">
            Get started in seconds — no setup required.
          </p>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Create Account",
                desc: "Sign up in under a minute. No email verification needed.",
              },
              {
                step: "02",
                title: "Set Your Habits",
                desc: "Pick from 5 default habits or add your own custom ones.",
              },
              {
                step: "03",
                title: "Track Daily",
                desc: "Check off habits and exercises each day to build your streak.",
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="space-y-3">
                <div className="w-12 h-12 rounded-full bg-green-fit/15 border-2 border-green-fit text-green-fit font-bold font-display text-lg flex items-center justify-center mx-auto">
                  {step}
                </div>
                <h3 className="font-semibold text-foreground">{title}</h3>
                <p className="text-muted-foreground text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Button
              data-ocid="landing.cta.primary_button"
              onClick={onGetStarted}
              size="lg"
              className="bg-green-fit hover:bg-green-dark text-white font-semibold rounded-full px-10"
            >
              Start Tracking Today <ArrowRight size={16} className="ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Activity size={16} className="text-green-fit" />
            <span className="font-semibold text-foreground text-sm font-display">
              FitLife Tracker
            </span>
          </div>
          <p className="text-muted-foreground text-xs">
            &copy; {new Date().getFullYear()}. Built with{" "}
            <span className="text-green-fit">&hearts;</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-fit hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
