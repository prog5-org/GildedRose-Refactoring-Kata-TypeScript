import { Item } from './Item';
import { ItemUpdaterFactory } from './ItemUpdaterFactory';

export { Item };

export class GildedRose {
  private readonly updaterFactory: ItemUpdaterFactory;
  private readonly items: Array<Item>;

  constructor(items: Array<Item> = []) {
    if (!Array.isArray(items)) {
      throw new Error('Inventory must be an array.');
    }

    items.forEach((item) => {
      if (!(item instanceof Item)) {
        throw new Error('Inventory must only contain items.');
      }
    });

    this.items = items;
    this.updaterFactory = new ItemUpdaterFactory();
  }

  updateQuality(): Array<Item> {
    this.items.forEach((item) => {
      this.updaterFactory.updaterFor(item).update(item);
    });

    return this.items;
  }
}
