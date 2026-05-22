import CourseCard from "@/components/CourseCard";
import { courses } from "@/data/courses";

export const metadata = {
  title: "Courses | Afghan Geeks Learning Hub",
};

export default function CoursesPage() {
  return (
    <section className="page">
      <h1 className="page-title">Courses</h1>

      <p className="page-text">
        Explore beginner-friendly frontend development courses designed for
        practical learning.
      </p>

      <div className="card-grid">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}