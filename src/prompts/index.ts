import type { ToolId, SnsInput, ReviewsInput, SalesInput, HpbInput, RecruitInput } from '@/types/tools'
import { buildSnsPrompt } from './sns'
import { buildReviewsPrompt } from './reviews'
import { buildSalesPrompt } from './sales'
import { buildHpbPrompt } from './hpb'
import { buildRecruitPrompt } from './recruit'

type ToolInput = SnsInput | ReviewsInput | SalesInput | HpbInput | RecruitInput

export function buildPrompt(tool: ToolId, input: ToolInput): { system: string; user: string } {
  switch (tool) {
    case 'sns':
      return buildSnsPrompt(input as SnsInput)
    case 'reviews':
      return buildReviewsPrompt(input as ReviewsInput)
    case 'sales':
      return buildSalesPrompt(input as SalesInput)
    case 'hpb':
      return buildHpbPrompt(input as HpbInput)
    case 'recruit':
      return buildRecruitPrompt(input as RecruitInput)
  }
}
