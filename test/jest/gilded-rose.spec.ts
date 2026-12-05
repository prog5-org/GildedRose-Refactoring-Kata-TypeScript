import { Item, GildedRose } from '@/gilded-rose';

describe('GildedRose', () => {
  it('degrades normal items before and after sell date', () => {
    const gildedRose = new GildedRose([new Item('Normal item', 1, 10)]);

    let items = gildedRose.updateQuality();
    expect(items[0].sellIn).toBe(0);
    expect(items[0].quality).toBe(9);

    items = gildedRose.updateQuality();
    expect(items[0].sellIn).toBe(-1);
    expect(items[0].quality).toBe(7);
  });

  it('never lowers quality below zero', () => {
    const gildedRose = new GildedRose([new Item('Normal item', 0, 0)]);

    const items = gildedRose.updateQuality();

    expect(items[0].quality).toBe(0);
  });

  it('increases aged brie quality and caps it at 50', () => {
    const gildedRose = new GildedRose([new Item('Aged Brie', 2, 49)]);

    let items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(50);

    items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(50);
  });

  it('keeps sulfuras unchanged', () => {
    const gildedRose = new GildedRose([new Item('Sulfuras, Hand of Ragnaros', 0, 80)]);

    const items = gildedRose.updateQuality();

    expect(items[0].sellIn).toBe(0);
    expect(items[0].quality).toBe(80);
  });

  it('updates backstage passes by deadline rules', () => {
    const gildedRose = new GildedRose([
      new Item('Backstage passes to a TAFKAL80ETC concert', 11, 20),
      new Item('Backstage passes to a TAFKAL80ETC concert', 10, 20),
      new Item('Backstage passes to a TAFKAL80ETC concert', 5, 20),
      new Item('Backstage passes to a TAFKAL80ETC concert', 0, 20),
    ]);

    const items = gildedRose.updateQuality();

    expect(items[0].quality).toBe(21);
    expect(items[1].quality).toBe(22);
    expect(items[2].quality).toBe(23);
    expect(items[3].quality).toBe(0);
  });

  it('degrades conjured items twice as fast', () => {
    const gildedRose = new GildedRose([new Item('Conjured Mana Cake', 1, 10)]);

    let items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(8);

    items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(4);
  });

  it('rejects invalid inventory', () => {
    expect(() => new GildedRose(null as unknown as Array<Item>)).toThrow('Inventory must be an array.');
    expect(() => new GildedRose([{} as Item])).toThrow('Inventory must only contain items.');
    expect(() => new Item('', 0, 0)).toThrow('Item name must not be empty.');
  });
});
