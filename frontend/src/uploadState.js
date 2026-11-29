// A duplicate is terminal for this selection; only genuine failures can be retried.
export function getRetryableUploads(selectedFiles) {
  return selectedFiles.filter((selected) => !['success', 'duplicate'].includes(selected.status))
}
