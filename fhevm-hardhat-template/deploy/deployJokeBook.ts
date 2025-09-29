import { DeployFunction } from "hardhat-deploy/types";
import { HardhatRuntimeEnvironment } from "hardhat/types";

const func: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  const deployedJokeBook = await deploy("JokeBook", {
    from: deployer,
    log: true,
  });

  console.log(`JokeBook contract: `, deployedJokeBook.address);
};
export default func;
func.id = "deploy_jokeBook"; // id required to prevent reexecution
func.tags = ["JokeBook"];
