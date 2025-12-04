#!/usr/bin/env node
import { Command } from 'commander';
import LLM from '@syntra/core';

const program = new Command();
program.name('syntra').version('1.0.0');

program
  .command('generate <prompt>')
  .description('Generate text')
  .action(async (prompt) => {
    const llm = new LLM();
    const res = await llm.generate({ prompt });
    console.log(res.text);
  });

program
  .command('stream <prompt>')
  .description('Stream tokens')
  .action(async (prompt) => {
    const llm = new LLM();
    for await (const t of llm.stream({ prompt })) {
      if (t.done) break;
      process.stdout.write(t.token);
    }
    console.log();
  });

program.parse(process.argv);
