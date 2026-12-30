import { ExternalLink, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from "../data/projectsData"

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Featured Projects</h2>
          <p className="text-gray-600">Recent work showcasing various technologies and solutions</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.slice(0, 3).map((project) => (
            <div
              key={project.id}
              className="flex flex-col bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              {/* Project Thumbnail */}
              <div className="h-48 shrink-0 overflow-hidden bg-gray-200">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Project Details */}
              <div className="flex flex-col flex-1 gap-4 p-6">
                <div>
                  <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full mb-3">
                    {project.category}
                  </span>
                  <h3 className="font-bold text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="mt-auto flex gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm"
                  >
                    <ExternalLink size={14} />
                    Live
                  </a>
                  <Link
                    to={`/projects/${project.id}`}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                  >
                    <FileText size={14} />
                    Case Study
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/projects"
            className="inline-block px-6 py-3 border border-gray-300 text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
}