// AI usage planted on purpose: see expected-findings.json. Nothing here runs.
import Anthropic from '@anthropic-ai/sdk'
import { HfInference } from '@huggingface/inference'
import { Ollama } from 'ollama'
import OpenAI from 'openai'

// We compared gpt-4-turbo last year and dropped it (a comment is not usage).
export const PRINTER_MODEL = 'LaserJet-4000'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

export const chat = () => openai.chat.completions.create({
  model: 'gpt-4o-mini',
  messages: [{ role: 'user', content: 'hello' }]
})

export const embed = () => openai.embeddings.create({ model: 'text-embedding-3-small', input: 'hello' })

export const claude = () => new Anthropic().messages.create({
  model: 'claude-sonnet-4-5',
  max_tokens: 256,
  messages: [{ role: 'user', content: 'hello' }]
})

export const local = () => new Ollama({ host: 'http://localhost:11434' }).chat({
  model: 'llama3.1:8b',
  messages: []
})

export const summarize = () => new HfInference(process.env.HF_TOKEN).summarization({
  model: 'facebook/bart-large-cnn',
  inputs: 'hello'
})

export const direct = () => fetch('https://api.mistral.ai/v1/chat/completions')
