import type { Item } from './Item';
import type { ItemUpdater } from './ItemUpdater';

export class SulfurasUpdater implements ItemUpdater {
  public update(_item: Item): void {
    // Legendary item: no quality or sell-in changes.
  }
}
