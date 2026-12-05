import type { Item } from './Item';
import { BaseItemUpdater } from './BaseItemUpdater';

export class AgedBrieUpdater extends BaseItemUpdater {
  protected updateQualityForTheDay(item: Item): void {
    this.increaseQuality(item);
  }

  protected updateQualityOnceExpired(item: Item): void {
    this.increaseQuality(item);
  }
}
