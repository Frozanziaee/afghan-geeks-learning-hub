export default function Footer() {
    const year = new Date().getFullYear();
  
    return (
      <footer className="border-t border-gray-200 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between gap-3 text-sm text-gray-500">
          <span>© {year} Afghan Geeks Learning Hub</span>
          <span>Built with Next.js App Router</span>
        </div>
      </footer>
    );
  }