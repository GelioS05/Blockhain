import Web3 from 'web3';

// Підключення до Ganache
const web3 = new Web3('http://127.0.0.1:8545');

// ABI контракту
const abi = [
  {
    "inputs": [],
    "name": "greet",
    "outputs": [
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "_newGreet",
        "type": "string"
      }
    ],
    "name": "setGreet",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];
// 🔴 ВСТАВ АДРЕСУ СВОГО КОНТРАКТУ
const contractAddress = "0x2D62Ad5Be333d9417B95Ec1ad12272Ffc4E82AeD";

// Створення інстансу контракту
const contract = new web3.eth.Contract(abi, contractAddress);

async function run() {
  const accounts = await web3.eth.getAccounts();

  // Отримання greet
  const message = await contract.methods.greet().call();
  console.log("Поточне повідомлення:", message);

  // Зміна greet
  await contract.methods
    .setGreet("Hello from Node.js and Web3!")
    .send({ from: accounts[0] });

  // Отримання оновленого greet
  const newMessage = await contract.methods.greet().call();
  console.log("Оновлене повідомлення:", newMessage);
}

run();
