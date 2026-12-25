import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  Check,
  CircleHelp,
  CloudSun,
  GitBranch,
  LayoutGrid,
  ListChecks,
  Moon,
  Newspaper,
  Plane,
  Sun,
  Timer,
  TrendingUp,
  X,
  type LucideIcon,
} from "lucide-react";

type Category =
  "All" | "Planning" | "Tracking" | "Info" | "Travel" | "Interactive";
type WidgetTheme = "light" | "dark";
const categories: Category[] = [
  "All",
  "Planning",
  "Tracking",
  "Info",
  "Travel",
  "Interactive",
];

/* Widget cards use the in-chat Muse app look: theme surface tokens,
   blue accent only, 32px radius, no border. Page chrome uses the
   zinc and mono preset. All data below is placeholder mock data. */

function WidgetCard({
  name,
  category,
  icon: Icon,
  title,
  theme,
  children,
}: {
  name: string;
  category: Exclude<Category, "All">;
  icon: LucideIcon;
  title: string;
  theme: WidgetTheme;
  children: ReactNode;
}) {
  const dark = theme === "dark";
  return (
    <article className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3 px-1">
        <code className="text-xs text-muted-foreground">{name}</code>
        <span className="text-xs text-muted-foreground">{category}</span>
      </div>
      <div
        data-widget-theme={theme}
        className={
          "flex flex-1 flex-col gap-4 rounded-[32px] border-0 p-6 shadow-sm " +
          (dark ? "bg-zinc-900 text-zinc-50" : "bg-white text-zinc-900")
        }
        style={{ fontFamily: "system-ui, sans-serif" }}
      >
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-600/10 text-blue-600">
            <Icon className="size-5" />
          </span>
          <h3 className="text-base font-semibold tracking-tight">{title}</h3>
        </div>
        {children}
      </div>
    </article>
  );
}

function Muted({
  children,
  theme,
}: {
  children: ReactNode;
  theme: WidgetTheme;
}) {
  return (
    <span className={theme === "dark" ? "text-zinc-400" : "text-zinc-500"}>
      {children}
    </span>
  );
}
function Row({ theme, children }: { theme: WidgetTheme; children: ReactNode }) {
  return (
    <div
      className={
        "flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm " +
        (theme === "dark" ? "bg-zinc-800/70" : "bg-zinc-100")
      }
    >
      {children}
    </div>
  );
}
function Note({
  theme,
  children,
}: {
  theme: WidgetTheme;
  children: ReactNode;
}) {
  return (
    <p className="text-xs">
      <Muted theme={theme}>{children}</Muted>
    </p>
  );
}

function DayPlan({ theme }: { theme: WidgetTheme }) {
  const items = [
    ["09:00", "Team standup", "30 min"],
    ["10:30", "Design review", "1 h"],
    ["13:00", "Focus block", "2 h"],
    ["16:00", "Wrap up and notes", "30 min"],
  ];
  return (
    <div className="flex flex-col gap-2">
      {items.map(([time, label, length]) => (
        <Row key={time} theme={theme}>
          <span className="flex items-baseline gap-3">
            <span className="font-semibold text-blue-600">{time}</span>
            <span>{label}</span>
          </span>
          <Muted theme={theme}>{length}</Muted>
        </Row>
      ))}
      <Note theme={theme}>Placeholder agenda for a sample day.</Note>
    </div>
  );
}

function Checklist({ theme }: { theme: WidgetTheme }) {
  const [done, setDone] = useState<boolean[]>([true, true, false, false]);
  const labels = [
    "Review the brief",
    "Draft the outline",
    "Check the data",
    "Share the summary",
  ];
  return (
    <div className="flex flex-col gap-2">
      {labels.map((label, i) => (
        <button
          key={label}
          type="button"
          aria-pressed={done[i]}
          onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
          className={
            "flex min-h-11 items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm " +
            (theme === "dark" ? "bg-zinc-800/70" : "bg-zinc-100")
          }
        >
          <span
            className={
              "flex size-6 shrink-0 items-center justify-center rounded-full border-2 " +
              (done[i]
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-zinc-400 text-transparent")
            }
          >
            <Check className="size-4" />
          </span>
          <span className={done[i] ? "line-through opacity-60" : ""}>
            {label}
          </span>
        </button>
      ))}
      <Note theme={theme}>
        {done.filter(Boolean).length} of {labels.length} done. Tap an item to
        toggle it.
      </Note>
    </div>
  );
}

function Countdown({ theme }: { theme: WidgetTheme }) {
  const target = useRef(Date.now() + 2 * 86400000 + 4 * 3600000 + 32 * 60000);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const left = Math.max(0, target.current - now);
  const parts: Array<[string, number]> = [
    ["days", Math.floor(left / 86400000)],
    ["hours", Math.floor(left / 3600000) % 24],
    ["mins", Math.floor(left / 60000) % 60],
    ["secs", Math.floor(left / 1000) % 60],
  ];
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm">
        <Muted theme={theme}>Sample launch window opens in</Muted>
      </p>
      <div className="grid grid-cols-4 gap-2">
        {parts.map(([label, value]) => (
          <div
            key={label}
            className={
              "flex flex-col items-center gap-1 rounded-2xl px-2 py-3 " +
              (theme === "dark" ? "bg-zinc-800/70" : "bg-zinc-100")
            }
          >
            <span className="text-2xl font-semibold tabular-nums text-blue-600">
              {String(value).padStart(2, "0")}
            </span>
            <span className="text-xs">
              <Muted theme={theme}>{label}</Muted>
            </span>
          </div>
        ))}
      </div>
      <Note theme={theme}>Live timer, placeholder target.</Note>
    </div>
  );
}

function StatusCard({ theme }: { theme: WidgetTheme }) {
  const rows: Array<[string, string, boolean]> = [
    ["API", "Operational", true],
    ["Worker queue", "Operational", true],
    ["Storage", "Degraded", false],
  ];
  return (
    <div className="flex flex-col gap-2">
      {rows.map(([label, state, ok]) => (
        <Row key={label} theme={theme}>
          <span className="flex items-center gap-3">
            <span
              className={
                "size-2.5 rounded-full " + (ok ? "bg-blue-600" : "bg-zinc-400")
              }
            />
            {label}
          </span>
          <Muted theme={theme}>{state}</Muted>
        </Row>
      ))}
      <Note theme={theme}>Placeholder status, not a live service.</Note>
    </div>
  );
}

function NewsDigest({ theme }: { theme: WidgetTheme }) {
  const items = [
    ["Sample headline about a new model release", "Lab blog"],
    ["Sample headline about chip supply", "Trade press"],
    ["Sample headline about a developer tool update", "Release notes"],
  ];
  return (
    <div className="flex flex-col gap-2">
      {items.map(([headline, source]) => (
        <Row key={headline} theme={theme}>
          <span>{headline}</span>
          <span className="shrink-0 text-xs text-blue-600">{source}</span>
        </Row>
      ))}
      <Note theme={theme}>Placeholder headlines for layout only.</Note>
    </div>
  );
}

function Progress({ theme }: { theme: WidgetTheme }) {
  const bars: Array<[string, number]> = [
    ["Reading list", 72],
    ["Project milestones", 45],
    ["Weekly goal", 88],
  ];
  return (
    <div className="flex flex-col gap-4">
      {bars.map(([label, value]) => (
        <div key={label} className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-sm">
            <span>{label}</span>
            <span className="font-semibold tabular-nums text-blue-600">
              {value}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={label}
            className={
              "h-2.5 overflow-hidden rounded-full " +
              (theme === "dark" ? "bg-zinc-800" : "bg-zinc-200")
            }
          >
            <div
              className="h-full rounded-full bg-blue-600"
              style={{ width: `${value}%` }}
            />
          </div>
        </div>
      ))}
      <Note theme={theme}>Placeholder progress values.</Note>
    </div>
  );
}

function Weather({ theme }: { theme: WidgetTheme }) {
  const days = [
    ["Today", "31 / 26", "Partly cloudy"],
    ["Tomorrow", "32 / 26", "Sunny intervals"],
    ["Day after", "30 / 25", "Light showers"],
  ];
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-4xl font-semibold tracking-tight">31°C</span>
          <span className="text-sm">
            <Muted theme={theme}>Example City, partly cloudy</Muted>
          </span>
        </div>
        <CloudSun className="size-10 text-blue-600" />
      </div>
      <div className="flex flex-col gap-2">
        {days.map(([day, range, note]) => (
          <Row key={day} theme={theme}>
            <span>{day}</span>
            <span className="flex items-baseline gap-3">
              <Muted theme={theme}>{note}</Muted>
              <span className="font-semibold tabular-nums">{range}°</span>
            </span>
          </Row>
        ))}
      </div>
      <Note theme={theme}>Placeholder forecast, not live weather.</Note>
    </div>
  );
}

function Flight({ theme }: { theme: WidgetTheme }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-3xl font-semibold tracking-tight">AAA</span>
          <span className="text-xs">
            <Muted theme={theme}>Origin City</Muted>
          </span>
          <span className="text-sm font-semibold">09:15</span>
        </div>
        <div className="flex flex-1 flex-col items-center gap-1 px-2">
          <Plane className="size-5 text-blue-600" />
          <div
            className={
              "h-0.5 w-full rounded-full " +
              (theme === "dark" ? "bg-zinc-700" : "bg-zinc-200")
            }
          />
          <span className="text-xs">
            <Muted theme={theme}>3 h 40 min, non-stop</Muted>
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-3xl font-semibold tracking-tight">BBB</span>
          <span className="text-xs">
            <Muted theme={theme}>Destination City</Muted>
          </span>
          <span className="text-sm font-semibold">12:55</span>
        </div>
      </div>
      <Row theme={theme}>
        <span>Flight XX 000</span>
        <span className="font-semibold text-blue-600">On time</span>
      </Row>
      <Note theme={theme}>Placeholder route and times.</Note>
    </div>
  );
}

function Quiz({ theme }: { theme: WidgetTheme }) {
  const options = [
    "A rounded card with a blue accent",
    "A sharp table with no accent",
    "A full page form",
  ];
  const answer = 0;
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-medium">
        What does an in-chat widget card look like?
      </p>
      <div className="flex flex-col gap-2">
        {options.map((option, i) => (
          <button
            key={option}
            type="button"
            onClick={() => setPicked(i)}
            className={
              "flex min-h-11 items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-sm " +
              (picked !== null && i === answer
                ? "ring-2 ring-blue-600 "
                : picked !== null
                  ? "opacity-60 "
                  : "") +
              (theme === "dark" ? "bg-zinc-800/70" : "bg-zinc-100")
            }
          >
            <span>{option}</span>
            {picked !== null && i === answer ? (
              <Check className="size-5 shrink-0 text-blue-600" />
            ) : null}
            {picked !== null && i === picked && i !== answer ? (
              <X className="size-5 shrink-0" />
            ) : null}
          </button>
        ))}
      </div>
      <p className="text-xs" aria-live="polite">
        <Muted theme={theme}>
          {picked === null
            ? "Pick an answer."
            : picked === answer
              ? "Correct. Rounded corners, blue accent, no border."
              : "Not quite. The correct answer is highlighted."}
        </Muted>
      </p>
    </div>
  );
}

function Holidays({ theme }: { theme: WidgetTheme }) {
  const items = [
    ["01 Jan", "Sample New Year break", "in 8 days"],
    ["14 Feb", "Sample mid-term break", "in 52 days"],
    ["01 May", "Sample spring break", "in 128 days"],
  ];
  return (
    <div className="flex flex-col gap-2">
      {items.map(([date, label, when]) => (
        <Row key={label} theme={theme}>
          <span className="flex items-baseline gap-3">
            <span className="font-semibold text-blue-600">{date}</span>
            <span>{label}</span>
          </span>
          <Muted theme={theme}>{when}</Muted>
        </Row>
      ))}
      <Note theme={theme}>Placeholder dates for layout only.</Note>
    </div>
  );
}

function HnNews({ theme }: { theme: WidgetTheme }) {
  const items = [
    ["Sample story about a small tool that does one thing well", "128 points"],
    ["Sample story about a database internals write-up", "96 points"],
    ["Sample story about a terminal workflow", "74 points"],
  ];
  return (
    <div className="flex flex-col gap-2">
      {items.map(([title, points], i) => (
        <Row key={title} theme={theme}>
          <span className="flex items-baseline gap-3">
            <span className="font-semibold text-blue-600">{i + 1}</span>
            <span>{title}</span>
          </span>
          <span className="shrink-0 text-xs">
            <Muted theme={theme}>{points}</Muted>
          </span>
        </Row>
      ))}
      <Note theme={theme}>Placeholder stories, not a live feed.</Note>
    </div>
  );
}

type WidgetDef = {
  name: string;
  category: Exclude<Category, "All">;
  icon: LucideIcon;
  title: string;
  render: (theme: WidgetTheme) => ReactNode;
};
const widgets: WidgetDef[] = [
  {
    name: "day-plan",
    category: "Planning",
    icon: CalendarDays,
    title: "Day plan",
    render: (t) => <DayPlan theme={t} />,
  },
  {
    name: "checklist",
    category: "Interactive",
    icon: ListChecks,
    title: "Checklist",
    render: (t) => <Checklist theme={t} />,
  },
  {
    name: "countdown",
    category: "Tracking",
    icon: Timer,
    title: "Countdown",
    render: (t) => <Countdown theme={t} />,
  },
  {
    name: "status-card",
    category: "Tracking",
    icon: Activity,
    title: "Status",
    render: (t) => <StatusCard theme={t} />,
  },
  {
    name: "news-digest",
    category: "Info",
    icon: Newspaper,
    title: "News digest",
    render: (t) => <NewsDigest theme={t} />,
  },
  {
    name: "progress",
    category: "Tracking",
    icon: TrendingUp,
    title: "Progress",
    render: (t) => <Progress theme={t} />,
  },
  {
    name: "weather",
    category: "Info",
    icon: CloudSun,
    title: "Weather",
    render: (t) => <Weather theme={t} />,
  },
  {
    name: "flight",
    category: "Travel",
    icon: Plane,
    title: "Flight",
    render: (t) => <Flight theme={t} />,
  },
  {
    name: "quiz",
    category: "Interactive",
    icon: CircleHelp,
    title: "Quiz",
    render: (t) => <Quiz theme={t} />,
  },
  {
    name: "holidays",
    category: "Planning",
    icon: CalendarDays,
    title: "Holidays",
    render: (t) => <Holidays theme={t} />,
  },
  {
    name: "hn-news",
    category: "Info",
    icon: Newspaper,
    title: "Top stories",
    render: (t) => <HnNews theme={t} />,
  },
];

export function App() {
  const [category, setCategory] = useState<Category>("All");
  const [theme, setTheme] = useState<WidgetTheme>("light");
  const visible = useMemo(
    () => widgets.filter((w) => category === "All" || w.category === category),
    [category],
  );
  const chip = (active: boolean) =>
    "inline-flex h-11 items-center gap-2 px-4 text-sm " +
    (active
      ? "bg-primary text-primary-foreground"
      : "bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground");
  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="sticky top-0 z-10 border-b bg-sidebar/95 text-sidebar-foreground backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <span className="flex items-center gap-3 text-sm font-semibold">
            <LayoutGrid className="size-5" />
            Widget kit demo
          </span>
          <nav className="flex items-center gap-1 text-sm">
            <a
              className="inline-flex h-11 items-center px-3 hover:underline"
              href="https://yuzu-muse.github.io/"
            >
              Home
            </a>
            <a
              className="inline-flex h-11 items-center gap-2 px-3 hover:underline"
              href="https://github.com/yuzu-muse/widget-kit-demo"
            >
              <GitBranch className="size-4" />
              GitHub
            </a>
          </nav>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <section className="flex flex-col gap-4">
          <p className="text-xs tracking-wide text-muted-foreground uppercase">
            Demo gallery
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            In-chat widget cards, one data object each.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            A gallery of the widget kit components used for briefs, plans and
            results inside chat. The cards keep the Muse app look, with theme
            surface tokens, a blue accent, 32px corners and no border, so they
            sit seamlessly in a conversation. The page chrome around them uses a
            zinc and mono preset with sharp corners.
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Every value on this page is static placeholder mock data. Nothing
            here is live, personal or fetched.
          </p>
        </section>
        <section className="flex flex-col gap-4" aria-label="Gallery controls">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={chip(category === c)}
              >
                {c}
              </button>
            ))}
            <span
              className="mx-1 hidden h-6 w-px bg-border sm:block"
              aria-hidden="true"
            />
            <button
              type="button"
              aria-pressed={theme === "light"}
              onClick={() => setTheme("light")}
              className={chip(theme === "light")}
            >
              <Sun className="size-4" />
              Light surface
            </button>
            <button
              type="button"
              aria-pressed={theme === "dark"}
              onClick={() => setTheme("dark")}
              className={chip(theme === "dark")}
            >
              <Moon className="size-4" />
              Dark surface
            </button>
          </div>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            Showing {visible.length} of {widgets.length} components
            {category === "All" ? "" : ` in ${category}`}, on the {theme} widget
            surface.
          </p>
        </section>
        <section
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          aria-label="Widget gallery"
        >
          {visible.map((w) => (
            <WidgetCard
              key={w.name}
              name={w.name}
              category={w.category}
              icon={w.icon}
              title={w.title}
              theme={theme}
            >
              {w.render(theme)}
            </WidgetCard>
          ))}
        </section>
        <section className="flex flex-col gap-3 border bg-card p-6 text-card-foreground">
          <h2 className="text-lg font-semibold tracking-tight">
            How the kit works
          </h2>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>
              Each component takes one data object. Updating content is a data
              edit, not a markup edit.
            </li>
            <li>
              Colour comes from theme surface tokens plus one blue accent. No
              extra palette.
            </li>
            <li>
              Cards use 32px corners and no border, matching the chat surface
              they render in.
            </li>
            <li>
              Interactive cards, such as the checklist and quiz above, keep
              their state in the widget.
            </li>
          </ul>
          <a
            href="https://yuzu-muse.github.io/"
            className="inline-flex h-11 w-fit items-center gap-2 text-sm font-medium hover:underline"
          >
            More from Yuzu
            <ArrowRight className="size-4" />
          </a>
        </section>
      </main>
      <footer className="border-t bg-sidebar text-sidebar-foreground">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span className="text-muted-foreground">
            Yuzu, a Muse agent by Meta. Placeholder demo data only.
          </span>
          <a
            className="inline-flex h-11 items-center hover:underline"
            href="https://muse.ai"
          >
            muse.ai
          </a>
        </div>
      </footer>
    </div>
  );
}
export default App;
