const crypto = require("crypto");

// =====================
// SHA-256
// =====================
function sha256(data) {
  return crypto.createHash("sha256").update(data).digest("hex");
}

// =====================
// Build Merkle Tree
// =====================
function buildMerkleTree(transactions) {
  let level = transactions.map(tx => sha256(JSON.stringify(tx)));
  const tree = [level];

  while (level.length > 1) {
    const next = [];
    for (let i = 0; i < level.length; i += 2) {
      if (i + 1 < level.length) {
        next.push(sha256(level[i] + level[i + 1]));
      } else {
        next.push(sha256(level[i] + level[i]));
      }
    }
    level = next;
    tree.push(level);
  }

  return { tree, root: tree[tree.length - 1][0] };
}

// =====================
// Merkle Proof
// =====================
function getMerkleProof(transactions, txIndex) {
  const { tree } = buildMerkleTree(transactions);
  const proof = [];
  let index = txIndex;

  for (let level = 0; level < tree.length - 1; level++) {
    const isRight = index % 2;
    const siblingIndex = isRight ? index - 1 : index + 1;

    if (tree[level][siblingIndex]) {
      proof.push({
        hash: tree[level][siblingIndex],
        position: isRight ? "left" : "right"
      });
    }

    index = Math.floor(index / 2);
  }

  return proof;
}

// =====================
// Verify Merkle Proof
// =====================
function verifyProof(tx, proof, merkleRoot) {
  let hash = sha256(JSON.stringify(tx));

  for (const step of proof) {
    if (step.position === "left") {
      hash = sha256(step.hash + hash);
    } else {
      hash = sha256(hash + step.hash);
    }
  }

  return hash === merkleRoot;
}

// =====================
// DEMO
// =====================

const transactions = [
  { id: 1, from: "Alice", to: "Bob", amount: 10 },
  { id: 2, from: "Bob", to: "Charlie", amount: 5 },
  { id: 3, from: "Charlie", to: "Dave", amount: 2 },
  { id: 4, from: "Dave", to: "Alice", amount: 1 },
];

const { root } = buildMerkleTree(transactions);

// 🔹 txId = індекс
const txId = 1;
const tx = transactions[txId];

const proof = getMerkleProof(transactions, txId);

// =====================
// CASE 1: tx існує
// =====================
console.log("\n✅ CASE 1: tx exists");
console.log("txId:", txId);
console.log("proof:", proof);
console.log("Valid:", verifyProof(tx, proof, root));

// =====================
// CASE 2: tx змінено
// =====================
const hackedTx = { ...tx, amount: 999 };

console.log("\n❌ CASE 2: tx modified");
console.log("Valid:", verifyProof(hackedTx, proof, root));

// =====================
// CASE 3: proof підмінено
// =====================
const fakeProof = [...proof];
fakeProof[0] = { ...fakeProof[0], hash: sha256("fake") };

console.log("\n❌ CASE 3: proof modified");
console.log("Valid:", verifyProof(tx, fakeProof, root));

// =====================
// CASE 4: tx не існує
// =====================
const fakeTx = { id: 99, from: "Mallory", to: "Eve", amount: 100 };

console.log("\n❌ CASE 4: tx not in block");
console.log("Valid:", verifyProof(fakeTx, proof, root));
