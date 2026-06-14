import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Document, OCRResult, Annotation } from '../types'

const MOCK_DOC: Document = {
  id: '1',
  name: '论语·学而篇',
  imageUrl: '',
  results: [
    { id: 'r1', text: '子曰', bbox: [50, 30, 80, 40], confidence: 0.95 },
    { id: 'r2', text: '学而', bbox: [50, 80, 80, 40], confidence: 0.88 },
    { id: 'r3', text: '时习之', bbox: [50, 130, 120, 40], confidence: 0.91 },
    { id: 'r4', text: '不亦说乎', bbox: [50, 180, 160, 40], confidence: 0.87 },
    { id: 'r5', text: '有朋', bbox: [200, 30, 80, 40], confidence: 0.93 },
    { id: 'r6', text: '自远方来', bbox: [200, 80, 160, 40], confidence: 0.85 },
    { id: 'r7', text: '不亦乐乎', bbox: [200, 130, 160, 40], confidence: 0.92 },
  ],
  annotations: [],
  createdAt: '2025-01-15'
}

export const useDocumentStore = defineStore('document', () => {
  const documents = ref<Document[]>([])
  const currentDoc = ref<Document | null>(null)
  const isLoading = ref(false)

  function loadMockDocument() {
    documents.value = [MOCK_DOC]
    currentDoc.value = MOCK_DOC
  }

  async function uploadAndOCR(file: File) {
    isLoading.value = true
    try {
      const formData = new FormData()
      formData.append('file', file)
      const resp = await fetch('/api/ocr', { method: 'POST', body: formData })
      if (resp.ok) {
        const data = await resp.json()
        const doc: Document = {
          id: Date.now().toString(),
          name: file.name,
          imageUrl: URL.createObjectURL(file),
          results: data.results || [],
          annotations: [],
          createdAt: new Date().toISOString()
        }
        documents.value.push(doc)
        currentDoc.value = doc
      }
    } catch {
      loadMockDocument()
    } finally {
      isLoading.value = false
    }
  }

  function setCurrentDoc(doc: Document | null) {
    currentDoc.value = doc
  }

  function exportTEI(): string {
    if (!currentDoc.value) return ''
    let tei = '<?xml version="1.0" encoding="UTF-8"?>\n'
    tei += '<TEI xmlns="http://www.tei-c.org/ns/1.0">\n'
    tei += `  <teiHeader><fileDesc><titleStmt><title>${currentDoc.value.name}</title></titleStmt></fileDesc></teiHeader>\n`
    tei += '  <text><body>\n'
    for (const r of currentDoc.value.results) {
      tei += `    <seg type="line" xml:id="${r.id}" cert="${r.confidence}">${r.corrected || r.text}</seg>\n`
    }
    tei += '  </body></text>\n</TEI>'
    return tei
  }

  return {
    documents, currentDoc, isLoading,
    loadMockDocument, uploadAndOCR, setCurrentDoc, exportTEI
  }
})
