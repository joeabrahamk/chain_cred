import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { ethers, BrowserProvider, Contract, Signer } from "ethers";
import contractABI from "../utils/contractABI.json";
import contractAddressData from "../utils/contractAddress.json";

const CONTRACT_ADDRESS =
  import.meta.env.VITE_CONTRACT_ADDRESS || contractAddressData.address;
const SEPOLIA_CHAIN_ID = "0xaa36a7"; // 11155111 in decimal

export interface Credential {
  ipfsHash: string;
  title: string;
  score: bigint;
  timestamp: bigint;
}

interface ContractContextType {
  contract: Contract | null;
  signer: Signer | null;
  provider: BrowserProvider | null;
  isCorrectNetwork: boolean;
  storeCredential: (
    ipfsHash: string,
    title: string,
    score: number
  ) => Promise<any>;
  getCredentials: (address: string) => Promise<Credential[]>;
  switchToSepolia: () => Promise<void>;
}

const ContractContext = createContext<ContractContextType | undefined>(
  undefined
);

export function ContractProvider({ children }: { children: ReactNode }) {
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [signer, setSigner] = useState<Signer | null>(null);
  const [contract, setContract] = useState<Contract | null>(null);
  const [isCorrectNetwork, setIsCorrectNetwork] = useState(false);

  useEffect(() => {
    initializeProvider();
  }, []);

  const initializeProvider = async () => {
    if (typeof window.ethereum === "undefined") {
      console.error("MetaMask not installed");
      return;
    }

    try {
      const browserProvider = new BrowserProvider(window.ethereum);
      setProvider(browserProvider);

      const network = await browserProvider.getNetwork();
      const chainId = `0x${network.chainId.toString(16)}`;
      setIsCorrectNetwork(chainId === SEPOLIA_CHAIN_ID);

      const userSigner = await browserProvider.getSigner();
      setSigner(userSigner);

      if (contractABI && contractABI.length > 0) {
        const contractInstance = new Contract(
          CONTRACT_ADDRESS,
          contractABI,
          userSigner
        );
        setContract(contractInstance);
      } else {
        console.warn("Contract ABI not loaded. Deploy the contract first.");
      }

      // Listen for network changes
      window.ethereum.on("chainChanged", () => {
        window.location.reload();
      });
    } catch (error) {
      console.error("Error initializing provider:", error);
    }
  };

  const switchToSepolia = async () => {
    if (typeof window.ethereum === "undefined") return;

    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: SEPOLIA_CHAIN_ID }],
      });
    } catch (error: any) {
      // This error code indicates that the chain has not been added to MetaMask
      if (error.code === 4902) {
        try {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: SEPOLIA_CHAIN_ID,
                chainName: "Sepolia Testnet",
                nativeCurrency: {
                  name: "Sepolia ETH",
                  symbol: "ETH",
                  decimals: 18,
                },
                rpcUrls: ["https://rpc.sepolia.org"],
                blockExplorerUrls: ["https://sepolia.etherscan.io"],
              },
            ],
          });
        } catch (addError) {
          console.error("Error adding Sepolia network:", addError);
        }
      } else {
        console.error("Error switching to Sepolia:", error);
      }
    }
  };

  const storeCredential = async (
    ipfsHash: string,
    title: string,
    score: number
  ) => {
    if (!contract) {
      throw new Error("Contract not initialized");
    }

    try {
      console.log("📝 Storing credential on blockchain...");
      const tx = await contract.storeCredential(ipfsHash, title, score);
      console.log("⏳ Transaction sent:", tx.hash);

      const receipt = await tx.wait();
      console.log("✅ Transaction confirmed:", receipt.hash);

      return receipt;
    } catch (error) {
      console.error("❌ Error storing credential:", error);
      throw error;
    }
  };

  const getCredentials = async (address: string): Promise<Credential[]> => {
    if (!contract) {
      throw new Error("Contract not initialized");
    }

    try {
      console.log("📋 Fetching credentials for:", address);
      const credentials = await contract.getCredentials(address);
      console.log("✅ Retrieved credentials:", credentials);
      return credentials;
    } catch (error) {
      console.error("❌ Error fetching credentials:", error);
      throw error;
    }
  };

  const value = {
    contract,
    signer,
    provider,
    isCorrectNetwork,
    storeCredential,
    getCredentials,
    switchToSepolia,
  };

  return (
    <ContractContext.Provider value={value}>
      {children}
    </ContractContext.Provider>
  );
}

export function useContract() {
  const context = useContext(ContractContext);
  if (context === undefined) {
    throw new Error("useContract must be used within a ContractProvider");
  }
  return context;
}
