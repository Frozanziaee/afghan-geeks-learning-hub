import { courses } from "@/data/courses";
import { notFound } from "next/navigation";

export default async function CourseDetailsPage({ params }) {
  const { id } = await params;

  const course = courses.find(
    (course) => String(course.id) === id
  );

  if (!course) {
    notFound();
  }

  return (
    <section className="py-16 max-w-3xl mx-auto">
      <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium mb-4">
        Course Details
      </span>

      <h1 className="text-4xl font-bold text-gray-900 mb-6">
        {course.title}
      </h1>

      <p className="text-gray-600 text-lg leading-relaxed mb-8">
        {course.description}
      </p>

      <div className="flex flex-wrap gap-3">
        {course.tags.map((tag) => (
          <span
            key={tag}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm"
          >
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
}