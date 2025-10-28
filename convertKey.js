import bs58 from 'bs58';

// Replace this with your base58 private key
const base58PrivateKey = "YOUR_BASE58_PRIVATE_KEY_HERE";

try {
    const privateKeyArray = bs58.decode(base58PrivateKey);
    console.log(JSON.stringify(Array.from(privateKeyArray)));
} catch (error) {
    console.error("Error decoding key:", error.message);
}
