'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Navbar from '@/app/components/Navbar'
import StatusBadge from '@/app/components/StatusBadge'

interface ProjectDetail {
  id: string
  projectName: string
  projectType: string
  description: string
  status: string
  paymentStatus: string
  estimatedValue: number
  actualValue: number
  paymentAmountPaid: number
  contractDate: string
  startDate: string
  estimatedCompletionDate: string
  client: {
    id: string
    companyName: string
    contactPerson: string
    email: string
    phone: string
  }
  salesPerson: {
    id: string
    name: string
    email: string
  }
  assignedDevelopers: Array<{
    id: string
    name: string
    email: string
  }>
  requirements: Array<{
    id: string
    description: string
    priority: string
    status: string
    createdBy: {
      name: string
    }
    createdAt: string
  }>
  payments: Array<{
    id: string
    amount: number
    paymentDate: string
    paymentMethod: string
    notes: string
    recordedBy: {
      name: string
    }
  }>
  demos: Array<{
    id: string
    demoDate: string
    demoNotes: string
    feedback: string
    attendees: string[]
    conductor: {
      name: string
    }
  }>
  activities: Array<{
    id: string
    activityType: string
    description: string
    user: {
      name: string
    }
    createdAt: string
  }>
}

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [project, setProject] = useState<ProjectDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    if (params.id) {
      fetchProject()
    }
  }, [params.id])

  const fetchProject = async () => {
    try {
      const response = await fetch(`/api/projects/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setProject(data)
      } else {
        console.error('Project not found')
        router.push('/projects')
      }
      setLoading(false)
    } catch (error) {
      console.error('Error fetching project:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="text-lg text-gray-600">Loading...</div>
        </div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="text-lg text-gray-600">Project not found</div>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'requirements', label: `Requirements (${project.requirements.length})` },
    { id: 'payments', label: `Payments (${project.payments.length})` },
    { id: 'demos', label: `Demos (${project.demos.length})` },
    { id: 'activity', label: 'Activity' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900">
              {project.projectName}
            </h1>
            <button
              onClick={() => router.push('/projects')}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Back to Projects
            </button>
          </div>
          <div className="flex items-center space-x-4">
            <StatusBadge status={project.status as any} type="project" />
            <StatusBadge status={project.paymentStatus as any} type="payment" />
            <span className="text-sm text-gray-500">
              Type: {project.projectType.replace(/_/g, ' ')}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Project Details */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Project Details
              </h2>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Description</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {project.description || 'No description'}
                  </dd>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">
                      Estimated Value
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      ${Number(project.estimatedValue || 0).toLocaleString()}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Amount Paid</dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      ${Number(project.paymentAmountPaid || 0).toLocaleString()}
                    </dd>
                  </div>
                </div>
                {project.contractDate && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500">
                      Contract Date
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {new Date(project.contractDate).toLocaleDateString()}
                    </dd>
                  </div>
                )}
                {project.startDate && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Start Date</dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {new Date(project.startDate).toLocaleDateString()}
                    </dd>
                  </div>
                )}
                {project.estimatedCompletionDate && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500">
                      Est. Completion
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {new Date(project.estimatedCompletionDate).toLocaleDateString()}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Client & Team */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Client Information
                </h2>
                <dl className="space-y-3">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Company</dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {project.client.companyName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Contact</dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {project.client.contactPerson}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Email</dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      <a
                        href={`mailto:${project.client.email}`}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        {project.client.email}
                      </a>
                    </dd>
                  </div>
                  {project.client.phone && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Phone</dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {project.client.phone}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Team</h2>
                <dl className="space-y-3">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">
                      Sales Person
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {project.salesPerson.name}
                      <div className="text-xs text-gray-500">
                        {project.salesPerson.email}
                      </div>
                    </dd>
                  </div>
                  {project.assignedDevelopers.length > 0 && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">
                        Developers
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {project.assignedDevelopers.map((dev) => (
                          <div key={dev.id} className="mb-1">
                            {dev.name}
                            <div className="text-xs text-gray-500">{dev.email}</div>
                          </div>
                        ))}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'requirements' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Requirements
              </h2>
              {project.requirements.length === 0 ? (
                <p className="text-gray-500">No requirements yet</p>
              ) : (
                <div className="space-y-4">
                  {project.requirements.map((req) => (
                    <div key={req.id} className="border-l-4 border-blue-500 pl-4 py-2">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-sm text-gray-900">{req.description}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <span
                              className={`px-2 py-1 text-xs rounded ${
                                req.priority === 'critical'
                                  ? 'bg-red-100 text-red-800'
                                  : req.priority === 'high'
                                  ? 'bg-orange-100 text-orange-800'
                                  : req.priority === 'medium'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}
                            >
                              {req.priority}
                            </span>
                            <span
                              className={`px-2 py-1 text-xs rounded ${
                                req.status === 'completed'
                                  ? 'bg-green-100 text-green-800'
                                  : req.status === 'in_progress'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}
                            >
                              {req.status.replace('_', ' ')}
                            </span>
                          </div>
                        </div>
                        <div className="text-xs text-gray-500 ml-4">
                          {req.createdBy.name}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Payments</h2>
              {project.payments.length === 0 ? (
                <p className="text-gray-500">No payments recorded</p>
              ) : (
                <div className="space-y-4">
                  {project.payments.map((payment) => (
                    <div
                      key={payment.id}
                      className="border rounded-lg p-4 hover:bg-gray-50"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-lg font-semibold text-gray-900">
                            ${Number(payment.amount).toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-500 mt-1">
                            {new Date(payment.paymentDate).toLocaleDateString()}
                            {payment.paymentMethod && ` • ${payment.paymentMethod}`}
                          </div>
                          {payment.notes && (
                            <p className="text-sm text-gray-600 mt-2">
                              {payment.notes}
                            </p>
                          )}
                        </div>
                        <div className="text-xs text-gray-500">
                          Recorded by {payment.recordedBy.name}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'demos' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Demos</h2>
              {project.demos.length === 0 ? (
                <p className="text-gray-500">No demos conducted</p>
              ) : (
                <div className="space-y-4">
                  {project.demos.map((demo) => (
                    <div
                      key={demo.id}
                      className="border rounded-lg p-4 hover:bg-gray-50"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium text-gray-900">
                          {new Date(demo.demoDate).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-gray-500">
                          By {demo.conductor.name}
                        </div>
                      </div>
                      {demo.demoNotes && (
                        <div className="mb-2">
                          <div className="text-xs font-medium text-gray-500 mb-1">
                            Notes:
                          </div>
                          <p className="text-sm text-gray-700">{demo.demoNotes}</p>
                        </div>
                      )}
                      {demo.feedback && (
                        <div className="mb-2">
                          <div className="text-xs font-medium text-gray-500 mb-1">
                            Feedback:
                          </div>
                          <p className="text-sm text-gray-700">{demo.feedback}</p>
                        </div>
                      )}
                      {demo.attendees.length > 0 && (
                        <div className="text-xs text-gray-500">
                          Attendees: {demo.attendees.join(', ')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Activity Log
              </h2>
              {project.activities.length === 0 ? (
                <p className="text-gray-500">No activity yet</p>
              ) : (
                <div className="space-y-3">
                  {project.activities.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-blue-600 rounded-full" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900">
                          {activity.description}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {activity.user.name} •{' '}
                          {new Date(activity.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
