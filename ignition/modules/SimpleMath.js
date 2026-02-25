// This setup uses Hardhat Ignition to manage smart contract deployments.
// Learn more about it at https://hardhat.org/ignition

const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("SimpleMathModule", (m) => {
  
  const simpleMath = m.contract("SimpleMathV2")

  return { simpleMath };
});
