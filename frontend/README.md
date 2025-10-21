# ChainCred Frontend

React + Vite + TailwindCSS + TypeScript frontend for the ChainCred decentralized credential system.

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your values

# Run development server
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## Environment Variables

Required in `.env`:

```
VITE_WEB3STORAGE_TOKEN=your_web3_storage_api_token
VITE_CONTRACT_ADDRESS=deployed_contract_address
VITE_CHAIN_ID=11155111
VITE_NETWORK_NAME=Sepolia
```

## Features

- MetaMask wallet connection
- IPFS file upload via web3.storage
- Smart contract interaction with ethers.js
- Credential management UI
- Dark mode support
- Responsive design

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **ethers.js** - Ethereum interaction
- **web3.storage** - IPFS client
