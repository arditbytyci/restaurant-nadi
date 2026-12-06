import { categories } from "@/data/categories";
import { menuItems } from "@/data/food";
import MenuItem from "./MenuItem";
import MenuSection from "./MenuSection";

const FoodMenuContent = () => {
  const categoryList = Object.values(categories);

  return (
    <div className="flex flex-col space-y-14 lg:space-y-20">
      {categoryList.map((category) => {
        const items = menuItems.filter(
          (item) => item.category.id === category.id,
        );

        if (items.length === 0) return null;

        return (
          <MenuSection
            key={category.id}
            title={category.title}
            desc={category.desc}
            note={category.note}
            hasFrozenProducts={items.some((item) => item.frozen)}
            sides={category.sides}
            extras={category.extras}
          >
            {items.map((item) => (
              <MenuItem key={item.id} item={item} />
            ))}
          </MenuSection>
        );
      })}
    </div>
  );
};

export default FoodMenuContent;
