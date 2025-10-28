import "dotenv/config";
import {
    Connection,
    Keypair,
    PublicKey,
} from "@solana/web3.js";
import {
  getDepositContext,
  getWithdrawContext,
} from "@jup-ag/lend/earn";

const PRIVATE_KEY = JSON.parse(process.env.PRIVATE_KEY || "[]");

const connection = new Connection("https://api.mainnet-beta.solana.com");
const signer = Keypair.fromSecretKey(new Uint8Array(PRIVATE_KEY));

// Example asset mints
const usdc = new PublicKey("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"); // USDC mainnet
const sol = new PublicKey("So11111111111111111111111111111111111111112"); // SOL (wrapped)

console.log("=".repeat(80));
console.log("Jupiter Lend CPI Context Accounts");
console.log("=".repeat(80));
console.log();

// Get deposit context accounts for USDC
console.log("📥 DEPOSIT CONTEXT ACCOUNTS (USDC)");
console.log("-".repeat(80));
const depositContext = await getDepositContext({
    asset: usdc,
    signer: signer.publicKey,
    connection,
});

console.log("Deposit Context Accounts:");
console.log(JSON.stringify(depositContext, null, 2));
console.log();

// Get withdraw context accounts for USDC
console.log("📤 WITHDRAW CONTEXT ACCOUNTS (USDC)");
console.log("-".repeat(80));
const withdrawContext = await getWithdrawContext({
    asset: usdc,
    signer: signer.publicKey,
    connection,
});

console.log("Withdraw Context Accounts:");
console.log(JSON.stringify(withdrawContext, null, 2));
console.log();

// Display usage example
console.log("=".repeat(80));
console.log("📋 USAGE EXAMPLE IN ANCHOR PROGRAM");
console.log("=".repeat(80));
console.log(`
// Use these accounts in your Anchor CPI call:
    // Your program accounts
    userAccount: userAccount,

    // Jupiter Lend accounts (from depositContext)
    signer: new PublicKey("${depositContext.signer}"),
    depositorTokenAccount: new PublicKey("${depositContext.depositorTokenAccount}"),
    recipientTokenAccount: new PublicKey("${depositContext.recipientTokenAccount}"),
    lendingAdmin: new PublicKey("${depositContext.lendingAdmin}"),
    lending: new PublicKey("${depositContext.lending}"),
    fTokenMint: new PublicKey("${depositContext.fTokenMint}"),
    // ... other accounts from context

    lendingProgram: new PublicKey("jup3YeL8QhtSx1e253b2FDvsMNC87fDrgQZivbrndc9"),
  })
  .rpc();
`);

console.log("=".repeat(80));