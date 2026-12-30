import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import  Header  from "./Components/Header"
import  Hero  from './Components/Hero';
import  ProjectsSection  from './Components/ProjectsSection';
import  BlogSection  from './Components/BlogSection';
import  ProjectsList  from './Components/ProjectsList';
import  ProjectCaseStudy  from './Components/ProjectCaseStudy';
import  BlogList  from './Components/BlogList';
import  BlogPost  from './Components/BlogPost';
import  Footer  from './Components/Footer';
import About from './Components/About'

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <Routes>
          <Route path="/" element={
            <main>
              <Hero />
              <ProjectsSection />
              <BlogSection />
            </main>
          } />
          <Route path="/projects" element={<ProjectsList />} />
          <Route path="/projects/:id" element={<ProjectCaseStudy />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}


