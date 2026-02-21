const hre = require('hardhat')

async function main() {
  const VehicleNFT = await ethers.getContractFactory('VehicleNFT')
  const vehicleToken = await VehicleNFT.attach(
    '0xB548b66C1B1A39F2Cbb4e68207fc412d94a96ad2',
  )
  const vehicleWithdraw = await vehicleToken.withdraw()
  console.log(vehicleWithdraw)
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
