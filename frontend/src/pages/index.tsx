import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { 
  ChartBarIcon, 
  UsersIcon, 
  CurrencyDollarIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline'

export default function Home() {
  const [stats, setStats] = useState({
    totalPrograms: 0,
    activePrograms: 0,
    totalBeneficiaries: 0,
    totalDistributed: 0
  })

  useEffect(() => {
    // Mock data for demonstration
    setStats({
      totalPrograms: 12,
      activePrograms: 8,
      totalBeneficiaries: 3456,
      totalDistributed: 2500000
    })
  }, [])

  const features = [
    {
      title: 'Transparent Distribution',
      description: 'Every transaction is recorded on the Stellar blockchain for complete transparency.',
      icon: GlobeAltIcon,
      color: 'bg-blue-500'
    },
    {
      title: 'Identity Verification',
      description: 'Multi-level verification system ensures aid reaches the right beneficiaries.',
      icon: ShieldCheckIcon,
      color: 'bg-green-500'
    },
    {
      title: 'Real-time Tracking',
      description: 'Monitor aid distribution in real-time with comprehensive analytics.',
      icon: ChartBarIcon,
      color: 'bg-purple-500'
    },
    {
      title: 'Multi-currency Support',
      description: 'Support for various currencies and digital assets for flexible aid delivery.',
      icon: CurrencyDollarIcon,
      color: 'bg-yellow-500'
    }
  ]

  return (
    <>
      <Head>
        <title>Social Payout Platform - Transparent Aid Distribution</title>
        <meta name="description" content="Web3 platform for transparent government and NGO aid distribution on Stellar blockchain" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
        {/* Navigation */}
        <nav className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <h1 className="text-xl font-bold gradient-text">Social Payout Platform</h1>
                </div>
                <div className="hidden md:block ml-10">
                  <div className="flex items-baseline space-x-4">
                    <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                      Dashboard
                    </Link>
                    <Link href="/programs" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                      Programs
                    </Link>
                    <Link href="/beneficiaries" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                      Beneficiaries
                    </Link>
                    <Link href="/transparency" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                      Transparency
                    </Link>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button className="btn-outline">Connect Wallet</button>
                <Link href="/login">
                  <button className="btn-primary">Sign In</button>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Transparent <span className="gradient-text">Aid Distribution</span> for Everyone
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Leveraging Stellar blockchain technology to ensure government and NGO aid reaches the right people with complete transparency and accountability.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard">
                  <button className="btn-primary text-lg px-8 py-4">
                    Get Started
                  </button>
                </Link>
                <Link href="/transparency">
                  <button className="btn-secondary text-lg px-8 py-4">
                    View Live Data
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6 card-hover">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Total Programs</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalPrograms}</p>
                </div>
                <ChartBarIcon className="h-8 w-8 text-blue-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 card-hover">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Active Programs</p>
                  <p className="text-2xl font-bold text-green-600">{stats.activePrograms}</p>
                </div>
                <ArrowTrendingUpIcon className="h-8 w-8 text-green-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 card-hover">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Beneficiaries</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalBeneficiaries.toLocaleString()}</p>
                </div>
                <UsersIcon className="h-8 w-8 text-purple-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 card-hover">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Total Distributed</p>
                  <p className="text-2xl font-bold text-gray-900">${stats.totalDistributed.toLocaleString()}</p>
                </div>
                <CurrencyDollarIcon className="h-8 w-8 text-yellow-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Features</h2>
            <p className="text-lg text-gray-600">Built with transparency and efficiency in mind</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Transform Aid Distribution?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join governments and NGOs worldwide in creating a more transparent and efficient aid distribution system.
            </p>
            <Link href="/register">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                Start Your Program
              </button>
            </Link>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Social Payout Platform</h3>
                <p className="text-gray-400">Transparent aid distribution powered by Stellar blockchain.</p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Platform</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="/dashboard" className="hover:text-white">Dashboard</Link></li>
                  <li><Link href="/programs" className="hover:text-white">Programs</Link></li>
                  <li><Link href="/beneficiaries" className="hover:text-white">Beneficiaries</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Resources</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="/docs" className="hover:text-white">Documentation</Link></li>
                  <li><Link href="/api" className="hover:text-white">API</Link></li>
                  <li><Link href="/support" className="hover:text-white">Support</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Connect</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">Twitter</a></li>
                  <li><a href="#" className="hover:text-white">Discord</a></li>
                  <li><a href="#" className="hover:text-white">GitHub</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2024 Social Payout Platform. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
