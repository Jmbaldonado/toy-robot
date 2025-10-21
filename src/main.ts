#!/usr/bin/env ts-node
import readline from 'readline';
import chalk from 'chalk';
import { Robot } from './robot';
import { Table } from './table';
import { Direction } from './types';

const table = new Table(5, 5);
const robot = new Robot(table);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: chalk.blueBright('🤖 Enter command: '),
});

function renderHeader() {
  console.log(chalk.bold.cyan('\n=== 🧭 TOY ROBOT SIMULATOR ==='));
  console.log(
    chalk.gray(
      'Commands: ' +
        chalk.yellow('PLACE X,Y,DIRECTION') +
        ' | ' +
        chalk.yellow('MOVE') +
        ' | ' +
        chalk.yellow('LEFT') +
        ' | ' +
        chalk.yellow('RIGHT') +
        ' | ' +
        chalk.yellow('REPORT') +
        ' | ' +
        chalk.red('EXIT') +
        '\n',
    ),
  );
}

function renderTable() {
  const state = (robot as any).position;
  const direction = (robot as any).direction;
  const width = table.width;
  const height = table.height;

  console.log(chalk.bold.cyan('🗺️  TABLE (5x5):\n'));

  const symbols: Record<Direction, string> = {
    NORTH: '⬆️ ',
    EAST: '➡️ ',
    SOUTH: '⬇️ ',
    WEST: '⬅️ ',
  };

  for (let y = height - 1; y >= 0; y--) {
    let row = '';
    for (let x = 0; x < width; x++) {
      if (state && state.x === x && state.y === y) {
        const icon = symbols[direction as Direction] || '🤖';
        row += chalk.bgYellow.black(` ${icon} `);
      } else {
        row += chalk.bgGray(' . ');
      }
    }
    console.log(row);
  }

  console.log(
    chalk.gray('\nLegend: ') + chalk.bgYellow.black(' 🤖 Robot ') + chalk.gray(' | ') + chalk.bgGray(' . Empty cell\n'),
  );
}

function handleInput(input: string) {
  const line = input.trim().toUpperCase();
  let output = '';

  if (line.startsWith('PLACE')) {
    const match = line.match(/^PLACE\s+(\d+),(\d+),(NORTH|EAST|SOUTH|WEST)$/);
    if (match) {
      const [, xStr, yStr, dir] = match;
      output = robot.place(Number(xStr), Number(yStr), dir as Direction);
    } else {
      output = chalk.red('⚠️ Invalid PLACE command format.');
    }
  } else if (line === 'MOVE') {
    output = robot.move();
  } else if (line === 'LEFT') {
    output = robot.left();
  } else if (line === 'RIGHT') {
    output = robot.right();
  } else if (line === 'REPORT') {
    output = robot.report();
  } else if (line === 'EXIT') {
    console.log(chalk.magentaBright('👋 Exiting... Goodbye!\n'));
    rl.close();
    return;
  } else {
    output = chalk.red('⚠️ Unknown command.');
  }

  console.clear();
  renderHeader();
  console.log(output);
  renderTable();
  rl.prompt();
}

// --- Initial render ---
console.clear();
renderHeader();
renderTable();
rl.prompt();
rl.on('line', handleInput);
