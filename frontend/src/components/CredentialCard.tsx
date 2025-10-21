import { Credential } from "../context/ContractContext";
import { getIPFSUrl } from "../utils/ipfsClient";

interface CredentialCardProps {
  credential: Credential;
  index: number;
}

export default function CredentialCard({
  credential,
  index,
}: CredentialCardProps) {
  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) * 1000);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getScoreColor = (score: bigint) => {
    const numScore = Number(score);
    if (numScore >= 80)
      return "text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900";
    if (numScore >= 60)
      return "text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900";
    return "text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900";
  };

  const getScoreBadge = (score: bigint) => {
    const numScore = Number(score);
    if (numScore >= 80) return "✓ Verified";
    if (numScore >= 60) return "⚠ Review";
    return "✗ Low Score";
  };

  const ipfsUrl = getIPFSUrl(credential.ipfsHash);

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-md transition-shadow bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-750">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-center space-x-3 mb-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 text-sm font-semibold">
              {index + 1}
            </span>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {credential.title}
            </h3>
          </div>

          {/* IPFS Hash */}
          <div className="mb-3">
            <div className="flex items-center space-x-2">
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
              <span className="text-xs font-mono text-gray-600 dark:text-gray-400">
                {credential.ipfsHash.substring(0, 20)}...
                {credential.ipfsHash.substring(credential.ipfsHash.length - 8)}
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(credential.ipfsHash);
                  alert("IPFS hash copied to clipboard!");
                }}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                title="Copy IPFS hash"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Metadata */}
          <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center space-x-1">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{formatDate(credential.timestamp)}</span>
            </div>
          </div>
        </div>

        {/* Score Badge */}
        <div className="flex flex-col items-end space-y-2">
          <div
            className={`px-3 py-1 rounded-full text-xs font-semibold ${getScoreColor(
              credential.score
            )}`}
          >
            {getScoreBadge(credential.score)}
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {Number(credential.score)}
            <span className="text-sm text-gray-500 dark:text-gray-400">
              /100
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 flex space-x-2">
        <a
          href={ipfsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
          <span>View on IPFS</span>
        </a>
        <a
          href={`https://sepolia.etherscan.io/search?q=${credential.ipfsHash}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 text-sm font-medium rounded-lg transition-colors"
          title="View on Etherscan"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
            <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
