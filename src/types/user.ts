export interface User {
  id: string
  name: string
  username: string
  email?: string
  role: string
  company: string
  city: string
  trustScore: number
  verified: boolean
  avatar?: string
  bio?: string
  connections: number
  endorsements: number
}
