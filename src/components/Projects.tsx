import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt, FaTimes, FaCode } from 'react-icons/fa';

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string[];
  tags: string[];
  gradient: string;
  icon: string;
  github?: string;
  demo?: string;
}

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Swar-Setu',
      subtitle: 'Multimodal Multilingual AI-based Learning Disability Screening Platform',
      description: [
        'AI-driven platform to flag learning disabilities such as dyslexia and dyscalculia using speech and text-based assessments',
        'Machine learning–assisted scoring for pronunciation, reading accuracy, number recognition, and response latency',
        'Role-based dashboards for teachers, parents, and administrators with real-time monitoring and multilingual accessibility (10+ Indian languages)',
        'Advanced NLP algorithms for analyzing speech patterns and identifying potential learning challenges',
        'Comprehensive reporting system with actionable insights for educators and healthcare professionals',
      ],
      tags: ['Python', 'Machine Learning', 'NLP', 'Speech Recognition', 'Flask'],
      gradient: 'from-cyan-500 to-blue-500',
      icon: '🧠',
    },
    {
      id: 2,
      title: 'Manasthithi',
      subtitle: 'Mental Wellness & Cognitive State Analysis Platform',
      description: [
        'Mental wellness platform to track emotional patterns, stress indicators, and cognitive well-being',
        'Assessment workflows analyzing mood trends, attention variability, and early risk indicators',
        'Dashboard-style visualizations for long-term mental health tracking',
        'Machine learning models to predict stress levels and suggest personalized wellness interventions',
        'Privacy-first architecture ensuring user data security and confidentiality',
      ],
      tags: ['Python', 'Data Analysis', 'Machine Learning', 'Flask'],
      gradient: 'from-purple-500 to-pink-500',
      icon: '💜',
    },
    {
      id: 3,
      title: 'Scrollwise',
      subtitle: 'Intelligent Reading & Focus Tracking Tool',
      description: [
        'Built a productivity-focused web tool that tracks user reading behavior, scroll depth, and engagement patterns',
        'Analyzes scrolling speed, pauses, and interaction data to infer focus and reading habits',
        'Designed to encourage mindful reading and improved content consumption',
        'Provides personalized insights and recommendations for better digital wellness',
        'Lightweight browser extension with minimal performance impact',
      ],
      tags: ['JavaScript', 'Web Analytics', 'Data Analysis', 'UX Design'],
      gradient: 'from-yellow-500 to-orange-500',
      icon: '📖',
    },
  ];

  return (
    <section id="projects" className="relative py-20 px-4 overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Featured <span className="neon-text">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg">Building AI solutions that matter</p>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              onClick={() => setSelectedProject(project)}
              className="cursor-pointer group"
            >
              <div className="glass rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-400/50 transition-all duration-500 h-full relative">
                {/* Gradient header */}
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />

                {/* Project icon/emoji */}
                <div className="p-6">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {project.icon}
                  </div>

                  <h3 className="text-2xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4 line-clamp-2">{project.subtitle}</p>

                  {/* Short description */}
                  <p className="text-gray-300 mb-4 line-clamp-3 text-sm leading-relaxed">
                    {project.description[0]}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-mono bg-white/5 border border-cyan-500/30 rounded-full text-cyan-400"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-3 py-1 text-xs font-mono bg-white/5 border border-purple-500/30 rounded-full text-purple-400">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>

                  {/* View more button */}
                  <div className="flex items-center gap-2 text-cyan-400 group-hover:gap-4 transition-all duration-300">
                    <span className="text-sm font-semibold">View Details</span>
                    <FaCode className="group-hover:rotate-90 transition-transform duration-300" />
                  </div>
                </div>

                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Corner accent */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Detail Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 50 }}
                onClick={(e) => e.stopPropagation()}
                className="glass rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border-2 border-cyan-500/30 relative"
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 glass rounded-full hover:bg-red-500/20 transition-colors z-10"
                >
                  <FaTimes className="text-xl" />
                </button>

                {/* Gradient header */}
                <div className={`h-40 bg-gradient-to-r ${selectedProject.gradient} relative`}>
                  <div className="absolute inset-0 bg-black/30" />
                  <div className="absolute bottom-6 left-6 text-8xl">
                    {selectedProject.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h2 className="text-4xl font-bold mb-2 neon-text">{selectedProject.title}</h2>
                  <p className="text-xl text-gray-400 mb-6">{selectedProject.subtitle}</p>

                  <div className="space-y-4 mb-6">
                    {selectedProject.description.map((desc, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0" />
                        <p className="text-gray-300 leading-relaxed">{desc}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* All tags */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3 text-cyan-400">Tech Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-4 py-2 text-sm font-mono glass border border-cyan-500/30 rounded-lg hover:border-cyan-400 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-4">
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] transition-all duration-300"
                      >
                        <FaGithub />
                        <span>View on GitHub</span>
                      </a>
                    )}
                    {selectedProject.demo && (
                      <a
                        href={selectedProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 glass border-2 border-cyan-500/50 rounded-lg hover:border-cyan-400 transition-all duration-300"
                      >
                        <FaExternalLinkAlt />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
