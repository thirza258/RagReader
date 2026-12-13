import { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { courses } from "../data/courses";
import { useCourseProgress } from "../hooks/useCourseProgress";
import CourseCatalog from "../components/courses/CourseCatalog";
import CourseOverview from "../components/courses/CourseOverview";
import LessonReader from "../components/courses/LessonReader";
import SEO from "../components/SEO";
import { LocalizedLink, useI18n } from "../i18n";
import "../courses.css";

export default function Courses() {
  const params = useParams();
  const { pathname, hash } = useLocation();
  const { t } = useI18n();
  const { progress, storageAvailable, markComplete } = useCourseProgress();
  const course = courses.find((item) => item.id === params.courseId);
  const lesson = course?.lessons.find((item) => item.id === params.lessonId);
  const notFound = Boolean(params["*"] || (params.courseId && !course) || (params.lessonId && !lesson));

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
      document.getElementById("course-page-title")?.focus({ preventScroll: true });
    }
  }, [pathname, hash]);

  return (
    <main className="courses-page container mx-auto min-h-screen max-w-6xl px-5 pb-20 pt-28 sm:px-8">
      {notFound ? (
        <div className="py-16">
          <SEO title={t("coursesTitle")} description={t("coursesDescription")} canonicalUrl="https://rag.nevatal.id/courses" />
          <p className="text-xs uppercase tracking-wide text-primary">Courses</p>
          <h1 id="course-page-title" tabIndex={-1} className="mt-3 text-4xl font-semibold">{t("lessonNotFound")}</h1>
          <p className="mt-4 text-muted-foreground">Choose a lesson from the curriculum to continue learning.</p>
          <LocalizedLink to="/courses" className="link mt-6 inline-block">{t("browseCourses")}</LocalizedLink>
        </div>
      ) : course && lesson ? (
        <LessonReader key={lesson.id} course={course} lesson={lesson} completed={progress.completed} storageAvailable={storageAvailable} markComplete={markComplete} />
      ) : course ? (
        <CourseOverview course={course} completed={progress.completed} />
      ) : (
        <CourseCatalog progress={progress} storageAvailable={storageAvailable} />
      )}
    </main>
  );
}
