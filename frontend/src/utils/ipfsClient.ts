import { Web3Storage } from 'web3.storage';

const WEB3STORAGE_TOKEN = import.meta.env.VITE_WEB3STORAGE_TOKEN;

if (!WEB3STORAGE_TOKEN) {
  console.warn('⚠️ Web3.Storage token not found. Please add VITE_WEB3STORAGE_TOKEN to your .env file.');
}

/**
 * Create a Web3.Storage client instance
 */
function getClient(): Web3Storage {
  if (!WEB3STORAGE_TOKEN) {
    throw new Error('Web3.Storage token is required. Please set VITE_WEB3STORAGE_TOKEN in your .env file.');
  }
  return new Web3Storage({ token: WEB3STORAGE_TOKEN });
}

/**
 * Upload a file to IPFS via Web3.Storage
 * @param file - File to upload
 * @returns IPFS CID (Content Identifier)
 */
export async function uploadToIPFS(file: File): Promise<string> {
  try {
    const client = getClient();
    console.log('📤 Uploading file to IPFS:', file.name);
    
    const cid = await client.put([file], {
      name: file.name,
      maxRetries: 3,
    });
    
    console.log('✅ File uploaded successfully. CID:', cid);
    return cid;
  } catch (error) {
    console.error('❌ Error uploading to IPFS:', error);
    throw new Error(`Failed to upload file to IPFS: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Get the IPFS gateway URL for a CID
 * @param cid - IPFS Content Identifier
 * @param filename - Optional filename
 * @returns Gateway URL
 */
export function getIPFSUrl(cid: string, filename?: string): string {
  const baseUrl = `https://w3s.link/ipfs/${cid}`;
  return filename ? `${baseUrl}/${filename}` : baseUrl;
}

/**
 * Check if a file is a valid type for credential upload
 * @param file - File to check
 * @returns Boolean indicating if file type is valid
 */
export function isValidFileType(file: File): boolean {
  const validTypes = [
    'application/pdf',
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ];
  
  return validTypes.includes(file.type);
}

/**
 * Format file size to human-readable format
 * @param bytes - File size in bytes
 * @returns Formatted string
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}
