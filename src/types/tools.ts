export type ToolId = 'sns' | 'reviews' | 'sales' | 'hpb' | 'recruit'

export interface ToolMeta {
  id: ToolId
  title: string
  description: string
  icon: string
  href: string
}

// SNS投稿作成
export interface SnsInput {
  postType: string
  theme: string
  target: string
  message: string
  storeName: string
  tone: string
}
export interface SnsOutput {
  body: string
  hook: string
  hashtags: string[]
  imageText: string
}

// 口コミ分析
export interface ReviewsInput {
  reviews: string
  storeName: string
  focus?: string
}
export interface ReviewsOutput {
  strengths: string[]
  improvements: string[]
  customerVoices: string[]
  actions: string[]
}

// 売上分析
export interface SalesInput {
  csvText: string
  unit: string
  perspective?: string[]
}
export interface SalesOutput {
  summary: string
  concerns: string
  hypotheses: string
  actions: string
  additionalMetrics?: string
}

// HPBクーポン作成
export interface HpbInput {
  menuName: string
  price: string
  duration: string
  sellingPoints: string
  target: string
  taste: string
}
export interface HpbOutput {
  titles: string[]
  descriptions: string[]
  catchphrases: string[]
}

// 採用文作成
export interface RecruitInput {
  position: string
  experience: string
  storeName: string
  strengths: string
  conditions: string
  appeal: string
}
export interface RecruitOutput {
  jobPost: string
  catchCopy: string
  scoutMessage: string
  interviewPoints: string
}

// API共通型
export interface GenerateRequest {
  tool: ToolId
  input: SnsInput | ReviewsInput | SalesInput | HpbInput | RecruitInput
}

export interface GenerateResponse {
  success: boolean
  result?: SnsOutput | ReviewsOutput | SalesOutput | HpbOutput | RecruitOutput
  error?: string
}
