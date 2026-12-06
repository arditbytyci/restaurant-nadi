export type SideItem = {
  name: string;
  price: number | string;
};

export type Category = {
  id: string;
  title: string;
  desc?: string;
  note?: string;
  sides?: SideItem[];
  extras?: SideItem[];
};

export type Size = {
  id: string;
  sizes: { label?: string; price: number }[];
};

export type MenuItemBase = {
  id: string;
  name: string;
  allergen?: number[];
  description?: string;
  category: Category;
  vegetarian?: boolean;
  frozen?: boolean;
};

type PricedItem = MenuItemBase & { price: number; size?: never };
type SizedItem = MenuItemBase & { size: Size; price?: never };

export type MenuItem = PricedItem | SizedItem;
