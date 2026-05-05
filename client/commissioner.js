// Set voting time (startTime = now, duration from input)
async function setVotingTime() {
  const duration = parseInt(document.getElementById("duration").value);
  if (!contract) return alert("Connect wallet first.");

  const startTime = Math.floor(Date.now() / 1000); // current timestamp
  try {
    const tx = await contract.voteTime(startTime, duration);
    await tx.wait();
    document.getElementById("votingTimeMsg").textContent = "Voting started successfully.";
  } catch (error) {
    console.error("Set time error:", error);
    document.getElementById("votingTimeMsg").textContent = "Error: You are not from election Commission";//(error.data?.message || error.message);
  }
}

// Check voting status
async function checkVotingStatus() {
  if (!contract) return alert("Connect wallet first.");

  try {
    const status = await contract.votingStatus();
    document.getElementById("votingStatusMsg").textContent = `Voting Status: ${status}`;
  } catch (error) {
    console.error("Status error:", error);
    document.getElementById("votingStatusMsg").textContent = "Error: " + (error.data?.message || error.message);
  }
}

// Declare winner
async function declareResult() {
  if (!contract) return alert("Connect wallet first.");

  try {
    const tx = await contract.result();
    await tx.wait();
    document.getElementById("resultMsg").textContent = "Result declared successfully.";
  } catch (error) {
    console.error("Result error:", error);
    document.getElementById("resultMsg").textContent = "Error: You are not from election Commission "; //(error.data?.message || error.message);
  }
}

// Emergency stop
async function stopVoting() {
  if (!contract) return alert("Connect wallet first.");

  try {
    const tx = await contract.emergency();
    await tx.wait();
    document.getElementById("emergencyMsg").textContent = "Voting stopped due to emergency.";
  } catch (error) {
    console.error("Emergency error:", error);
    document.getElementById("emergencyMsg").textContent = "Error: " + (error.data?.message || error.message);
  }
}
// Check if result is declared and enable the button
async function checkIfResultDeclared() {
  if (!contract) return;

  try {
    const winner = await contract.winnerCandidate();
    const zeroAddress = "0x0000000000000000000000000000000000000000";

    if (winner.candidateAddress.toLowerCase() !== zeroAddress) {
      // Result declared → Enable the button
      document.getElementById("showWinnerBtn").disabled = false;
    } else {
      // Still no result
      document.getElementById("winnerDisplay").innerText = "Result has not been declared yet.";
    }
  } catch (err) {
    console.error("Error checking winner:", err);
  }
}

// Show winner details
async function showWinner() {
  if (!contract) return alert("Connect wallet first.");

  try {
    const winner = await contract.winnerCandidate();

    if (winner.candidateAddress === "0x0000000000000000000000000000000000000000") {
      document.getElementById("winnerDisplay").innerText = "Result has not been declared yet.";
      return;
    }

    document.getElementById("winnerDisplay").innerHTML = `
      <h3>🏆 Winner Details</h3>
      Name: ${winner.name}<br>
      Party: ${winner.party}<br>
      Age: ${winner.age}<br>
      Gender: ${winner.gender}<br>
      Address: ${winner.candidateAddress}<br>
      Votes: ${winner.votes}
    `;
  } catch (err) {
    console.error("Error fetching winner:", err);
    document.getElementById("winnerDisplay").innerText = "Failed to fetch winner.";
  }
}

window.addEventListener("load", async () => {
  await connectWallet();         // From app.js
  await checkIfResultDeclared(); // From commissioner.js
});
