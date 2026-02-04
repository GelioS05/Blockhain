// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract SimpleBank {

    // 1. Змінні
    address public owner;

    mapping(address => uint256) public balances;
    mapping(address => bool) public registered;

    uint256 public totalBankBalance;

    address[] private userAddresses;

    // Структура для повернення балансу користувачів
    struct UserBalance {
        address user;
        uint256 balance;
    }

    // 2. Конструктор
    constructor() {
        owner = msg.sender;
    }

    // 3. Модифікатори
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }

    modifier isRegistered() {
        require(registered[msg.sender], "User is not registered");
        _;
    }

    // 4. Реєстрація користувача
    function register() public {
        if (!registered[msg.sender]) {
            registered[msg.sender] = true;
            userAddresses.push(msg.sender);
        }
    }

    // 5. Внесення коштів
    function deposit() public payable isRegistered {
        require(msg.value > 0, "Deposit amount must be greater than zero");

        balances[msg.sender] += msg.value;
        totalBankBalance += msg.value;
    }

    // 6. Перегляд власного балансу
    function getMyBalance() public view returns (uint256) {
        return balances[msg.sender];
    }

    // 7. Зняття коштів
    function withdraw(uint256 _amount) public isRegistered {
        require(balances[msg.sender] >= _amount, "Insufficient balance");

        balances[msg.sender] -= _amount;
        totalBankBalance -= _amount;

        payable(msg.sender).transfer(_amount);
    }

    // 8. Переказ коштів
    function transfer(address _to, uint256 _amount) public isRegistered {
        require(registered[_to], "Recipient is not registered");
        require(balances[msg.sender] >= _amount, "Insufficient balance");

        balances[msg.sender] -= _amount;
        balances[_to] += _amount;
    }

    // 9. Отримання загального балансу банку (тільки owner)
    function getTotalBalance() public view onlyOwner returns (uint256) {
        return totalBankBalance;
    }

    // 10. Отримання балансів усіх користувачів
    function getAllUsersBalance() public view returns (UserBalance[] memory) {
        UserBalance[] memory result = new UserBalance[](userAddresses.length);

        for (uint256 i = 0; i < userAddresses.length; i++) {
            address user = userAddresses[i];
            result[i] = UserBalance(user, balances[user]);
        }

        return result;
    }
}
