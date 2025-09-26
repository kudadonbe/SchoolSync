/**
 * Message utility helpers for handling Islamic references and links
 */

export interface MessagePart {
  type: 'text' | 'link'
  content: string
  url?: string
}

export interface ProcessedMessage {
  parts: MessagePart[]
  hasLinks: boolean
}

/**
 * Parse message with Islamic references into structured parts
 * Returns an array of text and link parts that can be rendered properly in Vue
 */
export function parseMessageWithReferences(message: string): ProcessedMessage {
  const parts: MessagePart[] = []

  // Combined pattern for both sunnah.com and quran.com references
  const referencePattern = /\(((?:sunnah|quran)\.com\/[a-zA-Z0-9:]+)\)/g

  let lastIndex = 0
  let match
  let hasLinks = false

  while ((match = referencePattern.exec(message)) !== null) {
    // Add text part before the link
    if (match.index > lastIndex) {
      const textContent = message.substring(lastIndex, match.index)
      if (textContent) {
        parts.push({
          type: 'text',
          content: textContent
        })
      }
    }

    // Add the link part
    const reference = match[1]
    parts.push({
      type: 'link',
      content: `(${reference})`,
      url: `https://${reference}`
    })

    hasLinks = true
    lastIndex = match.index + match[0].length
  }

  if (hasLinks) {
    // Add remaining text after last link
    if (lastIndex < message.length) {
      const remainingText = message.substring(lastIndex)
      if (remainingText) {
        parts.push({
          type: 'text',
          content: remainingText
        })
      }
    }
  } else if (message) {
    // If no links were found, return the entire message as a single text part
    parts.push({
      type: 'text',
      content: message
    })
  }

  return {
    parts,
    hasLinks
  }
}

/**
 * Check if a message contains Islamic references that can be converted to links
 */
export function hasIslamicReferences(message: string): boolean {
  const referencePattern = /\(((?:sunnah|quran)\.com\/[a-zA-Z0-9:]+)\)/
  return referencePattern.test(message)
}

/**
 * Extract all Islamic references from a message
 */
export function extractIslamicReferences(message: string): string[] {
  const referencePattern = /\(((?:sunnah|quran)\.com\/[a-zA-Z0-9:]+)\)/g
  const references: string[] = []

  let match
  while ((match = referencePattern.exec(message)) !== null) {
    references.push(match[1])
  }

  return references
}
