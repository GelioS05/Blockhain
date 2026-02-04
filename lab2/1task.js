const crypto = require('crypto');
const readline = require('readline');

// Налаштування 
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Введіть рядок для хешування: ', (inputString) => {
    
    // 1. Обчислення SHA-256
    // update() приймає дані, digest('hex') повертає рядок у шістнадцятковому форматі
    const sha256Hash = crypto.createHash('sha256').update(inputString).digest('hex');

    // 2. Обчислення SHA-3 (256-bit)
    // В Node.js алгоритм називається 'sha3-256'
    const sha3Hash = crypto.createHash('sha3-256').update(inputString).digest('hex');

    // 3. Виведення результатів
    console.log('\n' + '='.repeat(50));
    console.log(`Вхідний рядок: '${inputString}'`);
    console.log('='.repeat(50));

    console.log('\nАлгоритм: SHA-256');
    console.log(`Hash:   ${sha256Hash}`);
    console.log(`Length: ${sha256Hash.length} символів (Hex) / ${sha256Hash.length * 4} біт`);

    console.log('-'.repeat(50));

    console.log('\nАлгоритм: SHA-3 (256)');
    console.log(`Hash:   ${sha3Hash}`);
    console.log(`Length: ${sha3Hash.length} символів (Hex) / ${sha3Hash.length * 4} біт`);
    
    console.log('='.repeat(50));

    // Завершення роботи
    rl.close();
});
