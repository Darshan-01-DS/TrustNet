export interface Opportunity {
  id: string
  title: string
  company: string
  companyVerified: boolean
  type: 'Job' | 'Freelance' | 'Partnership'
  location: string
  budget: string
  description: string
  tags: string[]
  matchScore: number
  featured: boolean
  postedAt: string
}
