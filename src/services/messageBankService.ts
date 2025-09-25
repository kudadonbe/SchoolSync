/**
 * External Message Bank Service for SchoolSync
 * Supports multiple data sources: JSON files, API, Firebase
 * Allows dynamic message management without code changes
 */

import messageBanksJson from '@/data/messageBanks.json'

// =============================================================================
// INTERFACES & TYPES
// =============================================================================

interface MessageBank {
  working: string[]
  resting: string[]
}

interface MessageBankData {
  version: string
  lastUpdated: string
  categories: Record<string, MessageBank>
}

interface MessageBankService {
  loadMessages(): Promise<MessageBankData>
  getMessages(category: string): MessageBank | null
  addMessage(category: string, type: 'working' | 'resting', message: string): Promise<void>
  updateMessages(category: string, messages: MessageBank): Promise<void>
  getCachedMessages(): MessageBankData | null
}

// =============================================================================
// MESSAGE BANK SOURCES
// =============================================================================

/**
 * JSON File-based Message Bank (Default - Immediate Implementation)
 */
class JsonMessageBankService implements MessageBankService {
  private cachedMessages: MessageBankData | null = null

  async loadMessages(): Promise<MessageBankData> {
    try {
      // Load from local JSON file
      this.cachedMessages = messageBanksJson as MessageBankData
      console.log('✅ Messages loaded from JSON file:', this.cachedMessages.version)
      return this.cachedMessages
    } catch (error) {
      console.error('❌ Error loading messages from JSON:', error)
      throw new Error('Failed to load message banks from JSON file')
    }
  }

  getMessages(category: string): MessageBank | null {
    if (!this.cachedMessages) return null
    return this.cachedMessages.categories[category] || null
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async addMessage(_category: string, _type: 'working' | 'resting', _message: string): Promise<void> {
    // For JSON source, this would require file write (not implemented in browser)
    console.warn('⚠️ Adding messages to JSON source requires backend support')
    throw new Error('JSON message bank is read-only. Use API or Firebase for dynamic updates.')
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async updateMessages(_category: string, _messages: MessageBank): Promise<void> {
    // For JSON source, this would require file write (not implemented in browser)
    console.warn('⚠️ Updating JSON source requires backend support')
    throw new Error('JSON message bank is read-only. Use API or Firebase for dynamic updates.')
  }

  getCachedMessages(): MessageBankData | null {
    return this.cachedMessages
  }
}

/**
 * API-based Message Bank Service (Future Implementation)
 */
class ApiMessageBankService implements MessageBankService {
  private apiEndpoint: string
  private cachedMessages: MessageBankData | null = null

  constructor(apiEndpoint: string) {
    this.apiEndpoint = apiEndpoint
  }

  async loadMessages(): Promise<MessageBankData> {
    try {
      const response = await fetch(`${this.apiEndpoint}/message-banks`)
      if (!response.ok) throw new Error(`API Error: ${response.status}`)
      
      this.cachedMessages = await response.json()
      console.log('✅ Messages loaded from API:', this.cachedMessages?.version)
      return this.cachedMessages!
    } catch (error) {
      console.error('❌ Error loading messages from API:', error)
      // Fallback to cached or default messages
      if (this.cachedMessages) return this.cachedMessages
      throw new Error('Failed to load message banks from API')
    }
  }

  getMessages(category: string): MessageBank | null {
    if (!this.cachedMessages) return null
    return this.cachedMessages.categories[category] || null
  }

  async addMessage(category: string, type: 'working' | 'resting', message: string): Promise<void> {
    try {
      await fetch(`${this.apiEndpoint}/message-banks/${category}/${type}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      })
      console.log('✅ Message added to API')
      // Refresh cached messages
      await this.loadMessages()
    } catch (error) {
      console.error('❌ Error adding message to API:', error)
      throw error
    }
  }

  async updateMessages(category: string, messages: MessageBank): Promise<void> {
    try {
      await fetch(`${this.apiEndpoint}/message-banks/${category}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(messages)
      })
      console.log('✅ Messages updated in API')
      // Refresh cached messages
      await this.loadMessages()
    } catch (error) {
      console.error('❌ Error updating messages in API:', error)
      throw error
    }
  }

  getCachedMessages(): MessageBankData | null {
    return this.cachedMessages
  }
}

/**
 * Firebase-based Message Bank Service (School-specific Customization)
 */
class FirebaseMessageBankService implements MessageBankService {
  private schoolId: string
  private cachedMessages: MessageBankData | null = null

  constructor(schoolId: string) {
    this.schoolId = schoolId
  }

  async loadMessages(): Promise<MessageBankData> {
    try {
      // TODO: Implement Firebase Firestore integration
      // const messagesRef = doc(db, 'schools', this.schoolId, 'messageBanks', 'current')
      // const messagesSnap = await getDoc(messagesRef)
      // this.cachedMessages = messagesSnap.data() as MessageBankData
      
      console.log('🚧 Firebase message bank service - Under development')
      throw new Error('Firebase message bank service not yet implemented')
    } catch (error) {
      console.error('❌ Error loading messages from Firebase:', error)
      throw error
    }
  }

  getMessages(category: string): MessageBank | null {
    if (!this.cachedMessages) return null
    return this.cachedMessages.categories[category] || null
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async addMessage(_category: string, _type: 'working' | 'resting', _message: string): Promise<void> {
    // TODO: Implement Firebase add message
    console.log('🚧 Firebase add message - Under development')
    throw new Error('Firebase message bank service not yet implemented')
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async updateMessages(_category: string, _messages: MessageBank): Promise<void> {
    // TODO: Implement Firebase update messages
    console.log('🚧 Firebase update messages - Under development')
    throw new Error('Firebase message bank service not yet implemented')
  }

  getCachedMessages(): MessageBankData | null {
    return this.cachedMessages
  }
}

// =============================================================================
// MESSAGE BANK MANAGER
// =============================================================================

/**
 * Unified Message Bank Manager
 * Manages multiple message sources with fallback strategy
 */
class MessageBankManager {
  private primaryService: MessageBankService
  private fallbackService: MessageBankService
  private isInitialized = false

  constructor(
    primaryService: MessageBankService,
    fallbackService: MessageBankService = new JsonMessageBankService()
  ) {
    this.primaryService = primaryService
    this.fallbackService = fallbackService
  }

  async initialize(): Promise<void> {
    try {
      await this.primaryService.loadMessages()
      this.isInitialized = true
      console.log('✅ Message bank manager initialized with primary service')
    } catch (error) {
      console.warn('⚠️ Primary service failed, trying fallback...', error)
      try {
        await this.fallbackService.loadMessages()
        this.isInitialized = true
        console.log('✅ Message bank manager initialized with fallback service')
      } catch (fallbackError) {
        console.error('❌ Both primary and fallback services failed:', fallbackError)
        throw new Error('Failed to initialize message bank manager')
      }
    }
  }

  getMessages(category: string): MessageBank | null {
    if (!this.isInitialized) {
      console.warn('⚠️ Message bank manager not initialized')
      return null
    }

    // Try primary service first
    let messages = this.primaryService.getMessages(category)
    if (messages) return messages

    // Fallback to secondary service
    messages = this.fallbackService.getMessages(category)
    if (messages) {
      console.log('📋 Using fallback messages for category:', category)
      return messages
    }

    console.warn('⚠️ No messages found for category:', category)
    return null
  }

  async addMessage(category: string, type: 'working' | 'resting', message: string): Promise<void> {
    if (!this.isInitialized) throw new Error('Message bank manager not initialized')
    
    try {
      await this.primaryService.addMessage(category, type, message)
    } catch (error) {
      console.error('❌ Failed to add message via primary service:', error)
      throw error
    }
  }

  async refreshMessages(): Promise<void> {
    if (!this.isInitialized) return
    
    try {
      await this.primaryService.loadMessages()
      console.log('✅ Messages refreshed from primary service')
    } catch (error) {
      console.warn('⚠️ Failed to refresh from primary, trying fallback...', error)
      await this.fallbackService.loadMessages()
      console.log('✅ Messages refreshed from fallback service')
    }
  }

  getAvailableCategories(): string[] {
    const primaryMessages = this.primaryService.getCachedMessages()
    const fallbackMessages = this.fallbackService.getCachedMessages()
    
    const categories = new Set<string>()
    
    if (primaryMessages) {
      Object.keys(primaryMessages.categories).forEach(cat => categories.add(cat))
    }
    
    if (fallbackMessages) {
      Object.keys(fallbackMessages.categories).forEach(cat => categories.add(cat))
    }
    
    return Array.from(categories)
  }
}

// =============================================================================
// FACTORY & EXPORT
// =============================================================================

/**
 * Message Bank Service Factory
 */
export function createMessageBankService(
  type: 'json' | 'api' | 'firebase',
  config?: { apiEndpoint?: string; schoolId?: string }
): MessageBankService {
  switch (type) {
    case 'json':
      return new JsonMessageBankService()
    
    case 'api':
      if (!config?.apiEndpoint) throw new Error('API endpoint required for API service')
      return new ApiMessageBankService(config.apiEndpoint)
    
    case 'firebase':
      if (!config?.schoolId) throw new Error('School ID required for Firebase service')
      return new FirebaseMessageBankService(config.schoolId)
    
    default:
      throw new Error(`Unknown message bank service type: ${type}`)
  }
}

// =============================================================================
// DEFAULT INSTANCE
// =============================================================================

// Create default manager with JSON as primary source
export const messageBankManager = new MessageBankManager(
  new JsonMessageBankService()
)

// Initialize on module load
messageBankManager.initialize().catch(error => {
  console.error('❌ Failed to initialize default message bank manager:', error)
})

// Export for external usage
export { MessageBankManager, type MessageBank, type MessageBankData }