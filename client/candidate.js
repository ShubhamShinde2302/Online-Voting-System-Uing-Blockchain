// client/candidate.js

document.getElementById("candidateForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!contract) {
        alert("Please connect your wallet first.");
        return;
    }

    const name = document.getElementById("candName").value;
    const party = document.getElementById("candParty").value;
    const age = parseInt(document.getElementById("candAge").value);
    const gender = document.getElementById("candGender").value;

    try {
        const tx = await contract.candidateRegister(name, party, age, gender);
        document.getElementById("candidateStatus").innerText = "Transaction sent, waiting for confirmation...";
        await tx.wait();
        document.getElementById("candidateStatus").innerText = "Candidate successfully registered!";
    } catch (err) {
        console.error("Error registering candidate:", err);
        // const message = err.data?.message || err.message;
        document.getElementById("candidateStatus").innerText = "Error: Candidate already register / age < 18";
    }
});
