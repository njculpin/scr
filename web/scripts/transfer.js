const hre = require('hardhat')

async function main() {
  const vehicleNFT = await ethers.getContractFactory('VehicleNFT')
  // contract address
  const vehicleToken = await vehicleNFT.attach(
    '0xD39baDa19Dd738D5d50dd77ef9e934D9C606609A',
  )
  // new owner address
  const updateVehicleToken = await vehicleToken.transferOwnership(
    '0x439aEd126b8A47d0cA05184ED77eDb75dBc49078',
  )
  console.log(updateVehicleToken)
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
