import profileImage from "../assets/Salman-portfolio-pic.jpeg"

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-gray-600">Hello, I'm</p>
              <h1 className="text-5xl font-bold text-gray-900">
                Salman
              </h1>
              <h2 className="text-2xl text-gray-700">
                Software Engineer | Backend & Cloud
              </h2>
            </div>
            
            <p className="text-gray-600 leading-relaxed">
              I build reliable software systems with a focus on backend engineering, scalable architecture, and cloud technologies. Working primarily with TypeScript and modern development tools, I'm passionate about solving complex problems and creating software that makes a real-world impact.
            </p>

            <div className="flex gap-4">
              <a
                href="#contact"
                className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                Get in Touch
              </a>
              <a
                href="#projects"
                className="px-6 py-3 border border-gray-300 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors"
              >
                View Projects
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gray-200 rounded-2xl transform rotate-6"></div>
              <img
                src={profileImage}
                alt="Profile"
                className="relative rounded-2xl w-full max-w-md h-96 object-cover shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}