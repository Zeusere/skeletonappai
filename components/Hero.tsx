import Link from 'next/link'
import { Sparkles, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-8 animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 px-4 py-2 rounded-full text-sm font-medium">
            <Sparkles size={16} />
            <span>Build faster with AI-ready skeleton</span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Build Modern Apps
            <br />
            <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
              In Minutes
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A complete web application skeleton with authentication, AI integration, 
            and beautiful UI. Start building your next project today.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/signup" className="btn-primary flex items-center space-x-2">
              <span>Get Started Free</span>
              <ArrowRight size={20} />
            </Link>
            <Link href="#features" className="btn-outline">
              Learn More
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto">
            <div>
              <p className="text-3xl font-bold text-primary-600">10+</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Components</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary-600">99%</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Uptime</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary-600">24/7</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

