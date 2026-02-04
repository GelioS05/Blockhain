const crypto = require("crypto");

// =====================
// Helper: SHA-256
// =====================
function sha256(data) {
  return crypto.createHash("sha256").update(data).digest("hex");
}

// =====================
// Merkle Tree
// =====================
function buildMerkleTree(transactions) {
  let level = transactions.map(tx =>
    sha256(JSON.stringify(tx))
  );

  const tree = [level];

  while (level.length > 1) {
    const nextLevel = [];

    for (let i = 0; i < level.length; i += 2) {
      if (i + 1 < level.length) {
        nextLevel.push(sha256(level[i] + level[i + 1]));
      } else {
        // якщо непарна кількість — дублюємо
        nextLevel.push(sha256(level[i] + level[i]));
      }
    }

    level = nextLevel;
    tree.push(level);
  }

  return {
    root: level[0],
    tree
  };
}

// =====================
// Block
// =====================
class Block {
  constructor(index, transactions, previousHash = "") {
    this.index = index;
    this.timestamp = Date.now();
    this.transactions = transactions;

    const merkle = buildMerkleTree(transactions);
    this.merkleRoot = merkle.root;
    this.merkleTree = merkle.tree;

    this.previousHash = previousHash;
    this.nonce = 0;
    this.hash = this.calculateHash();
  }

  calculateHash() {
    return sha256(
      this.previousHash +
      this.timestamp +
      this.merkleRoot +
      this.nonce
    );
  }
}

// =====================
// Blockchain
// =====================
class Blockchain {
  constructor() {
    this.chain = [this.createGenesisBlock()];
  }

  createGenesisBlock() {
    return new Block(0, [], "0");
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  addBlock(transactions) {
    const block = new Block(
      this.chain.length,
      transactions,
      this.getLatestBlock().hash
    );
    this.chain.push(block);
  }

  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const curr = this.chain[i];
      const prev = this.chain[i - 1];

      if (curr.hash !== curr.calculateHash()) return false;
      if (curr.previousHash !== prev.hash) return false;
    }
    return true;
  }
}

// =====================
// DEMO
// =====================

const blockchain = new Blockchain();

const txs = [
  { from: "Alice", to: "Bob", amount: 10 },
  { from: "Bob", to: "Charlie", amount: 3 },
  { from: "Charlie", to: "Alice", amount: 1 },
];

blockchain.addBlock(txs);

const block = blockchain.chain[1];

console.log("\n📦 Transactions:");
console.table(block.transactions);

console.log("\n🌳 Merkle Tree Levels:");
block.merkleTree.forEach((level, i) => {
  console.log(`Level ${i}:`, level);
});

console.log("\n🌱 Merkle Root:", block.merkleRoot);
console.log("🔗 Block Hash:", block.hash);
console.log("\nBlockchain valid:", blockchain.isChainValid());

// =====================
// ATTACK: change transaction
// =====================
console.log("\n⚠️ Modifying transaction...");
block.transactions[0].amount = 999;

const newMerkle = buildMerkleTree(block.transactions);
block.merkleRoot = newMerkle.root;

console.log("New Merkle Root:", block.merkleRoot);
console.log("Blockchain valid after change:", blockchain.isChainValid());
