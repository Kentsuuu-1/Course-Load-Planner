import CourseCard, {
  ActiveLoad,
  LoadProvider,
} from "@/components/CourseCard";
import { ThemeToggle } from "@/components/ThemeProvider";

const courses = [
  {
    id: 1,
    code: "CPE361",
    title: "Logics and Circuit",
    units: 3,
    description:
      "Introduces Boolean algebra, logic gates, and digital circuit fundamentals.",
    learningOutcome:
      "Analyze logic expressions and design basic digital circuits.",
  },
  {
    id: 2,
    code: "CPEPE361",
    title: "Software Development 1",
    units: 4,
    description:
      "Introduces structured programming and core software development practices.",
    learningOutcome:
      "Design, implement, test, and debug small software programs.",
  },
  {
    id: 3,
    code: "CPE335",
    title: "Feedback and Control System",
    units: 4,
    description:
      "Covers feedback principles and the behavior of control systems.",
    learningOutcome:
      "Model system responses and evaluate basic control-system performance.",
  },
  {
    id: 4,
    code: "CPE363",
    title: "Software Design",
    units: 3,
    description:
      "Introduces methods for organizing reliable and maintainable software.",
    learningOutcome:
      "Create modular software designs and explain key design decisions.",
  },
];

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <div className="flex items-start justify-between gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-300">
              CIT-U · Computer Engineering
            </p>
            <ThemeToggle />
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Hi, Kent Andrew!
          </h1>
          <h2 className="mt-2 text-lg font-semibold text-slate-700 dark:text-slate-200">
            Course Load Planner
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400 sm:text-base">
            Explore this semester’s courses, enroll in the ones you need, and
            keep track of your active units.
          </p>
        </header>

        <LoadProvider>
          <ActiveLoad />
          <section aria-label="Available courses">
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Available courses
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Select or drop courses to update your active load.
                </p>
              </div>
              <span className="shrink-0 text-sm font-medium text-slate-500 dark:text-slate-400">
                {courses.length} courses
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {courses.map((course) => (
                <CourseCard
                  key={course.id}
                  id={course.id}
                  code={course.code}
                  title={course.title}
                  units={course.units}
                  description={course.description}
                  learningOutcome={course.learningOutcome}
                />
              ))}
            </div>
          </section>
        </LoadProvider>
      </div>
    </main>
  );
}
