import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiFlask,
  SiHtml5,
  SiCss3,
  SiGit,
  SiGithub,
  SiMysql,
} from 'react-icons/si';
import { FaBrain, FaDatabase, FaCode, FaRobot } from 'react-icons/fa';

const TechStack = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const techCategories = [
    {
      title: 'Languages',
      color: 'cyan',
      icon: FaCode,
      items: [
        { name: 'Python', icon: SiPython, color: '#3776AB' },
        { name: 'C++', icon: SiCplusplus, color: '#00599C' },
        { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      ],
    },
    {
      title: 'AI & Data Science',
      color: 'purple',
      icon: FaBrain,
      items: [
        { name: 'Machine Learning', icon: FaRobot, color: '#FF6F61' },
        { name: 'NLP', icon: FaBrain, color: '#00D9FF' },
        { name: 'Speech Recognition', icon: FaBrain, color: '#BB86FC' },
        { name: 'Data Analysis', icon: FaDatabase, color: '#03DAC6' },
      ],
    },
    {
      title: 'Frameworks & Backend',
      color: 'pink',
      icon: FaCode,
      items: [
        { name: 'Flask', icon: SiFlask, color: '#000000' },
      ],
    },
    {
      title: 'Web Technologies',
      color: 'yellow',
      icon: FaCode,
      items: [
        { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
        { name: 'CSS', icon: SiCss3, color: '#1572B6' },
        { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      ],
    },
    {
      title: 'Databases & Tools',
      color: 'green',
      icon: FaDatabase,
      items: [
        { name: 'SQL', icon: SiMysql, color: '#4479A1' },
        { name: 'Git', icon: SiGit, color: '#F05032' },
        { name: 'GitHub', icon: SiGithub, color: '#181717' },
      ],
    },
  ];

  return (
    <section id="tech" className="relative py-20 px-4 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Tech <span className="neon-text">Arsenal</span>
          </h2>
          <p className="text-gray-400 text-lg">Tools I use to build the future</p>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Tech Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="group"
            >
              <div className="glass rounded-2xl p-6 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 h-full relative overflow-hidden">
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br from-${category.color}-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />

                {/* Category header */}
                <div className="relative z-10 mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-3 rounded-lg bg-${category.color}-500/20 text-${category.color}-400`}>
                      <category.icon className="text-2xl" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{category.title}</h3>
                  </div>
                  <div className={`h-0.5 w-full bg-gradient-to-r from-${category.color}-500 to-transparent`} />
                </div>

                {/* Tech items */}
                <div className="relative z-10 space-y-3">
                  {category.items.map((tech, techIndex) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: categoryIndex * 0.1 + techIndex * 0.05 }}
                      whileHover={{ x: 10, scale: 1.05 }}
                      className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer border border-transparent hover:border-cyan-400/30"
                    >
                      <tech.icon
                        className="text-2xl"
                        style={{ color: tech.color }}
                      />
                      <span className="text-gray-300 font-medium">{tech.name}</span>
                      
                      {/* Animated bar */}
                      <div className="ml-auto w-16 h-1 bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: tech.color }}
                          initial={{ width: '0%' }}
                          animate={inView ? { width: '100%' } : {}}
                          transition={{ duration: 1, delay: categoryIndex * 0.1 + techIndex * 0.1 }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Corner accent */}
                <div className={`absolute -bottom-10 -right-10 w-32 h-32 bg-${category.color}-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fun tech fact banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 relative"
        >
          <div className="glass rounded-2xl p-8 border-2 border-cyan-500/30 holographic relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-purple-500/5 to-pink-500/5" />
            <div className="relative z-10 text-center">
              <p className="text-xl md:text-2xl font-mono">
                <span className="text-cyan-400">while</span>{' '}
                <span className="text-white">(</span>
                <span className="text-purple-400">alive</span>
                <span className="text-white">) {'{'}</span>
                <br />
                <span className="ml-8 text-pink-400">learn</span>
                <span className="text-white">();</span>
                <br />
                <span className="ml-8 text-yellow-400">build</span>
                <span className="text-white">();</span>
                <br />
                <span className="ml-8 text-green-400">innovate</span>
                <span className="text-white">();</span>
                <br />
                <span className="text-white">{'}'}</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
