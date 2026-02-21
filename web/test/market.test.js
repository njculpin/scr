const { expect } = require('chai')
const { ethers } = require('hardhat')

describe('Market', function () {
  let car
  this.beforeEach(async function () {
    const VehicleNFT = await ethers.getContractFactory('VehicleNFT')
    car = await VehicleNFT.deploy()
  })
  it('Car NFT Minted', async function () {
    const carPrice = await car.getPrice()
    console.log('car price', carPrice)
    // const [account1] = await ethers.getSigners();
    // expect(await car.balanceOf(account1.address)).to.equal(0);
    // const tokenURI = "https://www.test1.com/1";
    // await car.connect(account1).mintToken(tokenURI, {
    //   value: carPrice,
    // });
    // expect(await car.balanceOf(account1.address)).to.equal(1);
  })
})
