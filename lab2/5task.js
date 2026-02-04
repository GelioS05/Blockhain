const crypto = require("crypto");

// =====================
// 1. Генерація ключів
// =====================

const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
  modulusLength: 2048,
});

console.log("🔐 Private key and 🔓 Public key generated");

// =====================
// 2. Документ
// =====================

const document = "DOC#123 | This is an important blockchain document";
console.log("\n📄 Original document:");
console.log(document);

// =====================
// 3. Підпис документа
// =====================

function signDocument(doc, privateKey) {
  const signer = crypto.createSign("SHA256");
  signer.update(doc);
  signer.end();
  return signer.sign(privateKey, "hex");
}

const signature = signDocument(document, privateKey);
console.log("\n✍️ Signature created:");
console.log(signature);

// =====================
// 4. Перевірка підпису
// =====================

function verifySignature(doc, signature, publicKey) {
  const verifier = crypto.createVerify("SHA256");
  verifier.update(doc);
  verifier.end();
  return verifier.verify(publicKey, signature, "hex");
}

// =====================
// CASE A: Справжній документ
// =====================

console.log("\n✅ CASE A: Original document");
console.log(
  "Valid signature:",
  verifySignature(document, signature, publicKey)
);

// =====================
// CASE B: Документ змінено
// =====================

const hackedDocument = "DOC#123 | This is a HACKED document";

console.log("\n❌ CASE B: Document modified");
console.log(
  "Valid signature:",
  verifySignature(hackedDocument, signature, publicKey)
);

// =====================
// CASE C: Підпис підмінено
// =====================

const fakeSignature = signDocument("Some other document", privateKey);

console.log("\n❌ CASE C: Signature replaced");
console.log(
  "Valid signature:",
  verifySignature(document, fakeSignature, publicKey)
);
