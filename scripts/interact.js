const hre = require("hardhat");

async function main() {
  // Replace with your deployed contract address
  const CONTRACT_ADDRESS = "YOUR_DEPLOYED_CONTRACT_ADDRESS";
  
  console.log("🔗 Connecting to ChainCred contract...");
  
  // Get the contract factory and attach to deployed address
  const ChainCred = await hre.ethers.getContractFactory("ChainCred");
  const chainCred = ChainCred.attach(CONTRACT_ADDRESS);
  
  const [signer] = await hre.ethers.getSigners();
  console.log("📍 Using account:", signer.address);
  
  // Example: Store a credential
  console.log("\n📝 Storing a test credential...");
  const tx = await chainCred.storeCredential(
    "QmTest123456789", // IPFS hash (CID)
    "Test Certificate", // Title
    85 // Score
  );
  
  await tx.wait();
  console.log("✅ Credential stored! Transaction hash:", tx.hash);
  
  // Retrieve credentials
  console.log("\n📋 Retrieving credentials...");
  const credentials = await chainCred.getCredentials(signer.address);
  
  console.log(`\nFound ${credentials.length} credential(s):`);
  credentials.forEach((cred, index) => {
    console.log(`\n${index + 1}. ${cred.title}`);
    console.log(`   IPFS Hash: ${cred.ipfsHash}`);
    console.log(`   Score: ${cred.score}`);
    console.log(`   Timestamp: ${new Date(Number(cred.timestamp) * 1000).toLocaleString()}`);
  });
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
