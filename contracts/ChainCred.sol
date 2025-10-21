// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title ChainCred
 * @dev Decentralized credential verification and storage system
 * @notice This contract stores verified credentials with IPFS hashes
 */
contract ChainCred {
    struct Credential {
        string ipfsHash;
        string title;
        uint256 score;
        uint256 timestamp;
    }

    // Mapping from user address to their credentials
    mapping(address => Credential[]) private userCredentials;

    // Events
    event CredentialStored(
        address indexed user,
        string ipfsHash,
        string title,
        uint256 score,
        uint256 timestamp
    );

    /**
     * @dev Store a new credential for the sender
     * @param _ipfsHash IPFS content identifier (CID) for the credential file
     * @param _title Title or name of the credential
     * @param _score Verification score (0-100)
     */
    function storeCredential(
        string memory _ipfsHash,
        string memory _title,
        uint256 _score
    ) public {
        require(bytes(_ipfsHash).length > 0, "IPFS hash cannot be empty");
        require(bytes(_title).length > 0, "Title cannot be empty");
        require(_score <= 100, "Score must be between 0 and 100");

        Credential memory cred = Credential({
            ipfsHash: _ipfsHash,
            title: _title,
            score: _score,
            timestamp: block.timestamp
        });

        userCredentials[msg.sender].push(cred);

        emit CredentialStored(
            msg.sender,
            _ipfsHash,
            _title,
            _score,
            block.timestamp
        );
    }

    /**
     * @dev Get all credentials for a specific user
     * @param user Address of the user
     * @return Array of credentials
     */
    function getCredentials(
        address user
    ) public view returns (Credential[] memory) {
        return userCredentials[user];
    }

    /**
     * @dev Get the number of credentials for a user
     * @param user Address of the user
     * @return Number of credentials
     */
    function getCredentialCount(address user) public view returns (uint256) {
        return userCredentials[user].length;
    }

    /**
     * @dev Get a specific credential by index
     * @param user Address of the user
     * @param index Index of the credential
     * @return Credential at the specified index
     */
    function getCredentialByIndex(
        address user,
        uint256 index
    ) public view returns (Credential memory) {
        require(index < userCredentials[user].length, "Index out of bounds");
        return userCredentials[user][index];
    }
}
