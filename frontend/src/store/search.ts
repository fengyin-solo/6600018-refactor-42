import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { OCRResult } from '../types'
import { useDocumentStore } from './document'

export const useSearchStore = defineStore('search', () => {
  const docStore = useDocumentStore()
  const searchQuery = ref('')
  const searchResults = ref<OCRResult[]>([])

  function searchInDocuments(query: string) {
    searchQuery.value = query
    const q = query.toLowerCase()
    searchResults.value = docStore.documents.flatMap(d =>
      d.results.filter(r => r.text.includes(q) || (r.corrected || '').includes(q))
    )
  }

  return {
    searchQuery, searchResults, searchInDocuments
  }
})
