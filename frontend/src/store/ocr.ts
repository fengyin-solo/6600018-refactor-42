import { defineStore } from 'pinia'
import { useDocumentStore } from './document'
import { useAnnotationStore } from './annotation'
import { useSearchStore } from './search'
import { convertVariant } from '../utils/variant'
import type { Document, OCRResult, Annotation } from '../types'

export { useDocumentStore, useAnnotationStore, useSearchStore, convertVariant }
export type { Document, OCRResult, Annotation }

export const useOcrStore = defineStore('ocr', () => {
  const docStore = useDocumentStore()
  const annotationStore = useAnnotationStore()
  const searchStore = useSearchStore()

  return {
    documents: docStore.documents,
    currentDoc: docStore.currentDoc,
    isLoading: docStore.isLoading,
    searchQuery: searchStore.searchQuery,
    searchResults: searchStore.searchResults,
    loadMockDocument: docStore.loadMockDocument,
    uploadAndOCR: docStore.uploadAndOCR,
    addAnnotation: annotationStore.addAnnotation,
    removeAnnotation: annotationStore.removeAnnotation,
    convertVariant,
    searchInDocuments: searchStore.searchInDocuments,
    exportTEI: docStore.exportTEI,
  }
})
