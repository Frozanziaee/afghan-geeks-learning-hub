export const metadata = {
    title: "About | Afghan Geeks Learning Hub",
  };
  
  export default function AboutPage() {
    return (
      <section className="py-16 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          About the Platform
        </h1>
  
        <p className="text-gray-600 text-lg leading-relaxed mb-8">
          Afghan Geeks Learning Hub helps students practice frontend development
          through structured projects and collaborative learning.
        </p>
  
        <ul className="space-y-5 text-gray-700">
          <li className="bg-white border border-gray-200 rounded-xl p-5">
            <strong>Current Focus:</strong> Next.js App Router, layouts,
            reusable components, and responsive design.
          </li>
  
          <li className="bg-white border border-gray-200 rounded-xl p-5">
            <strong>Learning Style:</strong> Real-world projects and collaborative
            frontend workflow.
          </li>
  
          <li className="bg-white border border-gray-200 rounded-xl p-5">
            <strong>Goal:</strong> Prepare students for professional frontend
            engineering environments.
          </li>
        </ul>
      </section>
    );
  }