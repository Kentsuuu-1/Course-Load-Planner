"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface CourseCardProps {
  id: number;
  code: string;
  title: string;
  units: number;
  description: string;
  learningOutcome: string;
}

interface CourseLoadContextValue {
  enrolledCourses: Record<number, number>;
  setCourseEnrolled: (id: number, units: number, isEnrolled: boolean) => void;
}

const CourseLoadContext = createContext<CourseLoadContextValue | null>(null);

export function LoadProvider({ children }: { children: ReactNode }) {
  const [enrolledCourses, setEnrolledCourses] = useState<Record<number, number>>(
    {},
  );

  function setCourseEnrolled(id: number, units: number, isEnrolled: boolean) {
    setEnrolledCourses((currentCourses) => {
      const nextCourses = { ...currentCourses };

      if (isEnrolled) {
        nextCourses[id] = units;
      } else {
        delete nextCourses[id];
      }

      return nextCourses;
    });
  }

  return (
    <CourseLoadContext.Provider value={{ enrolledCourses, setCourseEnrolled }}>
      {children}
    </CourseLoadContext.Provider>
  );
}

function useCourseLoad() {
  const context = useContext(CourseLoadContext);

  if (!context) {
    throw new Error("Course cards must be rendered inside a LoadProvider.");
  }

  return context;
}

export function ActiveLoad() {
  const { enrolledCourses } = useCourseLoad();
  const enrolledCount = Object.keys(enrolledCourses).length;
  const totalUnits = Object.values(enrolledCourses).reduce(
    (total, units) => total + units,
    0,
  );

  return (
    <div
      aria-live="polite"
      className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-100 bg-teal-50 px-5 py-4 dark:border-teal-900 dark:bg-teal-950"
    >
      <div>
        <p className="text-sm font-semibold text-teal-900 dark:text-teal-100">
          Active load
        </p>
        <p className="mt-1 text-sm text-teal-700 dark:text-teal-300">
          {enrolledCount} {enrolledCount === 1 ? "course" : "courses"} enrolled
        </p>
      </div>
      <p className="text-2xl font-bold text-teal-800 dark:text-teal-200">
        {totalUnits} <span className="text-sm font-medium">units</span>
      </p>
    </div>
  );
}

export default function CourseCard({
  id,
  code,
  title,
  units,
  description,
  learningOutcome,
}: CourseCardProps) {
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const { setCourseEnrolled } = useCourseLoad();

  function toggleEnrollment() {
    const nextEnrolledState = !isEnrolled;

    setIsEnrolled(nextEnrolledState);
    setCourseEnrolled(id, units, nextEnrolledState);
  }

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold tracking-wide text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
          {code}
        </span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {units} {units === 1 ? "unit" : "units"}
        </span>
      </div>

      <h2 className="mt-5 min-h-12 text-lg font-semibold leading-6 text-slate-900 dark:text-white">
        {title}
      </h2>
      <button
        type="button"
        aria-expanded={showDetails}
        aria-controls={`course-details-${id}`}
        onClick={() => setShowDetails((isOpen) => !isOpen)}
        className="mt-4 inline-flex w-fit items-center gap-2 rounded-lg py-1 text-sm font-semibold text-indigo-700 hover:text-indigo-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:text-indigo-300 dark:hover:text-indigo-200"
      >
        {showDetails ? "Hide course details" : "View course details"}
        <span aria-hidden="true">{showDetails ? "−" : "+"}</span>
      </button>

      <div
        id={`course-details-${id}`}
        hidden={!showDetails}
        className="mt-3 flex-1 border-t border-slate-100 pt-4 dark:border-slate-700"
      >
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Brief description
        </p>
        <p className="mt-1.5 text-sm leading-5 text-slate-600 dark:text-slate-300">
          {description}
        </p>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
          What you’ll learn
        </p>
        <p className="mt-1.5 text-sm leading-5 text-slate-600 dark:text-slate-300">
          {learningOutcome}
        </p>
      </div>

      <button
        type="button"
        aria-pressed={isEnrolled}
        onClick={toggleEnrollment}
        className={`mt-6 min-h-11 w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isEnrolled
            ? "bg-teal-50 text-teal-800 hover:bg-[#180783] hover:text-white focus-visible:outline-teal-600 dark:bg-teal-950 dark:text-teal-200"
            : "bg-indigo-600 text-white hover:bg-[#180783] focus-visible:outline-indigo-600 dark:bg-indigo-500"
        }`}
      >
        {isEnrolled ? "Enrolled (Click to Drop)" : "Enroll Now"}
      </button>
    </article>
  );
}
