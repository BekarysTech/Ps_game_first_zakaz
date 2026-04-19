import { apiJson } from './api'

export type PollOption = {
  id: number
  text: string
  votes_count: number
}

export type Poll = {
  id: number
  title: string
  created_at: string
  created_by: number
  options: PollOption[]
  visible_group_ids: number[]
}

type Paginated<T> = { count: number; next: string | null; previous: string | null; results: T[] }

function unwrapList<T>(data: Paginated<T> | T[]): T[] {
  if (Array.isArray(data)) return data
  return data.results ?? []
}

export async function fetchPolls(): Promise<Poll[]> {
  const data = await apiJson<Paginated<Poll> | Poll[]>('/polls/')
  return unwrapList(data)
}

export async function fetchPoll(id: number): Promise<Poll> {
  return apiJson<Poll>(`/polls/${id}/`)
}

export async function votePoll(pollId: number, optionId: number): Promise<{ detail: string; poll: Poll }> {
  return apiJson<{ detail: string; poll: Poll }>(`/polls/${pollId}/vote/`, {
    method: 'POST',
    body: JSON.stringify({ option_id: optionId }),
  })
}

export async function createPoll(body: {
  title: string
  options: string[]
  visible_group_ids?: number[]
}): Promise<Poll> {
  return apiJson<Poll>('/polls/', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}
