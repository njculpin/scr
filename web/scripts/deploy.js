const hre = require('hardhat')

async function main() {
  const VehicleNFT = await ethers.getContractFactory('VehicleNFT')
  const vehicle = await VehicleNFT.deploy()
  console.log('VehicleNFT deployed to:', vehicle.address)
  saveFrontendFiles(vehicle, 'VehicleNFT')
}

function saveFrontendFiles(contract, name) {
  const fs = require('fs')
  const contractsDir = __dirname + '/../contracts/data'
  console.log('contractsDir', contractsDir)

  if (!fs.existsSync(contractsDir)) {
    fs.mkdirSync(contractsDir)
  }
  fs.writeFileSync(
    contractsDir + `/${name}-address.json`,
    JSON.stringify({ address: contract.address }, undefined, 2),
  )
  const contractArtifact = artifacts.readArtifactSync(name)
  fs.writeFileSync(
    contractsDir + `/${name}.json`,
    JSON.stringify(contractArtifact, null, 2),
  )
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
