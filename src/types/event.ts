export interface Event {
  id: string
  title: string
  category: string
  date: string
  location: string
  organizer: string
  organizerVerified: boolean
  organizerTrustScore: number
  price: number
  attendees: number
  maxAttendees: number
  description: string
  banner: string
  escrow: boolean
}
