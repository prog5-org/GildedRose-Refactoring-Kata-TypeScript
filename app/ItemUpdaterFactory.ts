import { AgedBrieUpdater } from './AgedBrieUpdater';
import { BackstagePassUpdater } from './BackstagePassUpdater';
import { DegradingItemUpdater } from './DegradingItemUpdater';
import type { Item } from './Item';
import type { ItemUpdater } from './ItemUpdater';
import { SulfurasUpdater } from './SulfurasUpdater';

const ITEM_NAMES = {
  agedBrie: 'Aged Brie',
  sulfuras: 'Sulfuras, Hand of Ragnaros',
  backstagePass: 'Backstage passes to a TAFKAL80ETC concert',
} as const;

const CONJURED_PREFIX = 'Conjured';

export class ItemUpdaterFactory {
  private readonly defaultUpdater: ItemUpdater;
  private readonly conjuredUpdater: ItemUpdater;
  private readonly updatersByName: Readonly<Record<string, ItemUpdater>>;

  constructor() {
    this.defaultUpdater = new DegradingItemUpdater(1);
    this.conjuredUpdater = new DegradingItemUpdater(2);
    this.updatersByName = {
      [ITEM_NAMES.agedBrie]: new AgedBrieUpdater(),
      [ITEM_NAMES.sulfuras]: new SulfurasUpdater(),
      [ITEM_NAMES.backstagePass]: new BackstagePassUpdater(),
    };
  }

  public updaterFor(item: Item): ItemUpdater {
    if (item.name.trim().length === 0) {
      throw new Error('Item name must not be empty.');
    }

    const updater = this.updatersByName[item.name];
    if (updater) {
      return updater;
    }

    return item.name.startsWith(CONJURED_PREFIX)
      ? this.conjuredUpdater
      : this.defaultUpdater;
  }
}
