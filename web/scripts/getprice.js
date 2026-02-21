const hre = require('hardhat')

async function main() {
  const vehicleNFT = await ethers.getContractFactory('VehicleNFT')
  // contract address
  const vehicleToken = await vehicleNFT.attach(
    '0x2e92555f82AA94B51456c91b8Fb40C1c291D82bB',
  )
  // new price
  const updateVehicleToken = await vehicleToken.getLatestPrice()
  console.log(updateVehicleToken)
}
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
