export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name: string, sellIn: number, quality: number) {
    if (name.trim().length === 0) {
      throw new Error('Item name must not be empty.');
    }

    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}
