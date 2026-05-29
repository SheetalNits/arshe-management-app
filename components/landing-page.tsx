import {
  ArrowRight,
  Bell,
  Bot,
  BrainCircuit,
  CalendarDays,
  Check,
  ChevronRight,
  ClipboardList,
  Command,
  FileText,
  Folders,
  GitBranch,
  KanbanSquare,
  LayoutDashboard,
  Lightbulb,
  MessageSquareText,
  MousePointer2,
  Network,
  Palette,
  PenLine,
  Play,
  Puzzle,
  Settings2,
  ShieldCheck,
  Sparkles,
  Star,
  UsersRound,
  WandSparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
};

const navLinks = ["Features", "Showcase", "AI", "Pricing", "FAQ"];

const features: Feature[] = [
  {
    title: "AI Assistant",
    description: "Turn fuzzy ideas into tasks, summaries, diagrams, and action plans in seconds.",
    icon: Bot,
    accent: "from-cyan-400 to-blue-500",
  },
  {
    title: "Smart Dashboard",
    description: "See priorities, calendar pressure, progress, and insights in one executive view.",
    icon: LayoutDashboard,
    accent: "from-emerald-400 to-teal-500",
  },
  {
    title: "Calendar & Reminders",
    description: "Connect plans to time with AI-assisted reminders, milestones, and focus blocks.",
    icon: CalendarDays,
    accent: "from-amber-300 to-orange-500",
  },
  {
    title: "Kanban / Task Boards",
    description: "Plan work visually with statuses, comments, owners, dependencies, and due dates.",
    icon: KanbanSquare,
    accent: "from-violet-400 to-fuchsia-500",
  },
  {
    title: "Notion-style Notes",
    description: "Capture briefs, docs, wikis, meeting notes, and research with flexible blocks.",
    icon: FileText,
    accent: "from-sky-400 to-indigo-500",
  },
  {
    title: "Miro-style Whiteboard",
    description: "Map systems, brainstorm flows, and co-create diagrams on an infinite canvas.",
    icon: Palette,
    accent: "from-rose-400 to-pink-500",
  },
  {
    title: "AI Template Builder",
    description: "Generate repeatable workflows, trackers, and mini apps from natural language.",
    icon: WandSparkles,
    accent: "from-lime-300 to-emerald-500",
  },
  {
    title: "Live Collaboration",
    description: "Work together with presence, shared cursors, comments, and real-time updates.",
    icon: UsersRound,
    accent: "from-blue-400 to-cyan-500",
  },
  {
    title: "Settings & Categories",
    description: "Shape the workspace around your team with custom categories and preferences.",
    icon: Settings2,
    accent: "from-slate-300 to-zinc-500",
  },
];

const aiCapabilities = [
  "Ask AI to create tasks",
  "Add calendar reminders",
  "Refine note content",
  "Generate diagrams",
  "Build mini apps/templates",
  "Get productivity insights",
];

const useCases = [
  ["Founders", "Run product strategy, investor updates, hiring loops, and roadmap execution."],
  ["Students", "Organize classes, notes, flashcards, assignments, and study calendars."],
  ["Teams", "Keep projects, docs, meetings, and task ownership visible for everyone."],
  ["Creators", "Plan content pipelines, research libraries, scripts, launches, and campaigns."],
  ["Project managers", "Track dependencies, timelines, blockers, rituals, and reporting."],
  ["Personal productivity users", "Build a calm command center for goals, habits, notes, and life admin."],
];

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "For individuals building a better personal system.",
    features: ["Unlimited notes", "Basic Kanban boards", "3 AI requests/day", "Personal calendar"],
    cta: "Start free",
  },
  {
    name: "Pro",
    price: "$12",
    description: "For power users who want AI across every workflow.",
    features: ["Unlimited AI assistant", "Whiteboards & diagrams", "AI template builder", "Productivity insights"],
    cta: "Get Pro",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$29",
    description: "For collaborative teams building a shared operating system.",
    features: ["Live collaboration", "Shared workspaces", "Admin settings", "Priority support"],
    cta: "Start team trial",
  },
];

const testimonials = [
  {
    quote:
      "The workspace finally feels like one system. We moved planning, notes, boards, and AI drafting into a single daily habit.",
    name: "Maya Chen",
    role: "Founder, LumaOps",
  },
  {
    quote:
      "It gives our team the speed of a whiteboard session with the structure of a project management tool.",
    name: "Aarav Mehta",
    role: "Product Lead, Northstar Labs",
  },
  {
    quote:
      "The AI template builder is the unlock. I describe a workflow and get a usable operating board in minutes.",
    name: "Elena Brooks",
    role: "Operations Consultant",
  },
];

const faqs = [
  ["What can the AI Assistant do?", "It can draft tasks, summarize notes, refine content, suggest next steps, create reminders, and generate workflow templates."],
  ["Does collaboration happen in real time?", "Yes. Shared boards, comments, active presence, and Liveblocks-powered updates keep teams aligned while they work."],
  ["Can I use it for long-form notes?", "Yes. The notes experience is designed for docs, wikis, meeting notes, research libraries, and personal knowledge systems."],
  ["Is there a whiteboard?", "Yes. The whiteboard supports visual planning, diagrams, brainstorming, flows, and collaborative mapping."],
  ["What is the AI Template Builder?", "It converts a prompt into reusable boards, trackers, docs, and mini app-style productivity templates."],
  ["How is data privacy handled?", "The product is designed for secure workspaces, role-aware collaboration, and privacy-first controls for teams and individuals."],
];

function SectionHeader({
  eyebrow,
  title,
  description,
  inverted = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  inverted?: boolean;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className={cn("mb-3 text-sm font-semibold uppercase tracking-[0.18em]", inverted ? "text-cyan-300" : "text-cyan-700")}>
        {eyebrow}
      </p>
      <h2 className={cn("text-3xl font-semibold sm:text-4xl", inverted ? "text-white" : "text-zinc-950")}>{title}</h2>
      <p className={cn("mt-4 text-base leading-7 sm:text-lg", inverted ? "text-zinc-300" : "text-zinc-600")}>{description}</p>
    </div>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="ArShe Workspace home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950 text-white shadow-lg shadow-zinc-950/15">
            <Command className="h-5 w-5" />
          </span>
          <span className="text-base font-semibold text-zinc-950">ArShe Workspace</span>
        </a>
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-zinc-600 transition hover:text-zinc-950"
            >
              {link}
            </a>
          ))}
        </div>
        <Button asChild className="h-10 rounded-full bg-zinc-950 px-5 text-white hover:bg-zinc-800">
          <a href="#pricing">Get Started</a>
        </Button>
      </nav>
    </header>
  );
}

function DashboardPreview() {
  return (
    <div className="relative mx-auto mt-12 max-w-6xl">
      <div className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.20),transparent_32%),radial-gradient(circle_at_85%_20%,rgba(244,114,182,0.16),transparent_30%),radial-gradient(circle_at_50%_90%,rgba(132,204,22,0.12),transparent_28%)] blur-2xl" />
      <div className="relative overflow-hidden rounded-[1.5rem] border border-white/80 bg-white/75 p-3 shadow-2xl shadow-zinc-900/15 backdrop-blur-xl">
        <div className="rounded-[1.1rem] border border-zinc-200 bg-zinc-950 p-3 text-white">
          <div className="mb-3 flex items-center justify-between rounded-xl bg-white/7 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-300" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <div className="hidden items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs text-zinc-300 sm:flex">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              AI planning session active
            </div>
          </div>
          <div className="grid gap-3 lg:grid-cols-[0.9fr_1.4fr_0.9fr]">
            <div className="space-y-3">
              <MockPanel title="Workspace" icon={Folders}>
                {["Launch plan", "Research notes", "Design board", "Team rituals"].map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-lg bg-white/7 px-3 py-2">
                    <span
                      className={cn(
                        "h-2.5 w-2.5 rounded-full",
                        ["bg-cyan-300", "bg-emerald-300", "bg-pink-300", "bg-amber-300"][index]
                      )}
                    />
                    <span className="text-sm text-zinc-200">{item}</span>
                  </div>
                ))}
              </MockPanel>
              <MockPanel title="AI Insight" icon={BrainCircuit}>
                <p className="text-sm leading-6 text-zinc-300">
                  Your launch tasks are drifting 2 days. Move stakeholder review before creative QA.
                </p>
              </MockPanel>
            </div>
            <MockPanel title="Smart Dashboard" icon={LayoutDashboard} className="min-h-[380px]">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["Focus score", "92%", "bg-cyan-400"],
                  ["Tasks done", "38", "bg-emerald-400"],
                  ["Due today", "7", "bg-amber-300"],
                ].map(([label, value, color]) => (
                  <div key={label} className="rounded-xl bg-white/8 p-4">
                    <div className={cn("mb-4 h-1.5 w-12 rounded-full", color)} />
                    <p className="text-xs text-zinc-400">{label}</p>
                    <p className="mt-1 text-2xl font-semibold">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 grid gap-3 md:grid-cols-[1fr_0.8fr]">
                <div className="rounded-xl bg-white p-4 text-zinc-950">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="font-semibold">Launch Kanban</p>
                    <KanbanSquare className="h-4 w-4 text-violet-500" />
                  </div>
                  {["Brief approved", "AI landing copy", "Product demo", "Final QA"].map((task, index) => (
                    <div key={task} className="mb-2 rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-sm">
                      <div className="flex items-center justify-between">
                        <span>{task}</span>
                        <span className={cn("h-2 w-2 rounded-full", index < 2 ? "bg-emerald-500" : "bg-amber-400")} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl bg-gradient-to-br from-cyan-50 via-white to-lime-50 p-4 text-zinc-950">
                  <p className="mb-3 font-semibold">Whiteboard</p>
                  <div className="relative h-44 rounded-xl border border-zinc-200 bg-white">
                    <div className="absolute left-5 top-5 rounded-lg bg-cyan-100 px-3 py-2 text-xs font-medium text-cyan-800">
                      Idea
                    </div>
                    <div className="absolute right-5 top-16 rounded-lg bg-pink-100 px-3 py-2 text-xs font-medium text-pink-800">
                      Flow
                    </div>
                    <div className="absolute bottom-6 left-16 rounded-lg bg-lime-100 px-3 py-2 text-xs font-medium text-lime-800">
                      Ship
                    </div>
                    <GitBranch className="absolute left-[46%] top-[42%] h-8 w-8 text-zinc-400" />
                  </div>
                </div>
              </div>
            </MockPanel>
            <div className="space-y-3">
              <MockPanel title="Calendar" icon={CalendarDays}>
                {["09:30 Sprint plan", "12:00 Investor notes", "16:30 Demo review"].map((item) => (
                  <div key={item} className="rounded-lg border border-white/10 bg-white/7 px-3 py-2 text-sm text-zinc-300">
                    {item}
                  </div>
                ))}
              </MockPanel>
              <MockPanel title="Live team" icon={UsersRound}>
                <div className="flex -space-x-2">
                  {["MC", "AM", "EB", "JS"].map((name, index) => (
                    <span
                      key={name}
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full border-2 border-zinc-950 text-xs font-semibold text-zinc-950",
                        ["bg-cyan-200", "bg-lime-200", "bg-pink-200", "bg-amber-200"][index]
                      )}
                    >
                      {name}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm text-zinc-300">4 teammates editing boards, notes, and comments now.</p>
              </MockPanel>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MockPanel({
  title,
  icon: Icon,
  className,
  children,
}: {
  title: string;
  icon: LucideIcon;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("rounded-xl border border-white/10 bg-white/6 p-4", className)}>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-zinc-100">{title}</p>
        <Icon className="h-4 w-4 text-cyan-300" />
      </div>
      {children}
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(120deg,#f8fafc_0%,#eefdfd_28%,#fff7ed_58%,#fdf2f8_100%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.28),transparent_55%)]" />
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/80 bg-white/75 px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm backdrop-blur">
            <Sparkles className="h-4 w-4 text-cyan-600" />
            AI Assistant
            <span className="h-1 w-1 rounded-full bg-zinc-300" />
            Real-time Collaboration
            <span className="h-1 w-1 rounded-full bg-zinc-300" />
            Smart Workspace
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-zinc-950 sm:text-6xl lg:text-7xl">
            Your AI-Powered Workspace for Notes, Tasks, Whiteboards, and Team Collaboration
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-600 sm:text-xl">
            Bring Notion-style docs, Miro-style visual thinking, Kanban planning, calendars, AI workflows, and live teamwork into one calm productivity command center.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 rounded-full bg-zinc-950 px-7 text-white shadow-xl shadow-zinc-900/15 hover:bg-zinc-800">
              <a href="#pricing">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-zinc-300 bg-white/75 px-7 text-zinc-900 shadow-sm backdrop-blur hover:bg-white">
              <a href="#showcase">
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </a>
            </Button>
          </div>
        </div>
        <DashboardPreview />
      </div>
    </section>
  );
}

function FeatureSection() {
  return (
    <section id="features" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Feature highlights"
          title="Every productivity surface, connected by AI"
          description="A premium workspace for strategic thinking, daily execution, and collaborative momentum."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="group overflow-hidden rounded-2xl border-zinc-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-900/10"
            >
              <CardContent className="p-6">
                <div className={cn("mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg", feature.accent)}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-950">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    ["Organize your workspace", "Create hubs for notes, boards, calendars, templates, and team projects."],
    ["Let AI help you plan and create", "Generate tasks, refine docs, build diagrams, and convert ideas into workflows."],
    ["Collaborate and track progress", "Move work forward with shared boards, presence, comments, and live updates."],
  ];

  return (
    <section className="bg-zinc-950 px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="How it works"
          title="From idea to execution in three moves"
          description="A clean operating rhythm for individuals and teams who want less context switching."
          inverted
        />
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map(([title, description], index) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/6 p-6">
              <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-full bg-white text-zinc-950">
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-7 text-zinc-300">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductShowcase() {
  const showcases = [
    ["Dashboard overview", LayoutDashboard, "Unified priorities, momentum, deadlines, and AI insights."],
    ["Notes editor", PenLine, "Structured docs, meeting notes, briefs, research, and knowledge bases."],
    ["Kanban board", ClipboardList, "Drag work across stages with owners, dates, comments, and context."],
    ["Whiteboard", Network, "Map ideas, systems, flows, and diagrams with your team."],
    ["AI Assistant", MessageSquareText, "Ask, generate, refine, summarize, and plan from anywhere."],
  ] satisfies [string, LucideIcon, string][];

  return (
    <section id="showcase" className="bg-zinc-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Product showcase"
          title="A full workspace without the clutter"
          description="Purpose-built views for the work people actually do every day."
        />
        <div className="grid gap-5 lg:grid-cols-5">
          {showcases.map(([title, Icon, description], index) => (
            <div
              key={title}
              className={cn(
                "rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-900/10",
                index === 0 && "lg:col-span-2 lg:row-span-2",
                index === 4 && "lg:col-span-2"
              )}
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-semibold text-zinc-950">{title}</h3>
                <Icon className="h-5 w-5 text-cyan-600" />
              </div>
              <div className={cn("mb-5 rounded-xl border border-zinc-200 bg-gradient-to-br from-white to-cyan-50 p-4", index === 0 ? "h-56" : "h-32")}>
                <ShowcaseGraphic index={index} />
              </div>
              <p className="text-sm leading-6 text-zinc-600">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShowcaseGraphic({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="grid h-full gap-3">
        <div className="grid grid-cols-3 gap-2">
          <span className="rounded-lg bg-cyan-200" />
          <span className="rounded-lg bg-lime-200" />
          <span className="rounded-lg bg-pink-200" />
        </div>
        <div className="grid grid-cols-[1fr_0.65fr] gap-2">
          <span className="rounded-lg bg-white shadow-sm" />
          <span className="rounded-lg bg-zinc-900" />
        </div>
      </div>
    );
  }

  const rows = [
    ["w-10/12", "w-7/12", "w-9/12"],
    ["w-full", "w-8/12", "w-5/12"],
    ["w-8/12", "w-full", "w-6/12"],
    ["w-7/12", "w-10/12", "w-5/12"],
  ][index - 1] ?? ["w-full", "w-8/12", "w-6/12"];

  return (
    <div className="flex h-full flex-col justify-center gap-3">
      {rows.map((width, rowIndex) => (
        <span key={width + rowIndex} className={cn("h-4 rounded-full bg-zinc-200", width)} />
      ))}
    </div>
  );
}

function AIWorkflowSection() {
  return (
    <section id="ai" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">AI workflow</p>
          <h2 className="text-3xl font-semibold text-zinc-950 sm:text-4xl">A useful AI teammate inside every workflow</h2>
          <p className="mt-5 text-lg leading-8 text-zinc-600">
            Instead of switching to a separate chatbot, ask AI to shape the work where it already lives: your notes, tasks, boards, calendars, and canvases.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {aiCapabilities.map((capability) => (
              <div key={capability} className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3">
                <Check className="h-5 w-5 text-emerald-600" />
                <span className="text-sm font-medium text-zinc-800">{capability}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-zinc-200 bg-zinc-950 p-4 shadow-2xl shadow-zinc-900/15">
          <div className="rounded-2xl bg-white p-5">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold text-zinc-950">ArShe AI</p>
                <p className="text-sm text-zinc-500">Template builder prompt</p>
              </div>
            </div>
            <div className="rounded-2xl bg-zinc-100 p-4 text-sm leading-6 text-zinc-700">
              Build a launch workspace with a calendar, Kanban board, task dependencies, decision log, and stakeholder update template.
            </div>
            <div className="mt-4 space-y-3">
              {[
                [Puzzle, "Generated 5 connected templates"],
                [Bell, "Added milestone reminders"],
                [GitBranch, "Created launch flow diagram"],
              ].map(([Icon, text]) => (
                <div key={text as string} className="flex items-center justify-between rounded-xl border border-zinc-200 p-3">
                  <span className="flex items-center gap-3 text-sm font-medium text-zinc-800">
                    <Icon className="h-4 w-4 text-cyan-600" />
                    {text as string}
                  </span>
                  <ChevronRight className="h-4 w-4 text-zinc-400" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CollaborationSection() {
  return (
    <section className="bg-zinc-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-xl shadow-zinc-900/8">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-semibold text-zinc-950">Team workspace</p>
            <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Live
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {["Backlog", "In progress", "Review"].map((column, index) => (
              <div key={column} className="rounded-2xl bg-zinc-100 p-3">
                <p className="mb-3 text-sm font-semibold text-zinc-700">{column}</p>
                {["Roadmap sync", "AI note pass", "Demo checklist"].slice(0, index + 1).map((task) => (
                  <div key={task} className="mb-2 rounded-xl bg-white p-3 text-xs font-medium text-zinc-700 shadow-sm">
                    {task}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-2xl border border-cyan-100 bg-cyan-50 p-4">
            <div className="flex items-center gap-3">
              <MousePointer2 className="h-5 w-5 text-cyan-700" />
              <p className="text-sm font-medium text-cyan-950">Maya is editing the product demo task.</p>
            </div>
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Collaboration</p>
          <h2 className="text-3xl font-semibold text-zinc-950 sm:text-4xl">Built for shared momentum</h2>
          <p className="mt-5 text-lg leading-8 text-zinc-600">
            Real-time collaboration makes the workspace feel alive: shared Kanban boards, active user presence, task comments, Liveblocks-powered updates, and one team experience for every project.
          </p>
          <div className="mt-8 grid gap-3">
            {["Shared Kanban boards", "Active user presence", "Task comments", "Liveblocks-powered collaboration", "Team workspace experience"].map((item) => (
              <div key={item} className="flex items-center gap-3 text-zinc-800">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function UseCasesSection() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Use cases"
          title="Flexible enough for every kind of focused work"
          description="From solo planning to team delivery, ArShe adapts to the system you need."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map(([title, description]) => (
            <div key={title} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-zinc-900/10">
              <Lightbulb className="mb-5 h-6 w-6 text-amber-500" />
              <h3 className="font-semibold text-zinc-950">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="bg-zinc-950 px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Pricing"
          title="Start simple, scale into your team"
          description="Clear plans for personal productivity, AI-powered workflows, and collaborative execution."
          inverted
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "rounded-3xl border p-6",
                plan.highlighted
                  ? "border-cyan-300 bg-white text-zinc-950 shadow-2xl shadow-cyan-900/25"
                  : "border-white/10 bg-white/6 text-white"
              )}
            >
              <p className="text-lg font-semibold">{plan.name}</p>
              <div className="mt-5 flex items-end gap-1">
                <span className="text-5xl font-semibold">{plan.price}</span>
                <span className={cn("pb-2 text-sm", plan.highlighted ? "text-zinc-500" : "text-zinc-400")}>/month</span>
              </div>
              <p className={cn("mt-4 min-h-14 leading-7", plan.highlighted ? "text-zinc-600" : "text-zinc-300")}>{plan.description}</p>
              <Button
                className={cn(
                  "mt-6 h-11 w-full rounded-full",
                  plan.highlighted ? "bg-zinc-950 text-white hover:bg-zinc-800" : "bg-white text-zinc-950 hover:bg-zinc-200"
                )}
              >
                {plan.cta}
              </Button>
              <div className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-emerald-500" />
                    <span className={cn("text-sm", plan.highlighted ? "text-zinc-700" : "text-zinc-300")}>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Testimonials"
          title="Designed for people who build ambitious systems"
          description="Placeholder stories from teams using one workspace to think, plan, and ship."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
              <div className="mb-5 flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="leading-7 text-zinc-700">"{testimonial.quote}"</p>
              <div className="mt-6">
                <p className="font-semibold text-zinc-950">{testimonial.name}</p>
                <p className="text-sm text-zinc-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section id="faq" className="bg-zinc-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          eyebrow="FAQ"
          title="Questions before you build your workspace"
          description="The essentials about AI, collaboration, notes, whiteboards, templates, and privacy."
        />
        <div className="space-y-3">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-zinc-950">
                {question}
                <ChevronRight className="h-5 w-5 shrink-0 text-zinc-400 transition group-open:rotate-90" />
              </summary>
              <p className="mt-4 leading-7 text-zinc-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-zinc-950 p-8 text-center text-white shadow-2xl shadow-zinc-900/20 sm:p-12">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-zinc-950">
          <Sparkles className="h-7 w-7" />
        </div>
        <h2 className="mx-auto max-w-3xl text-3xl font-semibold sm:text-5xl">
          Build your entire productivity system in one AI workspace
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
          Notes, boards, whiteboards, calendars, templates, and real-time collaboration finally live together.
        </p>
        <Button asChild size="lg" className="mt-8 h-12 rounded-full bg-white px-7 text-zinc-950 hover:bg-zinc-200">
          <a href="#pricing">
            Start for Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>
    </section>
  );
}

function Footer() {
  const groups = [
    ["Product", "Features", "AI Assistant", "Whiteboard", "Templates"],
    ["Resources", "Blog", "Guides", "Demo", "Support"],
    ["Legal", "Privacy", "Terms", "Security", "Cookies"],
  ];

  return (
    <footer className="border-t border-zinc-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950 text-white">
              <Command className="h-5 w-5" />
            </span>
            <span className="font-semibold text-zinc-950">ArShe Workspace</span>
          </div>
          <p className="mt-4 max-w-sm leading-7 text-zinc-600">
            A premium AI productivity workspace for modern individuals and collaborative teams.
          </p>
          <div className="mt-6 flex gap-3 text-sm font-medium text-zinc-600">
            <a href="#" className="hover:text-zinc-950">LinkedIn</a>
            <a href="#" className="hover:text-zinc-950">X</a>
            <a href="#" className="hover:text-zinc-950">YouTube</a>
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {groups.map(([group, ...links]) => (
            <div key={group}>
              <p className="font-semibold text-zinc-950">{group}</p>
              <div className="mt-4 grid gap-3">
                {links.map((link) => (
                  <a key={link} href="#" className="text-sm text-zinc-600 hover:text-zinc-950">
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

export function LandingPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <Navbar />
      <HeroSection />
      <FeatureSection />
      <HowItWorksSection />
      <ProductShowcase />
      <AIWorkflowSection />
      <CollaborationSection />
      <UseCasesSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
    </main>
  );
}
