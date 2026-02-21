// SPDX-License-Identifier: MIT
pragma solidity ^0.8.7;

import "hardhat/console.sol";
import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/*
   ______  ___  ________________  ________________  __
  / __/ / / / |/ / __/ __/_  __/ / ___/  _/_  __\ \/ /
 _\ \/ /_/ /    _\ \/ _/  / /   / /___/ /  / /   \  / 
/___/\____/_/|_/___/___/ /_/    \___/___/ /_/    /_/ 

*/                                                

contract LandNFT is ERC721URIStorage, Ownable {

    uint public tokenCount;

    using Counters for Counters.Counter;
    Counters.Counter private _tokenIds;

    uint256 public price = 0.001 ether;
    bool public paused = false;

    constructor() ERC721("Sunset City Land", "SCL") {}

    function mintToken(string memory tokenURI) public payable returns (uint256) {
        _tokenIds.increment();
        uint256 newItemId = _tokenIds.current();
        require(!paused, "the contract is paused");
        require(msg.value >= price, "Not enough Matic sent; check price!");
        _safeMint(msg.sender, newItemId);
        _setTokenURI(newItemId, tokenURI);
        return newItemId;
    }

    function mint(string memory tokenURI, address _recipient) external payable {
        _tokenIds.increment();
        uint256 newItemId = _tokenIds.current();
        require(!paused, "the contract is paused");
        require(msg.value >= price, "Not enough Matic sent; check price!");
        _safeMint(_recipient, newItemId);
        _setTokenURI(newItemId, tokenURI);
    }

    function getTokenCount() public view returns(uint256){
        return _tokenIds.current();
    }

    function setTokenURI(uint256 itemId, string memory tokenURI) public onlyOwner {
        _setTokenURI(itemId, tokenURI);
    }

    function setPrice(uint256 _newPrice) public onlyOwner {
        price = _newPrice;
    }

    function getPrice() public view returns (uint256) {
        return price;
    }

    function pause(bool _state) public onlyOwner {
        paused = _state;
    }

    function withdraw() public payable onlyOwner {    
        (bool os, ) = payable(owner()).call{value: address(this).balance}("");
        require(os);
    }
}