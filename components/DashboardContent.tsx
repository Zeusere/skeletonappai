'use client'

import { useRouter } from 'next/navigation'
import { createSupabaseClient } from '@/lib/supabase/client'
import { User } from '@supabase/supabase-js'
import { LogOut, Settings, Sparkles, MessageSquare, Image, Code } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { Moon, Sun } from 'lucide-react'

interface DashboardContentProps {
  user: User
}

export default function DashboardContent({ user }: DashboardContentProps) {
  const router = useRouter()
  const supabase = createSupabaseClient()
  const { theme, toggleTheme } = useTheme()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const aiTools = [
    {
      icon: MessageSquare,
      title: 'Chat AI',
      description: 'Integrate ChatGPT, Claude, or Gemini for conversational AI',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Image,
      title: 'Image Generation',
      description: 'Create images with DALL-E, Midjourney, or Stable Diffusion',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Code,
      title: 'Code Assistant',
      description: 'AI-powered code completion and generation',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Sparkles,
      title: 'Custom AI',
      description: 'Build your own AI-powered features',
      color: 'from-orange-500 to-red-500',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg"></div>
              <div>
                <h1 className="text-xl font-bold">WhiteApp Dashboard</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Welcome back, {user.user_metadata?.full_name || user.email}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
              <button
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Settings"
              >
                <Settings size={20} />
              </button>
              <button
                onClick={handleSignOut}
                className="flex items-center space-x-2 px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
              >
                <LogOut size={20} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="card mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {user.user_metadata?.full_name?.[0] || user.email?.[0].toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-1">
                Welcome to your Dashboard! 🎉
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Start building amazing AI-powered applications
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Projects</p>
            <p className="text-3xl font-bold">0</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">API Calls</p>
            <p className="text-3xl font-bold">0</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Storage Used</p>
            <p className="text-3xl font-bold">0 MB</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Team Members</p>
            <p className="text-3xl font-bold">1</p>
          </div>
        </div>

        {/* AI Tools Section */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-6">AI Integration Ready</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aiTools.map((tool, index) => (
              <div
                key={index}
                className="card group hover:scale-105 cursor-pointer"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${tool.color} rounded-lg flex items-center justify-center mb-4`}>
                  <tool.icon className="text-white" size={24} />
                </div>
                <h4 className="text-xl font-semibold mb-2">{tool.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {tool.description}
                </p>
                <button className="btn-outline w-full">
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-between">
              <span>Create New Project</span>
              <span className="text-primary-600">→</span>
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-between">
              <span>Configure API Keys</span>
              <span className="text-primary-600">→</span>
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-between">
              <span>View Documentation</span>
              <span className="text-primary-600">→</span>
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-between">
              <span>Manage Billing</span>
              <span className="text-primary-600">→</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

