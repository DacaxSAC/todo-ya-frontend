// User domain types
export const UserRole = {
  ADMIN: 'admin',
  USER: 'user',
  PROVIDER: 'provider'
}

export const UserStatus = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  SUSPENDED: 'suspended'
}

// User entity type definition
export const createUser = ({
  id,
  name,
  email,
  role = UserRole.USER,
  status = UserStatus.ACTIVE,
  avatar = null,
  createdAt = new Date(),
  updatedAt = new Date()
}) => ({
  id,
  name,
  email,
  role,
  status,
  avatar,
  createdAt,
  updatedAt
})