import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center gap-1.5">
      <h1 className="text-3xl md:text-4xl lg:text-6xl">Anthony Jones</h1>
      <p className="text-2xl">Business Intelligence Analyst</p>

      <ul className="text-base flex flex-wrap justify-center gap-2">
        <li>
          Python 
        </li>
        <li>
          SQL 
        </li>
        <li>
          Supply Chain 
        </li>
        <li>Data Analytics </li>
      </ul>

      <p className="text-base max-w-xl">
        Business Intelligence Analyst specializing in supply chain operations,
        financial reporting, and process automation. Experienced in leveraging
        Python, SQL, and enterprise systems to transform complex business data
        into actionable insights.
      </p>

      <div className="flex gap-2 px-6 py-6 ">
        <Link
          href="/projects"
          className="rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors duration-200 text-white px-5 py-2.5"
        >
          View Projects
        </Link>
        <Link
          href="/about"
          className="rounded-lg bg-transparent hover:bg-amber-50 transition-colors duration-200 border border-solid border-blue-600 hover:border-blue-700 px-5 py-2.5"
        >
          About Me
        </Link>
      </div>
    </section>
  );
}
