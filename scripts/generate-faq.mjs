#!/usr/bin/env node

/**
 * FAQ Answer Generation Script
 * Calls the YALA API endpoint to generate answers for all FAQ questions.
 * Run on the VPS: node scripts/generate-faq.mjs
 */

import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const API_URL = process.env.API_URL || 'http://localhost:3080/api/chat';
const CONCURRENCY = 3; // Process 3 at a time to avoid overloading
const DELAY_MS = 2000; // Delay between batches

async function callYala(question) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      module: 'yala',
      message: question,
      history: [],
    }),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  // Parse SSE stream
  const text = await response.text();
  const lines = text.split('\n');
  let fullAnswer = '';

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('data: ') && !trimmed.includes('[DONE]')) {
      try {
        const parsed = JSON.parse(trimmed.slice(6));
        if (parsed.text) {
          fullAnswer += parsed.text;
        }
      } catch {
        // Skip malformed lines
      }
    }
  }

  return fullAnswer.trim();
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function processBatch(batch) {
  return Promise.all(
    batch.map(async (item) => {
      try {
        console.log(`  [${item.id}/100] "${item.question.substring(0, 50)}..."`);
        const answer = await callYala(item.question);
        return { ...item, answer };
      } catch (error) {
        console.error(`  ERROR [${item.id}]: ${error.message}`);
        return { ...item, answer: 'Hindi available ang sagot sa tanong na ito ngayon. Mangyaring pumunta sa Municipal Hall ng Pitogo para sa tulong.' };
      }
    })
  );
}

async function main() {
  console.log('=== FAQ Answer Generation ===');
  console.log(`API URL: ${API_URL}`);
  console.log('');

  // Load questions
  const questionsPath = join(__dirname, '..', 'src', 'lib', 'data', 'faq-questions.json');
  const questions = JSON.parse(readFileSync(questionsPath, 'utf-8'));
  console.log(`Loaded ${questions.length} questions`);
  console.log('');

  const results = [];

  // Process in batches
  for (let i = 0; i < questions.length; i += CONCURRENCY) {
    const batch = questions.slice(i, i + CONCURRENCY);
    console.log(`Processing batch ${Math.floor(i / CONCURRENCY) + 1}/${Math.ceil(questions.length / CONCURRENCY)}...`);

    const batchResults = await processBatch(batch);
    results.push(...batchResults);

    // Delay between batches
    if (i + CONCURRENCY < questions.length) {
      await sleep(DELAY_MS);
    }
  }

  // Save results
  const outputPath = join(__dirname, '..', 'src', 'lib', 'data', 'faq-data.json');
  writeFileSync(outputPath, JSON.stringify(results, null, 2), 'utf-8');

  console.log('');
  console.log(`Done! ${results.length} FAQ answers saved to: ${outputPath}`);

  // Stats
  const withAnswers = results.filter((r) => r.answer && !r.answer.includes('Hindi available'));
  console.log(`Successfully answered: ${withAnswers.length}/${results.length}`);
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
