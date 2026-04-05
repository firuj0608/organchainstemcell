// Simple SHA-256-like hash using djb2 + FNV combination for browser compatibility
function simpleHash(str) {
  let hash1 = 5381
  let hash2 = 0x811c9dc5
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash1 = ((hash1 << 5) + hash1) ^ char
    hash2 ^= char
    hash2 += (hash2 << 1) + (hash2 << 4) + (hash2 << 7) + (hash2 << 8) + (hash2 << 24)
  }
  const h1 = (hash1 >>> 0).toString(16).padStart(8, '0')
  const h2 = (hash2 >>> 0).toString(16).padStart(8, '0')
  // Extend to 64 chars
  const combined = h1 + h2
  let result = ''
  for (let i = 0; i < 4; i++) {
    let part = 0
    for (let j = 0; j < combined.length; j++) {
      part = (part * 31 + combined.charCodeAt(j) + i * 7) | 0
    }
    result += (part >>> 0).toString(16).padStart(16, '0')
  }
  return result.slice(0, 64)
}

export class Block {
  constructor(index, timestamp, data, previousHash = '') {
    this.index = index
    this.timestamp = timestamp
    this.data = data
    this.previousHash = previousHash
    this.nonce = 0
    this.hash = this.calculateHash()
  }

  calculateHash() {
    return simpleHash(
      this.index +
      this.previousHash +
      this.timestamp +
      JSON.stringify(this.data) +
      this.nonce
    )
  }

  mineBlock(difficulty) {
    const target = Array(difficulty + 1).join('0')
    while (this.hash.substring(0, difficulty) !== target) {
      this.nonce++
      this.hash = this.calculateHash()
    }
  }
}

export class Blockchain {
  constructor() {
    this.difficulty = 2
    this.chain = [this.createGenesisBlock()]
  }

  createGenesisBlock() {
    const genesis = new Block(
      0,
      new Date('2024-01-01T00:00:00Z').toISOString(),
      {
        type: 'GENESIS',
        message: 'OrganChain Genesis Block - Saving Lives Through Technology',
        version: '1.0.0'
      },
      '0000000000000000000000000000000000000000000000000000000000000000'
    )
    genesis.hash = genesis.calculateHash()
    return genesis
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1]
  }

  addBlock(data) {
    const newBlock = new Block(
      this.chain.length,
      new Date().toISOString(),
      data,
      this.getLatestBlock().hash
    )
    newBlock.mineBlock(this.difficulty)
    this.chain.push(newBlock)
    return newBlock
  }

  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i]
      const previousBlock = this.chain[i - 1]
      if (currentBlock.hash !== currentBlock.calculateHash()) {
        return false
      }
      if (currentBlock.previousHash !== previousBlock.hash) {
        return false
      }
    }
    return true
  }

  getChain() {
    return [...this.chain]
  }

  getTransactionsByType(type) {
    return this.chain
      .filter(b => b.data && b.data.type === type)
      .map(b => b.data)
  }
}
