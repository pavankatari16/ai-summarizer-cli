#!/usr/bin/env node

import fs from "fs";
import readline from "readline";
import { summarizeText } from "./llm.js";
import { buildPrompt } from "./prompt.js";

const inputArg = process.argv[2];

const getInput = async () => {
  // File input
  if (inputArg && fs.existsSync(inputArg)) {
    return fs.readFileSync(inputArg, "utf-8");
  }

  // Pipe input
  if (!process.stdin.isTTY) {
    let data = "";
    for await (const chunk of process.stdin) {
      data += chunk;
    }
    return data;
  }

  // Manual input
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question("Paste your text:\n", (answer) => {
      rl.close();
      resolve(answer);
    });
  });
};

const main = async () => {
  try {
    const rawInput = await getInput();
    const text = rawInput.trim();

    // Validation
    if (!text) {
      console.error("❌ Input text is required.");
      process.exit(1);
    }

    console.log("\n⏳ Analyzing...\n");

    const result = await summarizeText(text, buildPrompt);

    // Output formatting
    console.log("=== SUMMARY ===");
    console.log(result.summary);

    console.log("\n=== KEY POINTS ===");
    result.keyPoints.forEach((point, index) => {
      console.log(`${index + 1}. ${point.charAt(0).toUpperCase() + point.slice(1)}`);
    });

    console.log("\n=== SENTIMENT ===");
    console.log(result.sentiment);

    console.log("\n✅ Done\n");

  } catch (err) {
    console.error("\n❌ Error:", err.message);
    process.exit(1);
  }
};

main();