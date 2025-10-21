# ChainCred - Decentralized Credential Verification MVP

![ChainCred Logo](https://img.shields.io/badge/ChainCred-MVP-blue)
![Solidity](https://img.shields.io/badge/Solidity-0.8.24-green)
![Ethereum](https://img.shields.io/badge/Network-Sepolia-purple)
![License](https://img.shields.io/badge/License-MIT-yellow)

A decentralized credential verification and storage system built on Ethereum. ChainCred allows users to store verified credentials on the blockchain with IPFS file storage, ensuring immutability and transparency.

## 🌟 Features

- **🔐 Wallet Integration**: Connect via MetaMask
- **📤 IPFS Storage**: Store credential files on IPFS via web3.storage
- **⛓️ Blockchain Verification**: Immutable records on Sepolia testnet
- **📊 Verification Scores**: Assign trust scores (0-100) to credentials
- **🎨 Modern UI**: Beautiful React + TailwindCSS interface
- **⚡ Fast & Secure**: Built with Vite, TypeScript, and ethers.js

## 🏗️ Architecture

```
Frontend (React + Vite)
   ↓
MetaMask Wallet Connection
   ↓
IPFS Upload (web3.storage)
   ↓
Smart Contract (Sepolia)
   ↓
Blockchain Storage
   ↓
View Credentials
```

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** v18+ and npm
- **MetaMask** browser extension
- **Sepolia ETH** (get from [Sepolia Faucet](https://sepoliafaucet.com/))
- **Alchemy** or **Infura** account for RPC access
- **Web3.Storage** API token (from [web3.storage](https://web3.storage))

## 🚀 Quick Start

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd mainproj

# Install root dependencies (Hardhat)
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 2. Configure Environment Variables

#### Root Directory `.env`

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env`:

```env
PRIVATE_KEY=your_wallet_private_key_without_0x_prefix
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_ALCHEMY_KEY
ETHERSCAN_API_KEY=your_etherscan_api_key_optional
```

#### Frontend `.env`

```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:

```env
VITE_WEB3STORAGE_TOKEN=your_web3_storage_token_here
VITE_CONTRACT_ADDRESS=will_be_set_after_deployment
VITE_CHAIN_ID=11155111
VITE_NETWORK_NAME=Sepolia
```

### 3. Compile Smart Contract

```bash
# Compile the ChainCred contract
npx hardhat compile
```

Expected output:

```
Compiled 1 Solidity file successfully
```

### 4. Deploy to Sepolia

```bash
# Deploy to Sepolia testnet
npx hardhat run scripts/deploy.js --network sepolia
```

Expected output:

```
🚀 Starting ChainCred deployment...
📝 Deploying ChainCred contract...
✅ ChainCred deployed to: 0xYourContractAddress
📄 Contract ABI and address saved to frontend/src/utils/
```

**Important**: The deployment script automatically updates:

- `frontend/src/utils/contractAddress.json`
- `frontend/src/utils/contractABI.json`

### 5. Run Frontend

```bash
cd frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
mainproj/
├── contracts/
│   └── ChainCred.sol           # Main smart contract
├── scripts/
│   ├── deploy.js               # Deployment script
│   └── interact.js             # Interaction examples
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── WalletConnect.tsx
│   │   │   ├── UploadCredential.tsx
│   │   │   ├── ProfileViewer.tsx
│   │   │   └── CredentialCard.tsx
│   │   ├── context/
│   │   │   └── ContractContext.tsx
│   │   ├── utils/
│   │   │   ├── ipfsClient.ts
│   │   │   ├── contractABI.json
│   │   │   └── contractAddress.json
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── package.json
├── hardhat.config.js
├── package.json
├── .env
└── README.md
```

## 🔧 Smart Contract Functions

### `storeCredential(string ipfsHash, string title, uint256 score)`

Stores a new credential for the caller.

**Parameters:**

- `ipfsHash`: IPFS Content Identifier (CID)
- `title`: Credential title/name
- `score`: Verification score (0-100)

**Events:**

- `CredentialStored(address indexed user, string ipfsHash, string title, uint256 score, uint256 timestamp)`

### `getCredentials(address user)`

Retrieves all credentials for a specific address.

**Returns:**

- Array of `Credential` structs containing:
  - `ipfsHash`: IPFS CID
  - `title`: Credential title
  - `score`: Verification score
  - `timestamp`: Block timestamp

### `getCredentialCount(address user)`

Returns the total number of credentials for an address.

### `getCredentialByIndex(address user, uint256 index)`

Retrieves a specific credential by index.

## 🎨 Frontend Usage

### 1. Connect Wallet

Click "Connect Wallet" button → MetaMask will prompt for connection

### 2. Switch to Sepolia

If on wrong network, click "Switch to Sepolia" button

### 3. Upload Credential

1. **Select File**: Choose PDF, image, or document (max 10MB)
2. **Enter Title**: Provide a descriptive name
3. **Set Score**: Use slider to set verification score (0-100)
4. **Upload & Store**: Click button to:
   - Upload file to IPFS
   - Store CID + metadata on blockchain

### 4. View Credentials

All your stored credentials appear in the "My Credentials" section with:

- Credential title and score badge
- IPFS hash (click to copy)
- Timestamp
- Links to view on IPFS and Etherscan

## 🧪 Testing

### Local Hardhat Network

```bash
# Terminal 1: Start local node
npx hardhat node

# Terminal 2: Deploy to local network
npx hardhat run scripts/deploy.js --network localhost
```

### Interact with Contract

```bash
# Edit scripts/interact.js with your deployed address
npx hardhat run scripts/interact.js --network sepolia
```

## 📦 Key Dependencies

### Smart Contract Layer

- **Hardhat** `^2.19.5` - Development environment
- **ethers.js** `^6.10.0` - Ethereum library
- **@nomicfoundation/hardhat-toolbox** `^4.0.0` - Hardhat plugins

### Frontend Layer

- **React** `^18.2.0` - UI framework
- **Vite** `^5.1.0` - Build tool
- **ethers.js** `^6.10.0` - Blockchain interaction
- **web3.storage** `^4.5.5` - IPFS client
- **TailwindCSS** `^3.4.1` - Styling
- **TypeScript** `^5.3.3` - Type safety

## 🔐 Security Considerations

⚠️ **Important**: This is an MVP for development/testing purposes.

- **Never commit `.env` files** to version control
- **Use testnet only** - Do not deploy to mainnet without security audit
- **Private keys** should be kept secure and never shared
- **Web3.Storage tokens** should be regenerated periodically
- **Input validation** is basic - enhance for production

## 🌐 Deployment Checklist

- [ ] Get Sepolia ETH from faucet
- [ ] Create Alchemy/Infura account and get RPC URL
- [ ] Create web3.storage account and get API token
- [ ] Set up environment variables
- [ ] Compile smart contract
- [ ] Deploy to Sepolia testnet
- [ ] Verify contract on Etherscan (optional)
- [ ] Update frontend `.env` with contract address
- [ ] Test wallet connection
- [ ] Test file upload to IPFS
- [ ] Test credential storage on blockchain
- [ ] Test credential retrieval

## 📝 Verify Contract on Etherscan (Optional)

```bash
npx hardhat verify --network sepolia YOUR_CONTRACT_ADDRESS
```

## 🛠️ Troubleshooting

### MetaMask Not Detected

**Solution**: Ensure MetaMask extension is installed and enabled

### Wrong Network

**Solution**: Click "Switch to Sepolia" button or manually switch in MetaMask

### Transaction Failed

**Possible causes:**

- Insufficient Sepolia ETH (get more from faucet)
- Gas price too low (increase in MetaMask)
- Network congestion (wait and retry)

### IPFS Upload Failed

**Possible causes:**

- Invalid Web3.Storage token
- File size exceeds limit (10MB)
- Network connectivity issues

### Contract Not Loading

**Solution**: Ensure `contractABI.json` and `contractAddress.json` are populated after deployment

## 🔮 Future Enhancements (Not in MVP)

- 🤖 AI-powered resume parsing
- 🔍 Enhanced verification workflows
- 📧 Email notifications
- 👥 Multi-signature verification
- 🏢 Organization/issuer roles
- 📱 Mobile app
- 🌍 Mainnet deployment

## 📚 Resources

- [Hardhat Documentation](https://hardhat.org/docs)
- [ethers.js Documentation](https://docs.ethers.org/)
- [Web3.Storage Documentation](https://web3.storage/docs/)
- [Sepolia Testnet Faucet](https://sepoliafaucet.com/)
- [MetaMask Documentation](https://docs.metamask.io/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

## 📄 License

MIT License - see LICENSE file for details

## 👤 Support

For issues and questions:

- Open an issue on GitHub
- Check existing documentation
- Review Hardhat/ethers.js docs

---

**Built with ❤️ using Ethereum, IPFS, and Web3 Technologies**

🚀 **Happy Building!**
