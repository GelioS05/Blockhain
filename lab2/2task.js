const crypto = require('crypto');

// Функція для генерації випадкового рядка
function generateRandomString(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

// Функція для обчислення SHA-256
function getSha256(input) {
    return crypto.createHash('sha256').update(input).digest('hex');
}

function runAvalancheTest() {
    // 1. Генерація випадкового рядка (16 символів)
    const originalString = generateRandomString(16);
    const hash1 = getSha256(originalString);

    // 2. Зміна одного символу
    // Ми беремо перший символ і змінюємо його: якщо це 'A', міняємо на 'B', інакше ставимо 'A'
    let chars = originalString.split('');
    chars[0] = chars[0] === 'A' ? 'B' : 'A'; 
    const modifiedString = chars.join('');
    
    const hash2 = getSha256(modifiedString);

    // 3. Виведення результатів
    console.log('\n' + '='.repeat(60));
    console.log('ДЕМОНСТРАЦІЯ ЕФЕКТУ ЛАВИНИ (AVALANCHE EFFECT)');
    console.log('='.repeat(60));

    console.log(`\n1. Оригінальний рядок:  "${originalString}"`);
    console.log(`   SHA-256 Хеш:         ${hash1}`);

    console.log('-'.repeat(60));

    console.log(`\n2. Змінений рядок:      "${modifiedString}" (змінено 1-й символ)`);
    console.log(`   SHA-256 Хеш:         ${hash2}`);

    console.log('\n' + '='.repeat(60));
    
    // Порівняння (візуальне)
    if (hash1 === hash2) {
        console.log("ПОМИЛКА: Хеші збігаються (колізія)!");
    } else {
        console.log("ВИСНОВОК: Хеші повністю відрізняються.");
    }

    /**
     * КОМЕНТАР ПРО ВАЖЛИВІСТЬ ДЛЯ БЛОКЧЕЙНУ:
     * * Ефект лавини є критичним для безпеки блокчейну (immutability).
     * Кожен блок містить хеш попереднього блоку (Parent Hash).
     * Якщо зловмисник спробує змінити хоча б одну кому в історії транзакцій (вхідні дані),
     * хеш цього блоку зміниться до невпізнанності.
     * Це, у свою чергу, змінить хеш наступного блоку, і так далі до кінця ланцюга.
     * Ця ланцюгова реакція робить непомітну підміну даних неможливою —
     * будь-яка зміна руйнує цілісність усього блокчейну.
     */
     console.log("\n(Див. код для пояснення важливості для блокчейну)");
}

// Запуск
runAvalancheTest();