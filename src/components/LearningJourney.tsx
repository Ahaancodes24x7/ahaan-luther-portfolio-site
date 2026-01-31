import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaRocket, FaLightbulb, FaBrain, FaCode } from 'react-icons/fa';

const LearningJourney = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const milestones = [
    {
      icon: FaRocket,
      title: 'Building AI-Driven Products',
      description: 'Independently developed multiple AI platforms addressing real-world challenges in education, mental wellness, and productivity',
      color: 'cyan',
      stat: '3+ Projects',
    },
    {
      icon: FaBrain,
      title: 'Applied Machine Learning',
      description: 'Implementing ML concepts through practical applications in NLP, speech recognition, and data analysis',
      color: 'purple',
      stat: 'Continuous Growth',
    },
    {
      icon: FaCode,
      title: 'Full-Stack Development',
      description: 'Building end-to-end solutions with modern tech stacks, focusing on scalability and user experience',
      color: 'pink',
      stat: '15+ Technologies',
    },
    {
      icon: FaLightbulb,
      title: 'Continuous Innovation',
      description: 'Staying ahead of the curve in data science, backend systems, and applied AI through constant learning',
      color: 'yellow',
      stat: 'Every Day',
    },
  ];

  return (
    <section id="journey" className="relative py-20 px-4 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Learning <span className="neon-text">Journey</span>
          </h2>
          <p className="text-gray-400 text-lg">Evolving through hands-on experience</p>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-cyan-500 via-purple-500 to-pink-500 hidden md:block" />

          {/* Milestones */}
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`flex items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content card */}
                <div className="flex-1">
                  <div
                    className={`glass rounded-2xl p-6 border border-white/10 hover:border-${milestone.color}-400/50 transition-all duration-300 group relative overflow-hidden`}
                  >
                    {/* Gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br from-${milestone.color}-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />

                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 rounded-xl bg-${milestone.color}-500/20 text-${milestone.color}-400`}>
                          <milestone.icon className="text-3xl" />
                        </div>
                        <span className={`px-3 py-1 text-sm font-mono bg-${milestone.color}-500/20 text-${milestone.color}-400 rounded-full`}>
                          {milestone.stat}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-300 leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>

                    {/* Corner accent */}
                    <div className={`absolute -bottom-8 -right-8 w-24 h-24 bg-${milestone.color}-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform`} />
                  </div>
                </div>

                {/* Center node */}
                <div className="hidden md:block relative">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                    className={`w-6 h-6 rounded-full bg-${milestone.color}-500 shadow-[0_0_20px_rgba(0,255,255,0.5)] pulse-glow`}
                  />
                </div>

                {/* Spacer for alignment */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Current Focus Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16"
        >
          <div className="glass rounded-2xl p-8 border-2 border-cyan-500/30 holographic relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4 neon-text text-center">
                🎯 Current Focus
              </h3>
              <p className="text-gray-300 text-center text-lg leading-relaxed max-w-3xl mx-auto">
                Diving deeper into <span className="text-cyan-400 font-semibold">advanced ML architectures</span>,{' '}
                <span className="text-purple-400 font-semibold">cloud deployment strategies</span>, and{' '}
                <span className="text-pink-400 font-semibold">scalable AI systems</span> while building solutions 
                that bridge the gap between cutting-edge research and practical applications.
              </p>

              {/* Animated progress bar */}
              <div className="mt-6 max-w-2xl mx-auto">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Journey Progress</span>
                  <span className="text-cyan-400 font-mono">Just Getting Started...</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 gradient-animate"
                    initial={{ width: '0%' }}
                    animate={inView ? { width: '30%' } : {}}
                    transition={{ duration: 2, delay: 1.2 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LearningJourney;
