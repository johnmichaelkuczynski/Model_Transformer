#!/usr/bin/env node

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

async function installChromium() {
  const playwrightEntry = fileURLToPath(import.meta.resolve('playwright'));
  const playwrightCli = path.join(path.dirname(playwrightEntry), 'cli.js');

  console.log('R1 browser is missing. Installing the matching Chromium build...');

  await new Promise((resolve, reject) => {
    const installer = spawn(process.execPath, [playwrightCli, 'install', 'chromium'], {
      stdio: 'inherit',
    });

    installer.once('error', reject);
    installer.once('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Chromium installation failed with exit code ${code}`));
    });
  });
}

if (!fs.existsSync(chromium.executablePath())) {
  await installChromium();
}

await import('./run.mjs');