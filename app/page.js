import Link from "next/link";

export default function HomePage() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-16 home-page">
      <div>
        <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium mb-4">
          Afghan Geeks Learning Hub
        </span>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900 mb-6">
          Learn frontend development through real-world projects.
        </h1>

        <p className="text-gray-600 text-lg leading-relaxed mb-8">
          This mini platform demonstrates Next.js App Router, reusable
          components, shared layouts, routing, and responsive UI structure.
        </p>

        <div className="flex gap-4 flex-wrap">
          <Link
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-lg font-medium"
            href="/courses"
          >
            Explore Courses
          </Link>

          <Link
            className="border border-gray-300 hover:bg-gray-100 transition text-gray-800 px-6 py-3 rounded-lg font-medium"
            href="/contact"
          >
            Contact Us
          </Link>
        </div>
      </div>

      <aside className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
        <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-6">
          AG
        </div>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          What students will learn
        </h2>

        <p className="text-gray-600 leading-relaxed mb-6">
          Students will practice building reusable components, routing systems,
          layouts, and responsive pages using modern frontend technologies.
        </p>

        <ul className="space-y-3 text-gray-700">
          <li>✅ Next.js App Router</li>
          <li>✅ Reusable React Components</li>
          <li>✅ Responsive Layouts</li>
          <li>✅ Modern Frontend Structure</li>
        </ul>
      </aside>
    </section>
  );
}