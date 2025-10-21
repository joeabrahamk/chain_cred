const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("🚀 Starting ChainCred deployment...");

  // Get the contract factory
  const ChainCred = await hre.ethers.getContractFactory("ChainCred");
  
  console.log("📝 Deploying ChainCred contract...");
  
  // Deploy the contract
  const chainCred = await ChainCred.deploy();
  
  await chainCred.waitForDeployment();
  
  const contractAddress = await chainCred.getAddress();
  
  console.log("✅ ChainCred deployed to:", contractAddress);
  console.log("🔗 Network:", hre.network.name);
  
  // Save contract address and ABI to frontend
  const contractData = {
    address: contractAddress,
    network: hre.network.name,
    deployedAt: new Date().toISOString(),
  };
  
  // Create frontend utils directory if it doesn't exist
  const frontendUtilsDir = path.join(__dirname, "..", "frontend", "src", "utils");
  
  if (fs.existsSync(frontendUtilsDir)) {
    // Save contract address
    fs.writeFileSync(
      path.join(frontendUtilsDir, "contractAddress.json"),
      JSON.stringify(contractData, null, 2)
    );
    
    // Copy ABI
    const artifactPath = path.join(
      __dirname,
      "..",
      "artifacts",
      "contracts",
      "ChainCred.sol",
      "ChainCred.json"
    );
    
    if (fs.existsSync(artifactPath)) {
      const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
      fs.writeFileSync(
        path.join(frontendUtilsDir, "contractABI.json"),
        JSON.stringify(artifact.abi, null, 2)
      );
      console.log("📄 Contract ABI and address saved to frontend/src/utils/");
    }
  }
  
  console.log("\n📋 Deployment Summary:");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("Contract Address:", contractAddress);
  console.log("Network:", hre.network.name);
  console.log("Deployer:", (await hre.ethers.provider.getSigner()).address);
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  
  if (hre.network.name === "sepolia") {
    console.log("\n🔍 Verify on Etherscan:");
    console.log(`npx hardhat verify --network sepolia ${contractAddress}`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
