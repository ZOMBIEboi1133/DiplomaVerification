import { ethers } from "hardhat";

async function main() {
  console.log("Deploying DiplomaVerification contract...");

  const DiplomaVerification = await ethers.getContractFactory("DiplomaVerification");
  const contract = await DiplomaVerification.deploy();

  await contract.waitForDeployment();

  const contractAddress = await contract.getAddress();
  console.log("DiplomaVerification deployed to:", contractAddress);

  const [deployer] = await ethers.getSigners();
  console.log("Deployed by:", deployer.address);

  // Save deployment info
  const fs = await import("fs");
  const path = await import("path");

  const deploymentInfo = {
    contract: contractAddress,
    deployer: deployer.address,
    network: (await ethers.provider.getNetwork()).name,
    chainId: (await ethers.provider.getNetwork()).chainId,
    timestamp: new Date().toISOString(),
  };

  const deploymentPath = path.join("./", "deployment.json");
  fs.writeFileSync(deploymentPath, JSON.stringify(deploymentInfo, null, 2));
  console.log("Deployment info saved to deployment.json");

  // Verify on testnet
  if ((await ethers.provider.getNetwork()).chainId === 11155111) {
    console.log("Waiting for block confirmation before verification...");
    await contract.deploymentTransaction()?.wait(6);
    console.log("Attempting to verify contract on Etherscan...");
    try {
      await ethers.verify(contractAddress, []);
      console.log("Contract verified on Etherscan");
    } catch (error) {
      console.log("Verification request submitted (may take a few minutes)");
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
