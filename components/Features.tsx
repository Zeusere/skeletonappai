import { Zap, Lock, Palette, Code, Cloud, Sparkles } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Built with Next.js 14 and optimized for performance. Your app loads in milliseconds.',
  },
  {
    icon: Lock,
    title: 'Secure Authentication',
    description: 'Complete auth system with Supabase. Email/password and Google OAuth included.',
  },
  {
    icon: Palette,
    title: 'Beautiful UI',
    description: 'Modern, minimalist design with light and dark mode. Fully customizable with Tailwind CSS.',
  },
  {
    icon: Code,
    title: 'Developer Friendly',
    description: 'TypeScript, ESLint, and best practices built-in. Clean, maintainable code.',
  },
  {
    icon: Cloud,
    title: 'Cloud Ready',
    description: 'Deploy to Vercel, Netlify, or any platform. Environment variables configured.',
  },
  {
    icon: Sparkles,
    title: 'AI Integration Ready',
    description: 'Pre-configured for OpenAI, Google AI, and Anthropic. Start building AI features immediately.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Everything You Need
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A complete toolkit to build and ship your product faster
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card group hover:scale-105"
            >
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors duration-300">
                <feature.icon className="text-primary-600 group-hover:text-white transition-colors duration-300" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

