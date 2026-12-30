import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, CheckCircle } from 'lucide-react';
import { projects } from '../data/projectsData';

export default function ProjectCaseStudy() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <div className="min-h-screen pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Project Not Found</h1>
          <Link to="/projects" className="inline-flex items-center gap-2 text-gray-900 hover:gap-3 transition-all">
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        {/* Back button */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        {/* Project Header */}
        <div className="mb-12">
          <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full mb-4">
            {project.category}
          </span>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{project.title}</h1>
          <p className="text-xl text-gray-600 mb-6">{project.description}</p>
          
          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Live Preview Button */}
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            <ExternalLink size={18} />
            View Live Project
          </a>
        </div>

        {/* Project Image */}
        <div className="mb-12 rounded-xl overflow-hidden shadow-lg">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-96 object-cover"
          />
        </div>

        {/* Case Study Content */}
        <div className="space-y-12">
          {/* Overview */}
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Project Overview</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{project.caseStudy.overview}</p>
          </section>

          {/* Challenge */}
          <section className="bg-gray-50 p-8 rounded-xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">The Challenge</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{project.caseStudy.challenge}</p>
          </section>

          {/* Solution */}
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">The Solution</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{project.caseStudy.solution}</p>
          </section>

          {/* Key Features */}
          <section className="bg-blue-50 p-8 rounded-xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Key Features</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {project.caseStudy.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="text-blue-600 mt-1 shrink-0" size={20} />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Results */}
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Results & Impact</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {project.caseStudy.results.map((result, index) => (
                <div key={index} className="bg-green-50 p-6 rounded-lg border border-green-200">
                  <p className="text-gray-800 font-semibold">{result}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Tech Stack */}
          <section className="bg-gray-50 p-8 rounded-xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Technology Stack</h2>
            <div className="space-y-2">
              {project.caseStudy.techStack.map((tech, index) => (
                <div key={index} className="flex items-center gap-3 text-gray-700">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Lessons Learned */}
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Lessons Learned</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{project.caseStudy.lessons}</p>
          </section>
        </div>

        {/* More Projects */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">More Projects</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {projects
              .filter((p) => p.id !== project.id)
              .slice(0, 2)
              .map((relatedProject) => (
                <Link
                  key={relatedProject.id}
                  to={`/projects/${relatedProject.id}`}
                  className="block group"
                >
                  <div className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <div className="h-40 overflow-hidden bg-gray-200">
                      <img
                        src={relatedProject.thumbnail}
                        alt={relatedProject.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <span className="inline-block px-3 py-1 bg-white text-gray-700 text-sm rounded-full mb-2">
                        {relatedProject.category}
                      </span>
                      <h4 className="font-bold text-gray-900 mb-2">{relatedProject.title}</h4>
                      <p className="text-gray-600 text-sm line-clamp-2">{relatedProject.description}</p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}