// Service domain types
export const ServiceCategory = {
  CLEANING: 'cleaning',
  PLUMBING: 'plumbing',
  ELECTRICAL: 'electrical',
  GARDENING: 'gardening',
  PAINTING: 'painting',
  CARPENTRY: 'carpentry',
  OTHER: 'other'
}

export const ServiceStatus = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  PENDING: 'pending'
}

// Service entity type definition
export const createService = ({
  id,
  name,
  description,
  category = ServiceCategory.OTHER,
  status = ServiceStatus.ACTIVE,
  price,
  duration, // in minutes
  providerId,
  providerName,
  rating = 0,
  reviewCount = 0,
  createdAt = new Date(),
  updatedAt = new Date()
}) => ({
  id,
  name,
  description,
  category,
  status,
  price,
  duration,
  providerId,
  providerName,
  rating,
  reviewCount,
  createdAt,
  updatedAt
})