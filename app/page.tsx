import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Languages,
  Library,
  PenLine,
  Quote,
  Sparkles,
  Target,
  UserRound,
} from "lucide-react";

const classes = [
  {
    number: "08",
    title: "Class 8",
    description: "Build strong English fundamentals.",
  },
  {
    number: "09",
    title: "Class 9",
    description: "Strengthen your language and communication skills.",
  },
  {
    number: "10",
    title: "Class 10",
    description: "Prepare confidently for your examinations.",
  },
];

const features = [
  {
    icon: BookOpen,
    title: "Lessons",
    description:
      "Understand prose, poetry and chapters through simple explanations.",
  },
  {
    icon: Languages,
    title: "Grammar",
    description:
      "Learn grammar step by step with examples and easy explanations.",
  },
  {
    icon: Library,
    title: "Vocabulary",
    description:
      "Build your vocabulary and learn how to use new words confidently.",
  },
  {
    icon: PenLine,
    title: "Writing Skills",
    description:
      "Improve letters, essays, paragraphs and other writing skills.",
  },
  {
    icon: Brain,
    title: "Practice",
    description:
      "Test your understanding with questions and interactive practice.",
  },
  {
    icon: Target,
    title: "Exam Preparation",
    description:
      "Prepare smartly with important questions and revision materials.",
  },
];

const journey = [
  {
    letter: "L",
    word: "Learn",
    description: "Build your foundation.",
  },
  {
    letter: "E",
    word: "English",
    description: "Understand the language.",
  },
  {
    letter: "X",
    word: "eXpress",
    description: "Express your thoughts.",
  },
  {
    letter: "O",
    word: "Observe",
    description: "Learn from the world around you.",
  },
  {
    letter: "R",
    word: "Read",
    description: "Develop reading confidence.",
  },
  {
    letter: "A",
    word: "Achieve",
    description: "Reach your goals.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-sm font-bold text-white">
              AL
            </div>

            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-slate-950">
                ANAND
              </p>
              <p className="-mt-1 text-lg font-black text-indigo-600">
                LEXORA
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#home" className="text-sm font-medium hover:text-indigo-600">
              Home
            </a>

            <a
              href="#classes"
              className="text-sm font-medium hover:text-indigo-600"
            >
              Classes
            </a>

            <a
              href="#learning"
              className="text-sm font-medium hover:text-indigo-600"
            >
              Learning
            </a>

            <a
              href="#journey"
              className="text-sm font-medium hover:text-indigo-600"
            >
              LEXORA
            </a>

            <a
              href="#teacher"
              className="text-sm font-medium hover:text-indigo-600"
            >
              About
            </a>
          </nav>

          <a
            href="#classes"
            className="hidden items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-600 sm:flex"
          >
            Start Learning
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="#classes"
            className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white sm:hidden"
          >
            Start
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" />
        <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />

        <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-24">

          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">
              <Sparkles className="h-4 w-4" />
              English Learning for Classes 8–10
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Where English
              <span className="block text-indigo-600">
                Becomes Easy.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              A simple and supportive learning space for students to learn
              English, improve their skills, practise regularly and express
              themselves with confidence.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#classes"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-bold text-white hover:bg-indigo-600"
              >
                Choose Your Class
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#journey"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 hover:bg-indigo-50"
              >
                Explore LEXORA
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-600" />
                Simple explanations
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-600" />
                Practice focused
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-600" />
                Student friendly
              </span>
            </div>
          </div>

          {/* HERO CARD */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-2xl">
              <div className="rounded-[1.5rem] bg-slate-950 p-7 sm:p-9">

                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
                      Your English Journey
                    </p>

                    <h2 className="mt-2 text-3xl font-black text-white">
                      LEXORA
                    </h2>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                    <GraduationCap className="h-5 w-5 text-indigo-300" />
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  {journey.map((item, index) => (
                    <div
                      key={item.letter}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-3"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/20 text-sm font-black text-indigo-300">
                        {item.letter}
                      </div>

                      <div className="flex-1">
                        <p className="font-bold text-white">
                          {item.word}
                        </p>

                        <p className="text-xs text-slate-400">
                          {item.description}
                        </p>
                      </div>

                      <span className="text-xs font-semibold text-slate-500">
                        0{index + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <BookOpen className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    Learning made
                  </p>

                  <p className="text-sm font-bold">
                    Simple & Clear
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLASSES */}
      <section id="classes" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">

          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
              Start here
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Choose your class
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Select your class and discover lessons, grammar, vocabulary,
              writing practice and exam preparation designed for you.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {classes.map((item, index) => (
              <a
                href="#learning"
                key={item.title}
                className="group rounded-3xl border border-slate-200 bg-slate-50 p-6 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <span className="text-5xl font-black text-slate-200">
                    {item.number}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm group-hover:bg-indigo-600 group-hover:text-white">
                    <ChevronRight className="h-5 w-5" />
                  </div>
                </div>

                <h3 className="mt-7 text-2xl font-black">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-bold text-indigo-600">
                  Start learning
                  <ArrowRight className="h-4 w-4" />
                </div>

                {index === 2 && (
                  <div className="mt-4 inline-block rounded-full bg-indigo-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Exam Focus
                  </div>
                )}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING */}
      <section id="learning" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
              Learn your way
            </p>

            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Everything you need to improve your English
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              From classroom lessons to practice tests, every part of LEXORA
              is designed to make English easier to understand and use.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-3xl border border-slate-200 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {feature.description}
                  </p>

                  <div className="mt-5 flex items-center gap-1 text-sm font-bold text-indigo-600">
                    Explore
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEXORA */}
      <section id="journey" className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">

          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-300">
                The meaning behind LEXORA
              </p>

              <h2 className="mt-4 text-4xl font-black sm:text-5xl">
                Learn.
                <br />
                Express.
                <br />
                Achieve.
              </h2>

              <p className="mt-6 max-w-md leading-7 text-slate-400">
                LEXORA represents a student's journey from learning English
                to expressing it with confidence and achieving success.
              </p>

              <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                <Sparkles className="h-5 w-5 text-indigo-300" />

                <span className="text-sm font-semibold">
                  Where English Becomes Easy
                </span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {journey.map((item) => (
                <div
                  key={item.letter}
                  className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 hover:bg-white/[0.08]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 text-lg font-black text-indigo-300">
                    {item.letter}
                  </div>

                  <h3 className="mt-5 text-xl font-bold">
                    {item.word}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* TEACHER */}
      <section id="teacher" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">

          <div className="grid gap-10 rounded-[2rem] border border-slate-200 bg-slate-50 p-7 sm:p-10 lg:grid-cols-[0.75fr_1.25fr] lg:p-14">

            <div className="flex items-center justify-center">
              <div className="flex h-48 w-48 items-center justify-center rounded-full bg-slate-950">
                <UserRound className="h-20 w-20 text-indigo-300" />
              </div>
            </div>

            <div className="flex flex-col justify-center">

              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
                <GraduationCap className="h-4 w-4" />
                Meet your teacher
              </div>

              <h2 className="mt-4 text-3xl font-black sm:text-4xl">
                Anand Sir
              </h2>

              <p className="mt-2 font-semibold text-slate-500">
                English Teacher • Classes 8–10
              </p>

              <div className="relative mt-7 max-w-2xl">
                <Quote className="absolute -left-2 -top-3 h-7 w-7 text-indigo-200" />

                <p className="pl-8 text-lg leading-8 text-slate-600">
                  Every student can learn English when it is explained simply,
                  practised regularly and used with confidence.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href="#classes"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-600"
                >
                  Start Learning
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white">
            <GraduationCap className="h-6 w-6" />
          </div>

          <h2 className="mt-6 text-3xl font-black sm:text-4xl">
            Ready to make English easier?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-600">
            Choose your class and start your learning journey with ANAND
            LEXORA.
          </p>

          <a
            href="#classes"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-7 py-3.5 text-sm font-bold text-white hover:bg-indigo-600"
          >
            Start Learning
            <ArrowRight className="h-4 w-4" />
          </a>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">

          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">

            <div>
              <p className="font-black tracking-[0.14em]">
                ANAND LEXORA
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Where English Becomes Easy
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Learn • English • eXpress • Observe • Read • Achieve
              </p>

              <p className="mt-2 text-xs text-slate-400">
                © {new Date().getFullYear()} Anand Lexora. All rights reserved.
              </p>
            </div>

          </div>
        </div>
      </footer>
    </main>
  );
}