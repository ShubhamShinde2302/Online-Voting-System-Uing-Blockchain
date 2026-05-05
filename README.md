# Online-Voting-System-Using-Blockchain

Decentralized Voting System
A secure, transparent, and tamper-proof electronic voting application built on the Ethereum Blockchain. This project utilizes smart contracts to manage the election lifecycle, ensuring "one person, one vote" integrity and verifiable results.  

🚀 Features
Role-Based Access: Specialized interfaces and permissions for the Election Commissioner, Candidates, and Voters.

Secure Registration: Automated verification logic to handle registration for both candidates and voters.

Time-Bound Elections: The Commissioner can set specific start and end times for the voting period.

Emergency Controls: Includes a "stop voting" feature for the Commissioner to handle emergency situations.

Real-time Results: Automated tallying and winner determination once the election concludes.

🛠️ Tech Stack
Smart Contract: Solidity (v0.7.0 to 0.9.0).  

IDE: Remix Online IDE.

Blockchain Network: Sepolia Testnet.

Wallet: MetaMask.

Frontend: HTML, CSS, JavaScript (Web3.js/Ethers.js integration).
Project/
├── client/                 # Frontend files
│   ├── index.html          # Main landing page
│   ├── voter.html          # Voter registration & voting portal
│   ├── candidate.html      # Candidate registration portal
│   ├── commissioner.html   # Admin dashboard
│   ├── app.js              # Main logic & blockchain interaction[cite: 2]
│   ├── abi.json            # Contract Application Binary Interface[cite: 2]
│   └── style.css           # UI Styling[cite: 2]
└── contracts/
    └── Vote.sol            # Main Solidity smart contract[cite: 1, 2]

⚙️ Setup & Deployment
1. Smart Contract Deployment (Remix IDE)
Open Remix IDE.

Create a new file named Vote.sol and paste the contract code.  

Compile using version 0.8.0 or higher.  

In the Deploy & Run Transactions tab:

Set Environment to Injected Provider - MetaMask.

Ensure MetaMask is connected to the Sepolia Test Network.

Click Deploy.

Copy the Contract Address and the ABI for the frontend[cite: 2].

2. Frontend Configuration
Navigate to the client/ folder[cite: 2].

Open abi.json and paste your contract's ABI[cite: 2].

In app.js (or your configuration file), update the contractAddress variable with your deployed address[cite: 2].

3. Running the App
Use a local server (like Live Server in VS Code) to open index.html[cite: 2].

Ensure MetaMask is active and has Sepolia ETH for gas fees.

📜 Contract Overview
The Vote.sol contract contains the following core logic:

Registration: Validates age and prevents duplicate entries for participants.

Voting: Checks if the election is active and if the voter has already participated.

Results: Calculates the winner by finding the candidate with the maximum votes.
