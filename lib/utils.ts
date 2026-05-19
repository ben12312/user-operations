export function formatWebsite (url: string) {
  return `https://${url}`
}
export function truncateText (text: string, maxLength = 100) {
  if (text.length <= maxLength) {
    return text
  }
  return text.slice(0, maxLength) + '...'
}
