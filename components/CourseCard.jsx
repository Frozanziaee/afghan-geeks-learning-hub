import Link from "next/link";

export default function CourseCard({ course }) {
  return (
    <article className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition duration-300">
      <Link href={`/courses/${course.id}`}>
        <h2 className="text-2xl font-semibold text-gray-900 mb-3 hover:text-blue-600 transition">
          {course.title}
        </h2>
      </Link>

      <p className="text-gray-600 leading-relaxed mb-5">
        {course.description}
      </p>

      <ul className="flex flex-wrap gap-2">
        {course.tags.map((tag) => (
          <li
            className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
            key={tag}
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}