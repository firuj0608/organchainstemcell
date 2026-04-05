import crypto from 'crypto'

function sha256(data) {
  return crypto.createHash('sha256').update(JSON.stringify(data)).digest('hex')
}

class Block {
  constructor(index, timestamp, data, previousHash = '') {
    this.index = index
    this.timestamp = timestamp
    this.data = data
    this.previousHash = previousHash
    this.nonce = 0
    this.hash = this.calculateHash()
  }
  calculateHash() {
    return sha256({ index: this.index, timestamp: this.timestamp, data: this.data, previousHash: this.previousHash, nonce: this.nonce })
  }
  mineBlock(difficulty) {
    const target = '0'.repeat(difficulty)
    while (!this.hash.startsWith(target)) {
      this.nonce++
      this.hash = this.calculateHash()
    }
  }
}

class Blockchain {
  constructor(difficulty = 2) {
    this.difficulty = difficulty
    this.chain = [this.createGenesis()]
  }
  createGenesis() {
    const b = new Block(0, '2026-01-01T00:00:00.000Z', { type: 'GENESIS', message: 'OrganChain Genesis Block — Immutable Medical Record System' }, '0')
    b.hash = b.calculateHash()
    return b
  }
  getLatestBlock() { return this.chain[this.chain.length - 1] }
  addBlock(data) {
    const block = new Block(this.chain.length, new Date().toISOString(), data, this.getLatestBlock().hash)
    block.mineBlock(this.difficulty)
    this.chain.push(block)
    return block
  }
  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const current = this.chain[i]
      const previous = this.chain[i - 1]
      if (current.hash !== current.calculateHash()) return false
      if (current.previousHash !== previous.hash) return false
    }
    return true
  }
  getChain() { return this.chain }
}

export { Block, Blockchain }
