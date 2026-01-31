import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBrain, FaCode, FaRocket, FaLightbulb } from 'react-icons/fa';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const stats = [
    { icon: FaRocket, label: 'AI Projects', value: '3+', color: 'cyan' },
    { icon: FaCode, label: 'Technologies', value: '15+', color: 'purple' },
    { icon: FaBrain, label: 'Focus Areas', value: '3', color: 'pink' },
    { icon: FaLightbulb, label: 'Innovations', value: '∞', color: 'yellow' },
  ];

  return (
    <section id="about" className="relative py-20 px-4 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            About <span className="neon-text">Me</span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6 text-gray-300 leading-relaxed">
              <p className="text-lg">
                I'm a <span className="text-cyan-400 font-semibold">first-year B.Tech student</span> specializing in{' '}
                <span className="text-purple-400 font-semibold">Data Science and Artificial Intelligence</span>, 
                with hands-on experience building AI-driven platforms across{' '}
                <span className="text-pink-400">education</span>,{' '}
                <span className="text-yellow-400">mental wellness</span>, and{' '}
                <span className="text-green-400">productivity</span> domains.
              </p>

              <p className="text-lg">
                With a strong foundation in <span className="text-cyan-400 font-mono">Python</span>,{' '}
                <span className="text-purple-400">machine learning</span>,{' '}
                <span className="text-pink-400">NLP</span>,{' '}
                <span className="text-yellow-400">speech recognition</span>, and{' '}
                <span className="text-green-400">backend development</span>, I'm passionate about 
                building <span className="neon-text font-semibold">scalable, real-world AI solutions</span> that 
                make a tangible impact.
              </p>

              <p className="text-lg">
                My approach combines <span className="text-cyan-400">technical rigor</span> with{' '}
                <span className="text-purple-400">user-centric design</span>, ensuring that the solutions 
                I build are not just powerful but also accessible and intuitive.
              </p>

              <motion.div
                className="pt-4"
                whileHover={{ scale: 1.05 }}
              >
                <a
                  href="#contact"
                  className="inline-block px-6 py-3 glass rounded-lg border-2 border-cyan-500/50 hover:border-cyan-400 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]"
                >
                  Let's Connect <span className="ml-2">→</span>
                </a>
              </motion.div>
            </div>
          </motion.div>

          {/* Right side - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="glass p-6 rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all duration-300 group relative overflow-hidden"
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br from-${stat.color}-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
                
                <div className="relative z-10">
                  <stat.icon className={`text-4xl text-${stat.color}-400 mb-3`} />
                  <div className={`text-3xl font-bold text-${stat.color}-400 mb-1`}>{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>

                {/* Animated corner accent */}
                <div className={`absolute top-0 right-0 w-16 h-16 bg-${stat.color}-500/20 blur-xl group-hover:scale-150 transition-transform`} />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Terminal-style easter egg */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 glass p-6 rounded-xl border border-cyan-500/30 font-mono text-sm"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="ml-2 text-gray-400">~/ahaan-luther</span>
          </div>
          <div className="space-y-2">
            <div>
              <span className="text-cyan-400">$</span>{' '}
              <span className="text-gray-300">cat mission.txt</span>
            </div>
            <div className="text-purple-400 pl-4">
              "Transforming ideas into intelligent solutions, one line of code at a time."
            </div>
            <div>
              <span className="text-cyan-400">$</span>{' '}
              <span className="animate-pulse">_</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
