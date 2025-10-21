import { Table } from './table';
import { Direction, Position } from './types';

const DIRECTIONS: Direction[] = ['NORTH', 'EAST', 'SOUTH', 'WEST'];

export class Robot {
  private position?: Position;
  private direction?: Direction;

  constructor(private readonly table: Table) {}

  place(x: number, y: number, direction: Direction): string {
    if (!this.table.isValidPosition(x, y)) {
      return `❌ Invalid PLACE command — (${x}, ${y}) is off the table.`;
    }
    this.position = { x, y };
    this.direction = direction;
    return `✅ Placed at (${x}, ${y}) facing ${direction}.`;
  }

  move(): string {
    if (!this.isPlaced()) return '⚠️ Robot not placed yet.';

    const { x, y } = this.position!;
    let newX = x;
    let newY = y;

    switch (this.direction) {
      case 'NORTH':
        newY++;
        break;
      case 'SOUTH':
        newY--;
        break;
      case 'EAST':
        newX++;
        break;
      case 'WEST':
        newX--;
        break;
    }

    if (!this.table.isValidPosition(newX, newY)) {
      return '❌ Move ignored — would fall off the table.';
    }

    this.position = { x: newX, y: newY };
    return `✅ Moved to (${newX}, ${newY}).`;
  }

  left(): string {
    if (!this.isPlaced()) return '⚠️ Robot not placed yet.';
    const idx = DIRECTIONS.indexOf(this.direction!);
    this.direction = DIRECTIONS[(idx + 3) % 4]; // rotate left
    return `↩️ Turned left, now facing ${this.direction}.`;
  }

  right(): string {
    if (!this.isPlaced()) return '⚠️ Robot not placed yet.';
    const idx = DIRECTIONS.indexOf(this.direction!);
    this.direction = DIRECTIONS[(idx + 1) % 4]; // rotate right
    return `↪️ Turned right, now facing ${this.direction}.`;
  }

  report(): string {
    if (!this.isPlaced()) return '⚠️ Robot not placed yet.';
    const { x, y } = this.position!;
    return `📍 (${x}, ${y}), facing ${this.direction}`;
  }

  private isPlaced(): boolean {
    return !!(this.position && this.direction);
  }
}
