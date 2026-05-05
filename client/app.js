// client/app.js

let provider;
let signer;
let contract;
let abi;

const CONTRACT_ADDRESS = "0x614874B329049F8DD5aC43ec11473e91B7929704"; // Replace with your contract address

// Connect to MetaMask
async function connectWallet() {
    if (typeof window.ethereum !== "undefined") {
        try {
            provider = new ethers.providers.Web3Provider(window.ethereum);
            await provider.send("eth_requestAccounts", []);
            signer = provider.getSigner();

            abi = await fetch("./abi.json").then(res => res.json());
            contract = new ethers.Contract(CONTRACT_ADDRESS, abi, signer);

            alert("Wallet connected!");

            // ✅ Load candidates (if voter page)
            const candidateListContainer = document.getElementById("candidateList");
            if (candidateListContainer) {
                loadCandidates();
            }

            // ✅ Check if this address is already registered
            await checkRegisteredVoter();

        } catch (error) {
            console.error("Error connecting wallet:", error);
            alert("Wallet connection failed.");
        }
    } else {
        alert("Please install MetaMask");
    }
}



// Register voter
async function registerVoter(event) {
    event.preventDefault(); // Prevent form submission reload

    const name = document.getElementById("voterName").value;
    const age = parseInt(document.getElementById("voterAge").value);
    const gender = document.getElementById("voterGender").value;

    if (!contract) {
        alert("Connect wallet first.");
        return;
    }

    try {
        const tx = await contract.voterRegister(name, age, gender);
        await tx.wait();
        console.log("Transaction confirmed");

        document.getElementById("registerMsg").textContent = "Registration successful!";
        document.getElementById("voterRegisterForm").reset();
        setTimeout(() => {
            document.getElementById("registerMsg").textContent = "";
        }, 4000);

    } catch (error) {
        console.error("Registration error:", error);
        // document.getElementById("registerMsg").textContent = "Error: " + (error.data?.message || error.message);
        document.getElementById("registerMsg").textContent = "voter is already registered";
        setTimeout(() => {
            document.getElementById("registerMsg").textContent = "";
        }, 4000);
    }
}

// Load candidate list
async function loadCandidates() {
    if (!contract){
        console.warn("Contract not initialized. Please connect your wallet first.");
        return;
    } 

    try {
        const candidates = await contract.candidateList();
        const list = document.getElementById("candidateList");
        list.innerHTML = "";

        candidates.forEach((cand) => {
            const li = document.createElement("li");
            li.textContent = `ID: ${cand.candidateId} | Name: ${cand.name} | Party: ${cand.party}`;
            list.appendChild(li);
        });
    } catch (error) {
        console.error("Error loading candidates:", error);
    }
}

// Cast vote
async function castVote() {
    const voterId = parseInt(document.getElementById("voterId").value);
    const candidateId = parseInt(document.getElementById("candidateId").value);

    if (!contract) {
        alert("Connect wallet first.");
        return;
    }

    try {
        const tx = await contract.vote(voterId, candidateId);
        await tx.wait();
        document.getElementById("voteMsg").textContent = "Vote cast successfully!";
    } catch (error) {
        console.error("Vote error:", error);
        document.getElementById("voteMsg").textContent = "Error: " + (error.data?.message || error.message);
    }
}

// Wire buttons
window.addEventListener("load", () => {
    const connectBtn = document.getElementById("connectWalletBtn");
    if (connectBtn) {
        connectBtn.addEventListener("click", connectWallet);
    }

    const voterForm = document.getElementById("voterRegisterForm");
    if (voterForm) {
        voterForm.addEventListener("submit", registerVoter);
    }

    const voteBtn = document.getElementById("voteBtn");
    if (voteBtn) {
        voteBtn.addEventListener("click", castVote);
    }

    // Optional: listen for wallet account changes
    if (window.ethereum) {
        window.ethereum.on("accountsChanged", async () => {
            await connectWallet();        // Reconnect
            await checkRegisteredVoter(); // Check for current account
        });
    }
});


async function checkRegisteredVoter() {
  // If not on voter page, exit early
  const registerMsg = document.getElementById("registerMsg");
  const voterForm = document.getElementById("voterRegisterForm");
  if (!registerMsg || !voterForm) return;

  if (!contract || !signer) return;

  try {
    const userAddress = await signer.getAddress();
    const voters = await contract.voterList();

    const matchedVoter = voters.find(voter => voter.voterAddress.toLowerCase() === userAddress.toLowerCase());

    if (matchedVoter) {
      registerMsg.innerHTML = `
        ✅ Already registered!<br>
        Name: ${matchedVoter.name}<br>
        Age: ${matchedVoter.age}<br>
        Gender: ${matchedVoter.gender}<br>
        Voter ID: ${matchedVoter.voterId}
      `;
      voterForm.style.display = "none"; // Hide form
    } else {
      registerMsg.textContent = "Not registered yet. Please register.";
      voterForm.style.display = "block"; // Show form
    }

  } catch (err) {
    console.error("Error checking voter:", err);
    registerMsg.textContent = "Failed to check registration status.";
  }
}




