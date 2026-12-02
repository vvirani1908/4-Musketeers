export function getDocumentStatusCounts(documents) {
  return documents.reduce((counts, document) => {
    counts.total += 1
    if (document.processing_status === 'indexed') counts.indexed += 1
    if (['pending', 'indexing'].includes(document.processing_status)) counts.processing += 1
    if (document.processing_status === 'failed') counts.failed += 1
    return counts
  }, { total: 0, indexed: 0, processing: 0, failed: 0 })
}

export function matchesDocumentFilters(document, filenameFilter, statusFilter) {
  const matchesFilename = document.filename.toLowerCase().includes(filenameFilter.trim().toLowerCase())
  if (!matchesFilename || statusFilter === 'all') return matchesFilename
  if (statusFilter === 'processing') return ['pending', 'indexing'].includes(document.processing_status)
  return document.processing_status === statusFilter
}
