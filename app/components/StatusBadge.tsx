import { ProjectStatus, PaymentStatus } from '@prisma/client'

interface StatusBadgeProps {
  status: ProjectStatus | PaymentStatus
  type: 'project' | 'payment'
}

export default function StatusBadge({ status, type }: StatusBadgeProps) {
  const getStatusColor = () => {
    if (type === 'project') {
      const projectStatus = status as ProjectStatus
      switch (projectStatus) {
        case 'reaching_out':
          return 'bg-gray-100 text-gray-800'
        case 'discussion':
          return 'bg-blue-100 text-blue-800'
        case 'contract_pending':
          return 'bg-yellow-100 text-yellow-800'
        case 'contract_signed':
          return 'bg-green-100 text-green-800'
        case 'in_progress':
          return 'bg-purple-100 text-purple-800'
        case 'demo':
          return 'bg-indigo-100 text-indigo-800'
        case 'closed':
          return 'bg-green-200 text-green-900'
        case 'cancelled':
          return 'bg-red-100 text-red-800'
        default:
          return 'bg-gray-100 text-gray-800'
      }
    } else {
      const paymentStatus = status as PaymentStatus
      switch (paymentStatus) {
        case 'pending':
          return 'bg-red-100 text-red-800'
        case 'partial':
          return 'bg-yellow-100 text-yellow-800'
        case 'paid':
          return 'bg-green-100 text-green-800'
        default:
          return 'bg-gray-100 text-gray-800'
      }
    }
  }

  const formatStatus = (status: string) => {
    return status
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  return (
    <span
      className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor()}`}
    >
      {formatStatus(status)}
    </span>
  )
}
