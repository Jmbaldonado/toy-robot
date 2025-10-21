export class Table {
  constructor(public readonly width: number, public readonly height: number) {}

  isValidPosition(x: number, y: number): boolean {
    return x >= 0 && x < this.width && y >= 0 && y < this.height;
  }
}
