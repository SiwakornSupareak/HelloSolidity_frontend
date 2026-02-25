const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SimpleMathV2", function () {

    let SimpleMathV2; //Factory
    let SimpleMath;   //Proxy Object

    beforeEach(async () => {
        SimpleMathV2 = await ethers.getContractFactory("SimpleMathV2");
        SimpleMath = await SimpleMathV2.deploy();
    });

    it("should set the new value of x", async() => {
        const newX = 10;
        const tx = await SimpleMath.setX(newX);
        await tx.wait();
        const x = await SimpleMath.x();
        expect(x).to.equal(newX);

    });
    
    it("should add two numbers together", async() => {
        expect(await SimpleMath.add(5, 6)).to.be.equal(11);
    });

    it("should subtract two numbers", async() => {
        expect(await SimpleMath.subtract(6, 5)).to.be.equal(1);
    });

    it("should multiply two numbers", async() => {
        expect(await SimpleMath.multiply(6, 5)).to.be.equal(30);
    });

    it("should divide the number by another number", async () => {
    expect(await SimpleMath.divide(6, 6)).to.equal(1);
    });
    it("Should square a number", async () => {
        expect(await simpleMath.square(5)).to.be.equal(25);
    });
    
    it("should calculate positive exponent", async () => {
        const result = await SimpleMath.power(2, 4);
        expect(result).to.equal(16);
    });

    it("should calculate negative base", async () => {
        const result = await SimpleMath.power(-2, 2);
        expect(result).to.equal(-4);
    });

    it("should calculate negative exponent (fixed-point 1e18)", async () => {
        const result = await SimpleMath.power(-2, -2);

        // -0.25 in 1e18 scale
        const expected = ethers.parseUnits("-0.25", 18);

        expect(result).to.equal(expected);
    });
});
