import type { Item } from './Item';
import { BaseItemUpdater } from './BaseItemUpdater';

const DOUBLE_INCREASE_THRESHOLD = 11;
const TRIPLE_INCREASE_THRESHOLD = 6;

export class BackstagePassUpdater extends BaseItemUpdater {
  protected updateQualityForTheDay(item: Item): void {
    this.increaseQuality(item);

    if (item.sellIn < DOUBLE_INCREASE_THRESHOLD) {
      this.increaseQuality(item);
    }

    if (item.sellIn < TRIPLE_INCREASE_THRESHOLD) {
      this.increaseQuality(item);
    }
  }

  protected updateQualityOnceExpired(item: Item): void {
    this.resetQuality(item);
  }
}
