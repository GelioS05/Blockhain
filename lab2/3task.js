const crypto = require('crypto');

// 1. Функція для створення SHA-256 хешу
function getSha256(input) {
    return crypto.createHash('sha256').update(input).digest('hex');
}

function findCollisions() {
    const baseString = "student_test";
    
    // 2. Перебір довжини префіксу від 1 до 5 символів
    for (let n = 1; n <= 5; n++) {
        console.log(`\n--- Пошук колізії для довжини префіксу: ${n} ---`);
        
        // Словник для зберігання вже знайдених префіксів: { prefix: { input, fullHash } }
        const seenPrefixes = new Map();
        let nonce = 0;
        let collisionFound = false;

        // Таймер для заміру часу (опціонально, для цікавості)
        const startTime = Date.now();

        while (!collisionFound) {
            const currentInput = baseString + nonce;
            const fullHash = getSha256(currentInput);
            
            // Вирізаємо префікс довжини n
            const prefix = fullHash.substring(0, n);

            // Перевіряємо, чи бачили ми вже такий префікс
            if (seenPrefixes.has(prefix)) {
                const previousEntry = seenPrefixes.get(prefix);
                
                // Колізію знайдено!
                console.log(`✅ Колізію знайдено!`);
                console.log(`Кількість спроб (nonce): ${nonce}`);
                console.log(`Префікс: "${prefix}"`);
                
                console.log(`\nРядок 1: "${previousEntry.input}"`);
                console.log(`Хеш 1:   ${previousEntry.fullHash}`);
                
                console.log(`\nРядок 2: "${currentInput}"`);
                console.log(`Хеш 2:   ${fullHash}`);
                
                collisionFound = true;
            } else {
                // Якщо префікс новий, зберігаємо його дані
                seenPrefixes.set(prefix, {
                    input: currentInput,
                    fullHash: fullHash
                });
            }

            nonce++;
            
            // Запобіжник на випадок занадто довгого пошуку (для n=5 це може зайняти час, але зазвичай швидко)
            if (nonce > 5000000) {
                console.log("Перевищено ліміт спроб.");
                break;
            }
        }
        
        const timeTaken = (Date.now() - startTime) / 1000;
        console.log(`Час пошуку: ${timeTaken} сек.`);
    }
}

// Запуск програми
findCollisions();