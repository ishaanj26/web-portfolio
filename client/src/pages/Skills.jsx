import { useState } from "react"
import { motion } from "framer-motion"
import { Cpu, Monitor, BrainCircuit, Code, Cog, Database, Globe, Smartphone, PenToolIcon, Server, Zap, ChevronRight, BriefcaseBusiness, Gamepad2 } from "lucide-react"
import data from "../data.json";

const iconMap = {
  Globe,
  Server,
  Smartphone,
  Code,
  Database,
  PenToolIcon,
  Monitor,
  Zap,
  Cog,
  BrainCircuit,
  Cpu,
  BriefcaseBusiness,
  Gamepad2
};

// Skill level labels

// const navigate=useNavigate()

function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState(null)

  return (
    <div className="relative flex flex-col items-center w-full pt-5 pb-16 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <motion.h1
        className="dark:text-white my-name mb-12 sm:mb-14 md:mb-16  text-3xl sm:text-4xl md:text-5xl lg:text-6xl  font-bold tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-blue-500">My</span> Skills
      </motion.h1>

     

      {/* Skill Categories Grid */}
      <div className="w-full max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {data.skillsData.map((category, index) => {
            const IconComponent = iconMap[category.icon];
            return (
              <motion.div
                key={category.category}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 h-full"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className={`h-2 bg-gradient-to-r ${category.color}`} />
                <div className="p-4 sm:p-5 md:p-6">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <div className={`p-1.5 sm:p-2 rounded-lg bg-gradient-to-r ${category.color} text-white`}>
                      {IconComponent && <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white">{category.category}</h3>
                  </div>

                  <ul className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4">
                    {category.skills
                      .slice(0, activeCategory === category.category ? category.skills.length : 4)
                      .map((skill) => (
                      <li key={skill.name} className="flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base text-gray-600 dark:text-gray-300">
                        <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
                        <span>{skill.name}</span>
                        <div className="ml-auto flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-1 sm:w-1.5 h-3 sm:h-4 rounded-sm mx-0.5 ${i < Math.floor(skill.level / 20)
                                ? `bg-gradient-to-r ${category.color}`
                                : "bg-gray-200 dark:bg-gray-700"
                                }`}
                            />
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>

                  {category.skills.length > 4 && activeCategory !== category.category && (
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">+{category.skills.length - 4} more skills</p>
                  )}
                  {category.skills.length > 4 && (
                    <button
                      type="button"
                      aria-expanded={activeCategory === category.category}
                      className={`mt-3 sm:mt-4 text-xs sm:text-sm font-medium bg-gradient-to-r ${category.color} bg-clip-text text-transparent transition duration-200 hover:scale-105 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500`}
                      onClick={() => {
                        setActiveCategory(activeCategory === category.category ? null : category.category)
                      }}
                    >
                      {activeCategory === category.category
                        ? `Show fewer ${category.category} skills`
                        : `View all ${category.category} skills`}
                    </button>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

    
    </div>
  )
}

export default SkillsPage