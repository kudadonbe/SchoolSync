// Simple test to check message parsing
function parseMessageWithReferences(message) {
  const parts = []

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

  // If no links found, return the entire message as text
  if (!hasLinks) {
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

// Test messages
const messages = [
  "Holy Friday! Reconnect with love.",
  "Your service today is blessed. \"The best day on which the sun has risen is Friday\" (sunnah.com/muslim:854)",
  "Jummah Mubarak! Your dedication is appreciated."
]

console.log("Testing message parsing:")
messages.forEach((msg, index) => {
  console.log(`\n${index + 1}. Input: "${msg}"`)
  const result = parseMessageWithReferences(msg)
  console.log(`   HasLinks: ${result.hasLinks}`)
  console.log(`   Parts (${result.parts.length}):`)
  result.parts.forEach((part, i) => {
    console.log(`     ${i}: ${part.type} = "${part.content}"`)
  })

  // Simulate how MessageWithLinks component would render
  const rendered = result.parts.map(part => part.content).join('')
  console.log(`   Rendered: "${rendered}"`)
})
