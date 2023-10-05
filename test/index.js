const { expect } = require("chai");
const bs58 = require("bs58");
const { ethers } = require("hardhat");
const { delay, fromBigNum, toBigNum, saveFiles, sign } = require("./utils.js");
var owner;
var userWallet;

var storeFront
var marketplace;
var NFTS = [];

//mock
var options = { gasPrice: toBigNum("1", 9) }
var testToken = { address: "0x7CaBf97c0397482bf4b2f95aA44c0db8deCE2E1E" };
var wETH = { address: "0x8Cd58E6f05085d8634e5C7148854FC82f0272a96" };

describe("Create UserWallet", function () {
  it("Create account", async function () {
    [owner, userWallet] = await ethers.getSigners();
    console.log(owner.address, userWallet.address);
  });

  // it("Multicall-Contract", async function () {
  //   const Factory = await ethers.getContractFactory("Multicall", options);
  //   const multicall = await Factory.deploy();
  //   await multicall.deployed();

  //   console.log("multicall::", multicall.address)
  // });

  // it("Test token", async function () {
  //   const Factory = await ethers.getContractFactory("Token");
  //   const TestToken = await Factory.deploy(toBigNum(3000000000));
  //   await TestToken.deployed();

  //   console.log("test_token::", TestToken.address)
  // });

  // it("WETH token", async function () {
  //   const Factory = await ethers.getContractFactory("WETH");
  //   const WETHToken = await Factory.deploy();
  //   await WETHToken.deployed();

  //   console.log("weth_token::", WETHToken.address);
  // });
});

// describe('nft-contracts', function () {
//   it("nft contracts", async function () {
//     const Factory = await ethers.getContractFactory("NFT");
//     for (var i = 0; i < 10; i++) {
//       const NFTContract = await Factory.deploy("NFT" + i, "NFT" + i, options);
//       await NFTContract.deployed();

//       console.log(NFTContract.address);
//       NFTS[i] = NFTContract.address;
//     }
//   });
// })

describe("deploy contract", function () {
  it("nft contracts", async function () {
    const Factory = await ethers.getContractFactory("NFT");
    NFTS[0] = await Factory.deploy("Picasso NFT", "pNFT", options);
    await NFTS[0].deployed();
  })

  it("marketplace contract", async function () {
    const Factory = await ethers.getContractFactory("Marketplace");
    marketplace = await Factory.deploy(wETH.address, options);
    await marketplace.deployed();
  });
});

describe("Save contracts", function () {
  it("save bytecode", async function () {
    const bytecode = { NFT: artifacts.readArtifactSync("NFT").bytecode, };
    await saveFiles("bytecode.json", JSON.stringify(bytecode, undefined, 4));
  });

  it("save abis", async function () {
    const abis = {
      NFT: artifacts.readArtifactSync("NFT").abi,
      Marketplace: artifacts.readArtifactSync("Marketplace").abi,
      TestToken: artifacts.readArtifactSync("ERC20").abi,
    };

    await saveFiles("abis.json", JSON.stringify(abis, undefined, 4));
  });

  it("save addresses", async function () {
    const addresses = {
      NFTS: NFTS[0].address,
      Marketplace: marketplace.address,
      TestToken: testToken.address,
      WETH: wETH.address,
    };

    await saveFiles("addresses.json", JSON.stringify(addresses, undefined, 4));
  });
});