import { 
  Code2, 
  Rocket, 
  BookOpen, 
  Lightbulb, 
  Coins, 
  Users, 
  Atom,
  Brain,
  Zap,
  Database,
  Globe,
  Layout,
  Server,
  Layers,
  Cloud
} from 'lucide-react';
import  ImageWithFallback  from './ImageWithFallback';

export default function About() {
  const istanbulArt = 'data:image/svg+xml,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="560" height="256" viewBox="0 0 560 256">
  <linearGradient id="s" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3b4a8c"/><stop offset=".6" stop-color="#e0707a"/><stop offset="1" stop-color="#ffc27a"/>
  </linearGradient>
  <rect width="560" height="256" fill="url(#s)"/>
  <circle cx="300" cy="150" r="36" fill="#ffe3a3"/>
  <path fill="#26223f" d="M130 182V150h12a38 38 0 0 1 76 0h12v32zM112 182V80l4-16 4 16v102zM240 182V80l4-16 4 16v102zM0 180h560v10H0z"/>
  <path fill="#2f5d8a" d="M0 190h560v66H0z"/>
  <path fill="none" stroke="#26223f" stroke-width="5" d="M300 188h260M360 192V90M500 192V90"/>
  <path fill="none" stroke="#26223f" stroke-width="2" d="M300 188Q345 150 360 92Q430 225 500 92Q520 150 560 175"/>
  <path fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 6" d="M20 100Q80 40 180 46"/>
  <path fill="#fff" d="M188 43l28-1 10-15h7l-5 15h16q10 4 0 8h-16l5 14h-7l-10-14-28-1z"/>
</svg>`);
  const journeySteps = [
    {
      date: 'May 2023',
      title: 'JavaScript Journey Begins',
      description: 'Started my programming journey with JavaScript, learning the fundamentals of web development and falling in love with code.',
      image: 'https://images.unsplash.com/photo-1529429612779-c8e40ef2f36d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXZhc2NyaXB0JTIwY29kZSUyMHNjcmVlbnxlbnwxfHx8fDE3NjU4OTgwMjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'bg-yellow-100 border-yellow-300'
    },
    {
      date: 'July 2023',
      title: 'First React Experience',
      description: 'Discovered React and component-based architecture. Building interactive UIs became my passion as I created my first React applications.',
      image: 'https://images.unsplash.com/photo-1598978028953-799807c097b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFjdCUyMGNvZGluZyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjU4OTgwMjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'bg-cyan-100 border-cyan-300'
    },
    {
      date: 'December 2023',
      title: 'Backend & Full-Stack',
      description: 'Expanded into backend development with Node.js, Express, and MongoDB. Learning to build complete full-stack applications.',
      image: 'https://images.unsplash.com/photo-1650234083180-4b965afac328?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub2RlanMlMjBiYWNrZW5kJTIwZGV2ZWxvcG1lbnR8ZW58MXx8fHwxNzY1ODk4MDI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'bg-green-100 border-green-300'
    },
    {
      date: 'Feb 2024 - Nov 2025',
      title: 'Academic Focus',
      description: 'Took a break from programming to focus on high school studies. A challenging but necessary pause in my coding journey.',
      image: null,
      color: 'bg-gray-100 border-gray-300'
    },
    {
      date: 'Nov 2025 - Dec 2026',
      title: 'Study Abroad Chapter',
      description: 'Prepared to study abroad: took the SAT, applied for my visa, moved to Türkiye, and joined Istanbul Technical University to study Chemistry.',
      image: istanbulArt,
      color: 'bg-red-100 border-red-300'
    },
    {
      date: 'December 2026',
      title: 'Journey Resumes',
      description: 'Back to coding with renewed energy and passion! Ready to build amazing projects and continue learning as a full-stack developer.',
      image: null,
      color: 'bg-purple-100 border-purple-300'
    }
  ];

  const interests = [
    {
      icon: <Layers className="w-8 h-8" />,
      title: 'Blockchain',
      quote: '"The blockchain is an incorruptible digital ledger of economic transactions." - Don & Alex Tapscott',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'Philosophy',
      quote: '"The unexamined life is not worth living." - Socrates',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Coins className="w-8 h-8" />,
      title: 'Economy',
      quote: '"Economics is everywhere, and understanding economics can help you make better decisions." - Tyler Cowen',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Diplomacy',
      quote: '"Diplomacy is the art of letting someone else have your way." - Daniele Vare',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: <Atom className="w-8 h-8" />,
      title: 'Nuclear Power',
      quote: '"Nuclear power will help provide the electricity that our growing economy needs without increasing emissions." - Michael Burgess',
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  
const expertise = [
  // Backend Engineering
  { name: 'TypeScript', icon: <Code2 className="w-6 h-6" />, level: 80, color: 'bg-blue-600' },
  { name: 'Node.js', icon: <Server className="w-6 h-6" />, level: 78, color: 'bg-green-600' },
  { name: 'NestJS', icon: <Layers className="w-6 h-6" />, level: 55, color: 'bg-red-600' },
  { name: 'Express.js', icon: <Server className="w-6 h-6" />, level: 75, color: 'bg-gray-700' },
  { name: 'PostgreSQL', icon: <Database className="w-6 h-6" />, level: 55, color: 'bg-blue-500' },
  { name: 'MongoDB', icon: <Database className="w-6 h-6" />, level: 75, color: 'bg-green-500' },
  { name: 'Prisma ORM', icon: <Database className="w-6 h-6" />, level: 55, color: 'bg-indigo-600' },
  { name: 'REST APIs', icon: <Globe className="w-6 h-6" />, level: 75, color: 'bg-purple-600' },

  // Cloud & DevOps
  { name: 'Linux', icon: <Server className="w-6 h-6" />, level: 45, color: 'bg-orange-600' },
  { name: 'Docker', icon: <Layers className="w-6 h-6" />, level: 40, color: 'bg-blue-500' },
  { name: 'AWS', icon: <Cloud className="w-6 h-6" />, level: 30, color: 'bg-orange-500' },
  { name: 'Git & GitHub', icon: <Code2 className="w-6 h-6" />, level: 75, color: 'bg-gray-800' },
  { name: 'CI/CD', icon: <Rocket className="w-6 h-6" />, level: 30, color: 'bg-cyan-600' },

  // Applied AI Engineering
  { name: 'Python', icon: <Code2 className="w-6 h-6" />, level: 25, color: 'bg-yellow-600' },
  { name: 'LLM Integration', icon: <Brain className="w-6 h-6" />, level: 35, color: 'bg-purple-600' },
  { name: 'RAG Systems', icon: <Database className="w-6 h-6" />, level: 25, color: 'bg-indigo-500' },
  { name: 'AI API Integration', icon: <Zap className="w-6 h-6" />, level: 40, color: 'bg-pink-600' },
];


  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Journey Section */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h1 className="mb-4">My Journey</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From building my first web applications to exploring backend architecture, cloud infrastructure, and applied AI, my journey is driven by curiosity, continuous learning, and a passion for solving complex engineering problems.
            </p>
          </div>

          <div className="space-y-12">
            {journeySteps.map((step, index) => (
              <div 
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 items-start ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10" />
                
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                  <div className={`inline-block px-4 py-2 rounded-full text-sm mb-4 ${step.color} border-2`}>
                    {step.date}
                  </div>
                  <h3 className="mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>

                {/* Image or Icon */}
                <div className="flex-1">
                  {step.image ? (
                    <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-gray-100">
                      <ImageWithFallback 
                        src={step.image} 
                        alt={step.title}
                        className="w-full h-64 object-cover"
                      />
                    </div>
                  ) : (
                    <div className={`rounded-2xl p-12 ${step.color} border-2 h-64 flex items-center justify-center`}>
                      {index === 3 ? (
                        <BookOpen className="w-24 h-24 text-gray-400" />
                      ) : (
                        <Rocket className="w-24 h-24 text-purple-500" />
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-blue-400 to-blue-200 transform -translate-x-1/2 -z-10" 
               style={{ height: '100%', position: 'absolute', top: '200px' }} />
        </section>

        {/* Polymath Interests Section */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="mb-4">Beyond Code: A Polymath's Interests</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Technology is just one facet of my curiosity. I believe in connecting diverse fields 
              to create innovative solutions and understand the world holistically.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interests.map((interest, index) => (
              <div 
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-transparent overflow-hidden"
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-linear-to-br ${interest.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${interest.color} text-white mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
                  {interest.icon}
                </div>

                {/* Title */}
                <h3 className="mb-4">{interest.title}</h3>

                {/* Quote */}
                <blockquote className="relative">
                  <p className="text-sm text-gray-600 italic leading-relaxed">
                    {interest.quote}
                  </p>
                  <div className={`absolute -top-2 -left-2 text-6xl bg-gradient-to-br ${interest.color} bg-clip-text text-transparent opacity-20`}>
                    "
                  </div>
                </blockquote>
              </div>
            ))}
          </div>

          {/* Polymath Banner */}
          <div className="mt-16 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-12 text-white text-center">
            <Lightbulb className="w-16 h-16 mx-auto mb-4 animate-pulse" />
            <h3 className="mb-3 text-white">The Polymath Mindset</h3>
            <p className="text-white/90 max-w-3xl mx-auto">
              "A polymath is a person whose expertise spans a significant number of different subject areas. 
              I believe that the intersection of diverse fields creates the most innovative solutions and deepest understanding."
            </p>
          </div>
        </section>

        {/* Expertise Section */}
        <section>
          <div className="text-center mb-16">
            <h2 className="mb-4">Technical Expertise</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              My technical interests and development focus span backend engineering, cloud infrastructure, and applied AI. I enjoy designing APIs, building reliable backend systems, exploring distributed architectures, and integrating AI capabilities into practical applications.
            </p>
          </div>

          {/* Tech Stack Visualization */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {expertise.map((tech, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-gray-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`${tech.color} text-white p-3 rounded-xl`}>
                      {tech.icon}
                    </div>
                    <h4>{tech.name}</h4>
                  </div>
                  <span className="font-mono">{tech.level}%</span>
                </div>
                
                {/* Progress Bar */}
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${tech.color} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${tech.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          
{/* Engineering Focus Highlight */}
<div className="bg-linear-to-br from-gray-900 to-gray-800 rounded-3xl p-12 text-white">
  <div className="flex flex-col md:flex-row items-center justify-between gap-8">
    <div className="flex-1">
      <div className="inline-block px-4 py-2 bg-white/10 rounded-full mb-4">
        <span className="text-sm">Software Engineer</span>
      </div>

      <h3 className="mb-4 text-white">
        Engineering Scalable & Intelligent Systems
      </h3>

      <p className="text-gray-300 mb-6 leading-relaxed">
        My focus is on building reliable backend systems, exploring
        scalable cloud infrastructure, and integrating AI into
        practical software solutions. I enjoy solving complex
        engineering problems and turning ideas into dependable,
        production-oriented applications.
      </p>

      <div className="flex flex-wrap gap-3">
        {[
          'Backend Engineering',
          'Cloud Infrastructure',
          'Applied AI',
          'System Architecture',
          'TypeScript',
          'Node.js',
          'PostgreSQL',
          'Docker',
        ].map((tech, index) => (
          <span
            key={index}
            className="px-4 py-2 bg-white/10 rounded-full text-sm border border-white/20"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>

    <div className="flex-shrink-0">
      <div className="relative">
        <div className="w-48 h-48 bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 rounded-3xl opacity-20 absolute inset-0 blur-2xl" />

        <div className="relative w-48 h-48 bg-white/5 backdrop-blur-sm rounded-3xl border-2 border-white/20 flex items-center justify-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center">
              <Server className="w-8 h-8 text-white" />
            </div>

            <div className="w-16 h-16 bg-orange-500 rounded-xl flex items-center justify-center">
              <Cloud className="w-8 h-8 text-white" />
            </div>

            <div className="w-16 h-16 bg-purple-600 rounded-xl flex items-center justify-center">
              <Brain className="w-8 h-8 text-white" />
            </div>

            <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center">
              <Database className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

        </section>
      </div>
    </div>
  );
}
