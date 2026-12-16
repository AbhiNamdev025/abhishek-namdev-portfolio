export type MgnScreen = "cover" | "feed" | "detail" | "stats" | "video" | "screenshot"

export type MgnDoodle =
  | "guitar"
  | "dumbbell"
  | "music"
  | "plane"
  | "coffee"
  | "camera"
  | "plant"
  | "book"
  | "headphones"
  | "globe"
  | "cat"
  | "pencil"
  | "mountain"
  | "heart"

export type MgnProject = {
  name: string
  tagline?: string
  kind?: string
  year?: string
  summary: string
  challenge?: string
  note?: string
  stats?: { value: number; decimals?: number; suffix?: string; label: string }[]
  images: string[]
  videos?: string[]
  screens?: MgnScreen[]
  accent?: string
  tone?: "paper" | "night"
  tag?: string
  href?: string
  hrefLabel?: string
  layout?: "phones" | "single" | "desktop" | "links"
  profileLinks?: MgnLink[]
  desktopImage?: string
  cropTop?: number
}

export type MgnTool = { name: string; mark: string; bg: string; fg: string; note?: string }
export type MgnEducation = { title: string; place?: string; period?: string; circled?: boolean }
export type MgnLanguage = { name: string; level: string; value: number }
export type MgnFact = { doodle: MgnDoodle; text: string }
export type MgnLink = { label: string; href: string }
export type MgnSection = "cover" | "hello" | "education" | "skills" | "projects" | "cases" | "facts" | "thanks"

export type PortfolioProps = {
  name?: string
  role?: string
  year?: string
  location?: string
  title?: string
  docLabel?: string
  portrait?: string
  traits?: string[]
  greeting?: string
  bio?: string
  educationIntro?: string
  education?: MgnEducation[]
  experience?: MgnEducation[]
  cvUrl?: string | null
  cvNote?: string
  languages?: MgnLanguage[]
  tools?: MgnTool[]
  toolNote?: string
  skillsIntro?: string
  skills?: string[]
  books?: { title: string; color: string }[]
  booksNote?: string
  projectsNote?: string
  projects?: MgnProject[]
  facts?: MgnFact[]
  factsNote?: string
  thanks?: string
  email?: string
  emailHref?: string
  whatsapp?: string
  links?: MgnLink[]
  letter?: string
  signature?: string
  sections?: MgnSection[]
  colors?: { paper?: string; night?: string; ink?: string; pen?: string }
  fonts?: { href?: string | null; display?: string; hand?: string; body?: string }
  inkTrail?: boolean
  height?: string
  className?: string
}
