const { generateKeyPairSync, createSign, createVerify } = require('crypto');

function digitalSignatureDemo() {
    console.log("--- 1. Генерація пари ключів (RSA-2048) ---");
    
    // Генеруємо пару ключів
    const { publicKey, privateKey } = generateKeyPairSync('rsa', {
        modulusLength: 2048,
        publicKeyEncoding: {
            type: 'spki',
            format: 'pem'
        },
        privateKeyEncoding: {
            type: 'pkcs8',
            format: 'pem'
        }
    });

    // Виводимо публічний ключ (скорочено для зручності)
    const pubKeyLines = publicKey.split('\n');
    const shortPubKey = `${pubKeyLines[0]}\n${pubKeyLines[1]}...\n${pubKeyLines[pubKeyLines.length - 2]}\n${pubKeyLines[pubKeyLines.length - 1]}`;
    console.log("Публічний ключ (скорочено):\n", shortPubKey);


    console.log("\n--- 2. Підписання повідомлення ---");
    const message = "Транзакція: 100 монет від Аліси до Боба";
    console.log(`Оригінальне повідомлення: "${message}"`);

    // Створення підпису
    const signer = createSign('sha256');
    signer.update(message);
    signer.end();
    
    // Підписуємо приватним ключем, результат у hex
    const signature = signer.sign(privateKey, 'hex');
    
    // Виводимо підпис (скорочено, бо він довгий)
    console.log(`Підпис (hex, скорочено): ${signature.substring(0, 50)}...`);


    console.log("\n--- 3. Перевірка підпису ---");

    // Перевірка 1: Оригінальне повідомлення
    const verifier1 = createVerify('sha256');
    verifier1.update(message);
    verifier1.end();
    const isVerified1 = verifier1.verify(publicKey, signature, 'hex');
    console.log(`Перевірка оригінального повідомлення: ${isVerified1 ? '✅ Успіх (Valid)' : '❌ Помилка (Invalid)'}`);

    // Перевірка 2: Змінене повідомлення (атака "man-in-the-middle")
    const tamperedMessage = "Транзакція: 10000 монет від Аліси до Єви"; // Хакер змінив суму і отримувача
    console.log(`\nСпроба перевірки зміненого повідомлення: "${tamperedMessage}"`);
    
    const verifier2 = createVerify('sha256');
    verifier2.update(tamperedMessage);
    verifier2.end();
    const isVerified2 = verifier2.verify(publicKey, signature, 'hex');
    console.log(`Результат перевірки: ${isVerified2 ? '✅ Успіх' : '❌ Помилка (Invalid) - підпис не відповідає даним!'}`);
}

digitalSignatureDemo();