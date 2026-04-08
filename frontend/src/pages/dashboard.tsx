import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { 
  ChartBarIcon, 
  UsersIcon, 
  CurrencyDollarIcon,
  DocumentTextIcon,
  ClockIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalPrograms: 0,
    activePrograms: 0,
    totalBeneficiaries: 0,
    totalDistributed: 0,
    pendingVerifications: 0,
    recentTransactions: []
  })

  const [programs, setPrograms] = useState([])

  useEffect(() => {
    // Mock data for demonstration
    setStats({
      totalPrograms: 12,
      activePrograms: 8,
      totalBeneficiaries: 3456,
      totalDistributed: 2500000,
      pendingVerifications: 23,
      recentTransactions: [
        { id: 1, type: 'distribution', amount: 500, beneficiary: 'John Doe', time: '2 hours ago' },
        { id: 2, type: 'allocation', amount: 10000, program: 'Food Relief', time: '4 hours ago' },
        { id: 3, type: 'distribution', amount: 750, beneficiary: 'Jane Smith', time: '6 hours ago' }
      ]
    })

    setPrograms([
      { id: 1, title: 'Emergency Food Relief', status: 'active', distributed: 250000, budget: 1000000 },
      { id: 2, title: 'Medical Aid Program', status: 'active', distributed: 180000, budget: 500000 },
      { id: 3, title: 'Education Support', status: 'pending', distributed: 0, budget: 300000 }
    ])
  }, [])

  return (
    <>
      <Head>
        <title>Dashboard - Social Payout Platform</title>
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <Link href="/" className="text-xl font-bold gradient-text">
                  Social Payout Platform
                </Link>
                <div className="hidden md:block ml-10">
                  <div className="flex items-baseline space-x-4">
                    <Link href="/dashboard" className="text-blue-600 px-3 py-2 rounded-md text-sm font-medium bg-blue-50">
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
                <button className="btn-outline">Connected Wallet</button>
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                  A
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-2">Overview of your aid distribution programs and activities</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <ChartBarIcon className="h-8 w-8 text-blue-500" />
                <span className="text-sm text-gray-500">Total</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{stats.totalPrograms}</h3>
              <p className="text-gray-600 text-sm">Programs</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <CheckCircleIcon className="h-8 w-8 text-green-500" />
                <span className="text-sm text-gray-500">Active</span>
              </div>
              <h3 className="text-2xl font-bold text-green-600">{stats.activePrograms}</h3>
              <p className="text-gray-600 text-sm">Programs Running</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <UsersIcon className="h-8 w-8 text-purple-500" />
                <span className="text-sm text-gray-500">Total</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{stats.totalBeneficiaries.toLocaleString()}</h3>
              <p className="text-gray-600 text-sm">Beneficiaries</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <CurrencyDollarIcon className="h-8 w-8 text-yellow-500" />
                <span className="text-sm text-gray-500">Distributed</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">${stats.totalDistributed.toLocaleString()}</h3>
              <p className="text-gray-600 text-sm">Total Amount</p>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Programs Section */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">Active Programs</h2>
                    <Link href="/programs">
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        View All
                      </button>
                    </Link>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {programs.map((program) => (
                      <div key={program.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{program.title}</h3>
                          <div className="mt-1 flex items-center space-x-4">
                            <span className={`status-${program.status}`}>
                              {program.status}
                            </span>
                            <span className="text-sm text-gray-500">
                              ${program.distributed.toLocaleString()} / ${program.budget.toLocaleString()}
                            </span>
                          </div>
                          <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${(program.distributed / program.budget) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                        <div className="ml-4">
                          <button className="text-blue-600 hover:text-blue-700">
                            <DocumentTextIcon className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
                    <ClockIcon className="h-5 w-5 text-gray-400" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {stats.recentTransactions.map((transaction) => (
                      <div key={transaction.id} className="flex items-start space-x-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          transaction.type === 'distribution' ? 'bg-green-500' : 'bg-blue-500'
                        }`}></div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900">
                            {transaction.type === 'distribution' 
                              ? `Distributed $${transaction.amount} to ${transaction.beneficiary}`
                              : `Allocated $${transaction.amount} to ${transaction.program}`
                            }
                          </p>
                          <p className="text-xs text-gray-500">{transaction.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {stats.pendingVerifications > 0 && (
                    <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="flex items-center space-x-2">
                        <ClockIcon className="h-5 w-5 text-yellow-600" />
                        <span className="text-sm text-yellow-800">
                          {stats.pendingVerifications} pending verifications
                        </span>
                      </div>
                      <Link href="/verifications">
                        <button className="mt-2 text-yellow-700 hover:text-yellow-800 text-sm font-medium">
                          Review Now
                        </button>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Link href="/programs/create">
                  <button className="w-full p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors">
                    <DocumentTextIcon className="h-6 w-6 mb-2" />
                    <p className="text-sm font-medium">Create Program</p>
                  </button>
                </Link>
                <Link href="/beneficiaries/register">
                  <button className="w-full p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors">
                    <UsersIcon className="h-6 w-6 mb-2" />
                    <p className="text-sm font-medium">Register Beneficiary</p>
                  </button>
                </Link>
                <Link href="/distribute">
                  <button className="w-full p-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors">
                    <CurrencyDollarIcon className="h-6 w-6 mb-2" />
                    <p className="text-sm font-medium">Distribute Aid</p>
                  </button>
                </Link>
                <Link href="/transparency">
                  <button className="w-full p-4 bg-yellow-50 text-yellow-700 rounded-lg hover:bg-yellow-100 transition-colors">
                    <ChartBarIcon className="h-6 w-6 mb-2" />
                    <p className="text-sm font-medium">View Reports</p>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
