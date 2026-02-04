const axios = require("axios");

const API_KEY = "6K7NN89YJ61USS5S96T513T9WQ8M8VJIRZ";
const BASE_URL = "https://api.etherscan.io/api";

async function getLatestBlock() {
    try {
        const latest = await axios.get(BASE_URL, {
            params: {
                module: "proxy",
                action: "eth_blockNumber",
                apikey: API_KEY
            }
        });

        // 🔴 Proxy API V1 deprecated
        if (
            latest.data &&
            latest.data.status === "0" &&
            latest.data.message === "NOTOK"
        ) {
            console.log("⚠️ Etherscan API notice:");
            console.log(latest.data.result);
            return;
        }

        // (на майбутнє, якщо API знову запрацює)
        if (
            !latest.data ||
            typeof latest.data.result !== "string" ||
            !latest.data.result.startsWith("0x")
        ) {
            console.log("⚠️ Unexpected API response:");
            console.log(latest.data);
            return;
        }

        const blockHex = latest.data.result;
        const blockNumber = parseInt(blockHex, 16);

        const blockResponse = await axios.get(BASE_URL, {
            params: {
                module: "proxy",
                action: "eth_getBlockByNumber",
                tag: blockHex,
                boolean: false,
                apikey: API_KEY
            }
        });

        if (!blockResponse.data || !blockResponse.data.result) {
            console.log("⚠️ Failed to fetch block data");
            return;
        }

        const b = blockResponse.data.result;

        console.log("📦 Block number:", blockNumber);
        console.log(
            "⏱ Time:",
            new Date(parseInt(b.timestamp, 16) * 1000).toLocaleString()
        );
        console.log("🔁 Transactions:", b.transactions.length);
        console.log("🔗 Hash:", b.hash);
        console.log("⬅ Previous:", b.parentHash);

    } catch (err) {
        console.error("❌ API error:", err.message);
    }
}

getLatestBlock();
