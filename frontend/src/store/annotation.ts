import { defineStore } from 'pinia'
import type { Annotation } from '../types'
import { useDocumentStore } from './document'

export const useAnnotationStore = defineStore('annotation', () => {
  const docStore = useDocumentStore()

  function addAnnotation(type: Annotation['type'], bbox: [number, number, number, number], label: string, content: string) {
    if (!docStore.currentDoc) return
    docStore.currentDoc.annotations.push({
      id: Date.now().toString(),
      type, bbox, label, content
    })
  }

  function removeAnnotation(id: string) {
    if (!docStore.currentDoc) return
    docStore.currentDoc.annotations = docStore.currentDoc.annotations.filter(a => a.id !== id)
  }

  return {
    addAnnotation, removeAnnotation
  }
})
