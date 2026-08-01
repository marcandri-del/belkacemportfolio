import React, { useState, useEffect, forwardRef } from "react"
import { motion, useMotionValue } from "motion/react"
import { Github, Linkedin, Mail, MapPin, BookOpen, Palette, Rocket } from "lucide-react"
import { cn } from "../lib/utils"
import { Button } from "./ui/button"
import { Card } from "./ui/card"
import { useLanguage } from '../contexts/LanguageContext';

interface CardStickyProps extends React.HTMLAttributes<HTMLDivElement> {
  index: number
  incrementY?: number
  incrementZ?: number
}

const ContainerScroll = forwardRef<
  HTMLDivElement,
  React.HTMLProps<HTMLDivElement>
>(({ children, className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("relative w-full", className)}
      style={{ perspective: "1000px", ...props.style }}
      {...props}
    >
      {children}
    </div>
  )
})
ContainerScroll.displayName = "ContainerScroll"

const CardSticky = forwardRef<HTMLDivElement, CardStickyProps>(
  (
    {
      index,
      incrementY = 10,
      incrementZ = 10,
      children,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const y = index * incrementY
    const z = index * incrementZ

    return (
      <motion.div
        ref={ref}
        layout="position"
        style={{
          top: y,
          z,
          backfaceVisibility: "hidden",
          ...style,
        }}
        className={cn("sticky", className)}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)

CardSticky.displayName = "CardSticky"

function getRandomNumberInRange(min: number, max: number): number {
  if (min >= max) {
    throw new Error("Min value should be less than max value")
  }
  return Math.random() * (max - min) + min
}

type Direction = "left" | "right"

interface PhotoProps {
  src: string
  alt: string
  className?: string
  direction?: Direction
  width: number
  height: number
}

const Photo = ({
  src,
  alt,
  className,
  direction = "left",
  width,
  height,
}: PhotoProps) => {
  const [rotation, setRotation] = useState<number>(0)
  const x = useMotionValue(200)
  const y = useMotionValue(200)

  useEffect(() => {
    const randomRotation =
      getRandomNumberInRange(1, 4) * (direction === "left" ? -1 : 1)
    setRotation(randomRotation)
  }, [direction])

  function handleMouse(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    x.set(event.clientX - rect.left)
    y.set(event.clientY - rect.top)
  }

  const resetMouse = () => {
    x.set(200)
    y.set(200)
  }

  return (
    <motion.div
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      whileTap={{ scale: 1.2, zIndex: 9999 }}
      whileHover={{
        scale: 1.1,
        rotateZ: 2 * (direction === "left" ? -1 : 1),
        zIndex: 9999,
      }}
      whileDrag={{
        scale: 1.1,
        zIndex: 9999,
      }}
      initial={{ rotate: 0 }}
      animate={{ rotate: rotation }}
      style={{
        width,
        height,
        perspective: 400,
        transform: `rotate(0deg) rotateX(0deg) rotateY(0deg)`,
        zIndex: 1,
        WebkitTouchCallout: "none",
        WebkitUserSelect: "none",
        userSelect: "none",
        touchAction: "none",
      }}
      className={cn(
        className,
        "relative mx-auto shrink-0 cursor-grab active:cursor-grabbing"
      )}
      onMouseMove={handleMouse}
      onMouseLeave={resetMouse}
      draggable={false}
      tabIndex={0}
    >
      <div className="relative h-full w-full overflow-hidden rounded-3xl shadow-lg border border-gray-200 dark:border-slate-700">
        <img
          className="size-full object-cover pointer-events-none"
          src={src}
          alt={alt}
          draggable={false}
          referrerPolicy="no-referrer"
        />
      </div>
    </motion.div>
  )
}

const SKILLS = [
  {
    id: "skill-1",
    title: "Legal Guidance",
    description: "Simplifying complex legal concepts to make them accessible and easy to understand for students and beginners.",
    icon: BookOpen,
  },
  {
    id: "skill-2",
    title: "Content Creation",
    description: "Creating engaging digital content, articles, and resources that bridge the gap between traditional law and modern technology.",
    icon: Palette,
  },
  {
    id: "skill-3",
    title: "Legal Tech Strategy",
    description: "Exploring and implementing innovative digital solutions to transform legal education and practice in the Arab world.",
    icon: Rocket,
  },
]

const JOURNEY = [
  {
    id: "journey-1",
    year: "2024",
    title: "Founder & Creator",
    company: "Tech4law Club",
    description: "Launched a digital platform dedicated to connecting legal knowledge with modern technology, providing resources and guidance for law students.",
  },
  {
    id: "journey-2",
    year: "2023",
    title: "Legal Tech Enthusiast",
    company: "Independent Research",
    description: "Began exploring the intersection of law and technology, focusing on how digital tools can improve legal accessibility and education.",
  },
  {
    id: "journey-3",
    year: "2022",
    title: "Law Student",
    company: "University of Djelfa",
    description: "Started my academic journey in law, developing a strong foundation in legal principles and a passion for modernizing the field.",
  },
]

export default function About() {
  const [isVisible, setIsVisible] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const { dir } = useLanguage()

  useEffect(() => {
    const visibilityTimer = setTimeout(() => {
      setIsVisible(true)
    }, 500)

    const animationTimer = setTimeout(() => {
      setIsLoaded(true)
    }, 900)

    return () => {
      clearTimeout(visibilityTimer)
      clearTimeout(animationTimer)
    }
  }, [])

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const photoVariants = {
    hidden: () => ({
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
    }),
    visible: (custom: { x: string; y: string; order: number }) => ({
      x: custom.x,
      y: custom.y,
      rotate: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 12,
        mass: 1,
        delay: custom.order * 0.15,
      },
    }),
  }

  const photos = [
    {
      id: 1,
      order: 0,
      x: dir === 'rtl' ? "320px" : "-320px",
      y: "15px",
      zIndex: 50,
      direction: "left" as Direction,
      src: "https://picsum.photos/seed/law/400/400",
      alt: "Legal books and scales of justice",
    },
    {
      id: 2,
      order: 1,
      x: dir === 'rtl' ? "160px" : "-160px",
      y: "32px",
      zIndex: 40,
      direction: "left" as Direction,
      src: "https://picsum.photos/seed/technology/400/400",
      alt: "Modern technology and coding",
    },
    {
      id: 3,
      order: 2,
      x: "0px",
      y: "8px",
      zIndex: 30,
      direction: "right" as Direction,
      src: "https://picsum.photos/seed/random/400/400",
      alt: "Random Picture",
    },
    {
      id: 4,
      order: 3,
      x: dir === 'rtl' ? "-160px" : "160px",
      y: "22px",
      zIndex: 20,
      direction: "right" as Direction,
      src: "https://picsum.photos/seed/justice/400/400",
      alt: "Courthouse and legal architecture",
    },
    {
      id: 5,
      order: 4,
      x: dir === 'rtl' ? "-320px" : "320px",
      y: "44px",
      zIndex: 10,
      direction: "left" as Direction,
      src: "https://picsum.photos/seed/innovation/400/400",
      alt: "Innovation and digital strategy",
    },
  ]

  return (
    <div id="about" className="min-h-screen bg-gray-50 dark:bg-[#020249] transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-500/5 via-transparent to-primary-900/5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="max-w-7xl mx-auto relative z-10 px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mb-8 inline-block"
            >
              <div className="relative size-32 rounded-full bg-gradient-to-br from-primary-400 to-primary-900 p-1 shadow-xl">
                <div className="size-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center overflow-hidden">
                  <img 
                    src="/cropped_circle_image.png" 
                    alt="Belkacem Hireche" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 bg-gradient-to-r from-gray-900 via-primary-700 to-gray-900 dark:from-white dark:via-primary-400 dark:to-white bg-clip-text text-transparent">
              Hi, I'm Belkacem Hireche
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-4">
              Law Student & Legal Tech Enthusiast
            </p>
            <div className="flex items-center justify-center gap-2 text-gray-500 dark:text-gray-400 mb-8">
              <MapPin className="size-4" />
              <span>Djelfa, Algeria</span>
            </div>
            <div className="flex items-center justify-center gap-4">
              <Button variant="default" size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                <Mail className="mr-2 size-4" />
                Get in Touch
              </Button>
              <Button variant="outline" size="lg" onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}>
                View Work
              </Button>
            </div>
            <div className="flex items-center justify-center gap-6 mt-8">
              <a href="https://www.linkedin.com/in/belkacem-hireche-116774359" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                <Linkedin className="size-6" />
              </a>
              <a href="mailto:belkacemhirech251@gmail.com" className="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                <Mail className="size-6" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative">
            <div className="absolute inset-0 max-md:hidden top-[200px] -z-10 h-[300px] w-full bg-transparent bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
            <p className="lg:text-md my-2 text-center text-xs font-light uppercase tracking-widest text-primary-600 dark:text-primary-400">
              A Journey Through My Work
            </p>
            <h3 className="z-20 mx-auto max-w-2xl justify-center bg-gradient-to-r from-gray-900 via-primary-700 to-gray-900 dark:from-white dark:via-primary-400 dark:to-white bg-clip-text py-3 text-center text-4xl text-transparent md:text-7xl font-serif font-bold">
              My Creative <span className="text-primary-600 dark:text-primary-400">Journey</span>
            </h3>
            <div className="relative mb-8 h-[350px] w-full items-center justify-center lg:flex mt-12">
              <motion.div
                className="relative mx-auto flex w-full max-w-7xl justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: isVisible ? 1 : 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <motion.div
                  className="relative flex w-full justify-center"
                  variants={containerVariants}
                  initial="hidden"
                  animate={isLoaded ? "visible" : "hidden"}
                >
                  <div className="relative h-[220px] w-[220px]">
                    {[...photos].reverse().map((photo) => (
                      <motion.div
                        key={photo.id}
                        className="absolute left-0 top-0"
                        style={{ zIndex: photo.zIndex }}
                        variants={photoVariants}
                        custom={{
                          x: photo.x,
                          y: photo.y,
                          order: photo.order,
                        }}
                      >
                        <Photo
                          width={220}
                          height={220}
                          src={photo.src}
                          alt={photo.alt}
                          direction={photo.direction}
                        />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 bg-gray-50 dark:bg-[#020249]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h5 className="text-xs uppercase tracking-widest text-primary-600 dark:text-primary-400 mb-4 font-bold">
              What I Do
            </h5>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-gray-900 dark:text-white">
              My <span className="text-primary-600 dark:text-primary-400">Expertise</span>
            </h2>
            <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300 text-lg">
              I specialize in bridging the gap between traditional legal education and modern technology.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {SKILLS.map((skill, index) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 h-full hover:shadow-xl transition-all duration-300 border-gray-200 dark:border-slate-800 hover:border-primary-200 dark:hover:border-primary-800/50 bg-white dark:bg-slate-900 group">
                  <div className="mb-6 inline-block p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 group-hover:bg-primary-100 dark:group-hover:bg-primary-900/40 transition-colors">
                    <skill.icon className="size-8 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{skill.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{skill.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 md:gap-8 xl:gap-12">
            <div className="left-0 top-0 md:sticky md:h-svh md:py-12">
              <h5 className="text-xs uppercase tracking-widest text-primary-600 dark:text-primary-400 font-bold">
                My Journey
              </h5>
              <h2 className="mb-6 mt-4 text-4xl md:text-5xl font-serif font-bold tracking-tight text-gray-900 dark:text-white">
                Building a <span className="text-primary-600 dark:text-primary-400">Path</span> in Legal Tech
              </h2>
              <p className="max-w-prose text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                From my early days learning law to founding a digital platform,
                my journey has been filled with continuous learning and a drive to innovate.
                Here's a glimpse into my path.
              </p>
            </div>
            <ContainerScroll className="min-h-[300vh] space-y-8 py-12">
              {JOURNEY.map((item, index) => (
                <CardSticky
                  key={item.id}
                  index={index + 2}
                  className="rounded-3xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-8 shadow-xl"
                >
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        {item.title}
                      </h2>
                      <p className="text-primary-600 dark:text-primary-400 font-medium mt-1">{item.company}</p>
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-gray-300 dark:text-slate-600">
                      {item.year}
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{item.description}</p>
                </CardSticky>
              ))}
            </ContainerScroll>
          </div>
        </div>
      </section>
    </div>
  )
}
