import assert from 'node:assert/strict'
import test from 'node:test'

import { getDocumentStatusCounts, matchesDocumentFilters } from './documentView.js'

const documents = [
  { filename: 'Benefits.pdf', processing_status: 'indexed' },
  { filename: 'Handbook.pdf', processing_status: 'indexing' },
  { filename: 'Policy.pdf', processing_status: 'pending' },
  { filename: 'Archive.pdf', processing_status: 'failed' },
]

test('document status counts group pending and indexing documents as processing', () => {
  assert.deepEqual(getDocumentStatusCounts(documents), {
    total: 4,
    indexed: 1,
    processing: 2,
    failed: 1,
  })
})

test('document filters combine a case-insensitive filename with status', () => {
  assert.equal(matchesDocumentFilters(documents[0], 'benefit', 'indexed'), true)
  assert.equal(matchesDocumentFilters(documents[1], 'HAND', 'processing'), true)
  assert.equal(matchesDocumentFilters(documents[2], '', 'processing'), true)
  assert.equal(matchesDocumentFilters(documents[3], 'policy', 'all'), false)
  assert.equal(matchesDocumentFilters(documents[0], '', 'failed'), false)
})
