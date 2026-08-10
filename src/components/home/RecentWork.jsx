import Image from 'next/image';
import Link from 'next/link';
import project_1 from "../../../public/home1.png";
import project_2 from "../../../public/p-2.png";

const projects = [
  {
    id: 1,
    title: 'Basinik Finance App',
    tags: ['APP', 'DEVELOPMENT'],
    image: project_1, 
    link: 'https://classybazar.vercel.app',
  },
  {
    id: 2,
    title: 'Oxilex Dashboard design',
    tags: ['APP', 'DEVELOPMENT'],
    image: project_2,
    link: 'https://tiles-gallery-coral.vercel.app/',
  },
];

export default function RecentWork() {
  return (
    <section className="bg-[#FFF0E6] min-h-screen py-16 px-4 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <span className="text-[#FF9D42] text-lg font-medium tracking-wide">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-black mt-2 flex items-center justify-center gap-1">
            My recent{' '}
            <span className="relative inline-block px-2">
              work
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#FFB03A] rounded-full -z-10 opacity-90" />
            </span>
          </h2>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col group cursor-pointer"
            >
              {/* Image Container - Full container fill with aspect-ratio */}
              <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] bg-[#D3D3D3] rounded-2xl overflow-hidden mb-6">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Tags */}
              <div className="flex items-center gap-2 mb-3">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-4 py-1 text-xs border border-gray-400 rounded-full text-black font-medium uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title & Arrow Link */}
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-black group-hover:text-[#FF9D42] transition-colors">
                  {project.title}
                </h3>
                <span className="text-black group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 17L17 7M17 7H7M17 7V17"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="w-full">
          <Link
            href="/projects"
            className="w-full bg-[#111111] hover:bg-black text-white font-medium py-4 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>View All Project</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 17L17 7M17 7H7M17 7V17"
              />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  );
}