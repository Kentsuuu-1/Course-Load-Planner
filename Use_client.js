"use client";

import CourseCard, { ActiveLoad, LoadProvider } from "@/components/CourseCard";

const courses = [
  { id: 1, code: "CPE 101", title: "Introduction to Computing", units: 3 },
  { id: 2, code: "CPE 102", title: "Programming Fundamentals", units: 3 },
  { id: 3, code: "MATH 215", title: "Discrete Mathematics", units: 4 },
  { id: 4, code: "ENG 110", title: "Technical Communication", units: 2 },
];

function Icon({ name, size = 20 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z" /><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20" /><path d="M8 7h8M8 10h7" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    task: <><path d="m9 11 2 2 4-4" /><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M9 3.5h6" /></>,
    chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    trend: <><path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    dots: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    check: <path d="m5 12 4 4L19 6" />,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const navigation = [
  { label: "Overview", icon: "grid", active: true },
  { label: "My courses", icon: "book" },
  { label: "Calendar", icon: "calendar" },
  { label: "Assignments", icon: "task", badge: "3" },
  { label: "Messages", icon: "chat" },
];

const schedule = [
  { time: "09:00 AM", end: "10:30 AM", title: "Programming Fundamentals", detail: "CPE 102 · Room 304", color: "bg-indigo-500", current: true },
  { time: "11:00 AM", end: "12:30 PM", title: "Discrete Mathematics", detail: "MATH 215 · Room 210", color: "bg-teal-500" },
  { time: "02:00 PM", end: "03:30 PM", title: "Technical Communication", detail: "ENG 110 · Online class", color: "bg-amber-500" },
];

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-[#f7f8fc] text-slate-800">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-[250px] shrink-0 border-r border-slate-200/80 bg-white px-5 py-7 lg:flex lg:flex-col">
          <a href="#" className="mb-10 flex items-center gap-3 px-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white">a</span>
            <span className="text-xl font-bold tracking-tight text-slate-900">atlas<span className="text-indigo-600">.</span></span>
          </a>

          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Workspace</p>
          <nav className="space-y-1">
            {navigation.map((item) => (
              <a
                key={item.label}
                href="#"
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  item.active
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                }`}
              >
                <Icon name={item.icon} size={18} />
                <span className="flex-1">{item.label}</span>
                {item.badge && <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-600">{item.badge}</span>}
              </a>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl bg-slate-900 p-4 text-white">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-indigo-200">
              <Icon name="book" size={18} />
            </div>
            <p className="text-sm font-semibold">Keep your momentum</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">You’re doing great this semester. Keep showing up.</p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full bg-indigo-400" />
            </div>
            <p className="mt-2 text-[11px] text-slate-400">Semester progress <span className="float-right text-slate-200">68%</span></p>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-base font-bold text-white lg:hidden">a</span>
              <div>
                <p className="text-sm font-semibold text-slate-800">Student portal</p>
                <p className="hidden text-xs text-slate-400 sm:block">Fall semester · 2025</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <button aria-label="Search" className="hidden h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 sm:flex">
                <Icon name="search" />
              </button>
              <button aria-label="Notifications" className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100">
                <Icon name="bell" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
              </button>
              <div className="hidden h-8 w-px bg-slate-200 sm:block" />
              <button className="flex items-center gap-3 text-left">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1e8dc] text-sm font-bold text-[#876445]">JD</span>
                <span className="hidden sm:block">
                  <span className="block text-sm font-semibold text-slate-800">Jordan Davis</span>
                  <span className="block text-xs text-slate-400">Computer Engineering</span>
                </span>
              </button>
            </div>
          </header>

          <main className="mx-auto max-w-[1320px] space-y-7 px-5 py-7 sm:px-8 sm:py-9">
            <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-indigo-600">Monday, October 20, 2025</p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-[34px]">Good morning, Jordan <span aria-hidden="true">✦</span></h1>
                <p className="mt-2 text-sm text-slate-500">Here’s what’s happening with your learning today.</p>
              </div>
              <a href="#courses" className="inline-flex w-fit items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700">
                <Icon name="plus" size={17} /> Plan your courses
              </a>
            </section>

            <section className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4" aria-label="Academic overview">
              {[
                { label: "Enrolled courses", value: "06", note: "This semester", icon: "book", tone: "bg-indigo-50 text-indigo-600" },
                { label: "Credit units", value: "18", note: "2 units remaining", icon: "grid", tone: "bg-teal-50 text-teal-600" },
                { label: "Assignments", value: "03", note: "Due this week", icon: "task", tone: "bg-amber-50 text-amber-600" },
                { label: "Current GPA", value: "3.82", note: "↑ 0.14 this term", icon: "trend", tone: "bg-rose-50 text-rose-600" },
              ].map((stat) => (
                <article key={stat.label} className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-slate-500 sm:text-sm">{stat.label}</p>
                    <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${stat.tone}`}><Icon name={stat.icon} size={17} /></span>
                  </div>
                  <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">{stat.value}</p>
                  <p className="mt-1 text-[11px] text-slate-400 sm:text-xs">{stat.note}</p>
                </article>
              ))}
            </section>

            <section className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
              <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
                <div className="flex items-center justify-between px-5 pt-5 sm:px-6">
                  <div>
                    <h2 className="font-bold text-slate-900">Today’s schedule</h2>
                    <p className="mt-1 text-xs text-slate-400">3 classes · Monday, October 20</p>
                  </div>
                  <a href="#" className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700">Full calendar <Icon name="arrow" size={14} /></a>
                </div>
                <div className="px-5 pb-2 pt-4 sm:px-6">
                  {schedule.map((item, index) => (
                    <div key={item.time} className="relative flex gap-4 py-3.5">
                      {index < schedule.length - 1 && <span className="absolute bottom-0 left-[74px] top-[53px] w-px bg-slate-100" />}
                      <div className="w-[58px] shrink-0 pt-0.5 text-[11px] font-medium text-slate-400">{item.time}</div>
                      <span className={`relative mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ring-4 ring-white ${item.color}`} />
                      <div className={`min-w-0 flex-1 rounded-xl px-3.5 py-3 ${item.current ? "bg-indigo-50/80" : "bg-slate-50/80"}`}>
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                            <p className="mt-1 text-xs text-slate-500">{item.detail}</p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400"><Icon name="clock" size={13} /> {item.end}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
                <div className="flex items-start justify-between">
                    <div>
                    <h2 className="font-bold text-slate-900">Coming up</h2>
                    <p className="mt-1 text-xs text-slate-400">Your next deadlines</p>
                  </div>
                  <button aria-label="More deadlines" className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><Icon name="dots" /></button>
                </div>
                <div className="mt-5 space-y-4">
                  {[
                    { day: "22", month: "OCT", title: "Data Structures project", course: "CPE 220 · Project", tag: "In progress", tagStyle: "bg-amber-50 text-amber-700", color: "border-indigo-200 bg-indigo-50 text-indigo-600" },
                    { day: "24", month: "OCT", title: "Problem set 05", course: "MATH 215 · Homework", tag: "Not started", tagStyle: "bg-slate-100 text-slate-500", color: "border-teal-200 bg-teal-50 text-teal-600" },
                    { day: "27", month: "OCT", title: "Reading reflection", course: "ENG 110 · Assignment", tag: "Not started", tagStyle: "bg-slate-100 text-slate-500", color: "border-amber-200 bg-amber-50 text-amber-600" },
                  ].map((item) => (
                    <div key={item.title} className="flex items-center gap-3">
                      <div className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border ${item.color}`}>
                        <span className="text-base font-bold leading-4">{item.day}</span>
                        <span className="mt-1 text-[9px] font-bold tracking-wide">{item.month}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-800">{item.title}</p>
                        <p className="mt-1 truncate text-xs text-slate-400">{item.course}</p>
                      </div>
                      <span className={`hidden rounded-full px-2 py-1 text-[10px] font-medium sm:inline-flex ${item.tagStyle}`}>{item.tag}</span>
                    </div>
                  ))}
                </div>
                <a href="#" className="mt-5 flex items-center justify-center gap-1 border-t border-slate-100 pt-4 text-xs font-semibold text-indigo-600 hover:text-indigo-700">View all assignments <Icon name="arrow" size={14} /></a>
              </article>
            </section>

            <section id="courses">
              <div className="mb-4 flex items-end justify-between gap-3">
                <div>
                  <h2 className="font-bold text-slate-900">Your courses</h2>
                  <p className="mt-1 text-xs text-slate-400">Pick up where you left off</p>
                </div>
                <a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">Browse all courses <span aria-hidden="true">→</span></a>
              </div>
              <LoadProvider>
                <ActiveLoad />
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {courses.map((course) => (
                    <CourseCard
                      key={course.id}
                      code={course.code}
                      title={course.title}
                      units={course.units}
                    />
                  ))}
                </div>
              </LoadProvider>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
