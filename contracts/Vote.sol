// SPDX-License-Identifier: GPL-3.0

pragma solidity >=0.7.0 <0.9.0;

contract Vote {

    struct Voter {
        string name;
        uint age;
        uint voterId;
        string gender;
        uint voteCandidateId; //candidate id to whom voter had voted
        address voterAddress;
    }

    struct Candidate {
        string name;
        string party;
        uint age; 
        string gender;
        uint candidateId;
        address candidateAddress;
        uint votes; // number of votes to a candidate.
    }

    address electionCommission;
    address public winner;

    uint nextVoterId = 1; // voter id for voters
    uint nextCandidateId = 1; //candidate id for candidate 

    uint startTime; // start time of election
    uint endTime; //end time of election

    mapping(uint => Voter) voterDetails; // Details of voter
    mapping(uint => Candidate) candidateDetails;// Details of candidate 
    bool stopVoting; //this for an emergency situation to stop voting 

    constructor(){
        electionCommission = msg.sender;
    }

    modifier isVotingOver() {
        require(endTime > block.timestamp && stopVoting!= true, "voting is over");
        _;
    }

    modifier onlyCommisioner() {
        require(msg.sender == electionCommission, "You are not from election Commission");
        _;
    }

    function candidateRegister(
        string calldata _name,
        string calldata _party,
        uint age,
        string calldata _gender
    )external {
        require(age >= 18, "You are under 18");
        require(candidateVerification(msg.sender), "You are already registered");
        candidateDetails[nextCandidateId]= Candidate({
            name : _name,
            party: _party,
            age: age,
            gender: _gender,
            candidateId: nextCandidateId,
            candidateAddress: msg.sender,
            votes: 0
        });
        nextCandidateId++;
    }


    function candidateVerification(address _person) internal view returns(bool){
        for(uint candidateId = 1; candidateId < nextCandidateId; candidateId++){
            if(candidateDetails[candidateId].candidateAddress == _person){
                return false;
            }
        }
        return true;
    }
    
    function candidateList() public view returns(Candidate[] memory){
        Candidate[] memory candidateArr = new Candidate[](nextCandidateId-1);

        for(uint i = 1; i < nextCandidateId; i++){
            candidateArr[i-1] = candidateDetails[i];// transferring data from mapping to array
        }
        return candidateArr;
    }

    function voterRegister(
        string calldata _name, 
        uint age, 
        string calldata gender)external {
            require (age >= 18,"You are under 18");
            require(voterVerification(msg.sender),"You are already registered");
            voterDetails[nextVoterId] = Voter({
                name: _name,
                age : age,
                voterId : nextVoterId,
                gender: gender,
                voterAddress:msg.sender,
                voteCandidateId: 0
            });
            nextVoterId++;
    }

    function voterVerification(address _voter) internal view returns (bool) {
        for(uint i = 1; i < nextVoterId; i++){
            if(_voter == voterDetails[i].voterAddress){
                return false;
            }
        }
        return true;
    }

    function voterList() public view returns (Voter[] memory){
        Voter[] memory voterArr = new Voter[](nextVoterId);
        
        for(uint i = 1; i < nextVoterId; i++){
            voterArr[i-1] = voterDetails[i];
        }
        return voterArr;
    }

    function vote(uint _voterId, uint _candidateId)external isVotingOver(){
        // vote should be allowed only when voting has started
        require(voterDetails[_voterId].voterAddress == msg.sender, "You are not a voter");
        require(_candidateId > 0 && _candidateId < 3, "candidate id is not valid");
        require(startTime != 0, "Voting has not Started");
        require(nextCandidateId == 3, "Candidates have not registered");
        require(voterDetails[_voterId].voteCandidateId == 0, "Voter has already Voted");
        voterDetails[_voterId].voteCandidateId =_candidateId;
        candidateDetails[_candidateId].votes++;
        // voting should happend only when 2 candidates are registered 
        // one vote one voter
    }

    function voteTime(uint _startTime, uint duration) external onlyCommisioner(){
        startTime = _startTime;
        endTime = _startTime + duration;
    }

    function votingStatus() public view returns (string memory){
        if(startTime == 0){
            return "Voting has not Started";
        }
        else if((endTime > block.timestamp) && stopVoting != true){
            return "Voting in progress";
        } else{
            return "Voting has ended";
        }
    }

    function result() external onlyCommisioner{
        uint max = 0;

        for(uint i = 1; i<nextCandidateId; i++){
            if(candidateDetails[i].votes > max){
                max = candidateDetails[i].votes;
                winner = candidateDetails[i].candidateAddress;
            }
        }

    }

    function emergency () public onlyCommisioner{
        stopVoting =true;
    }


}