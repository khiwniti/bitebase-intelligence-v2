"use client";

import React, { useState } from "react";
import {
  DragHandleDots2Icon,
  PlusIcon,
  TrashIcon,
} from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import MenuAnalytics from "./MenuAnalytics";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  cost: number;
  category: string;
  tags: string[];
}

interface MenuCategory {
  id: string;
  name: string;
  description: string;
}

interface MenuBuilderProps {
  initialMenu?: {
    name: string;
    description: string;
    categories: MenuCategory[];
    items: MenuItem[];
  };
}

const MenuBuilder = ({ initialMenu }: MenuBuilderProps = {}) => {
  const defaultMenu = {
    name: "New Menu",
    description: "Restaurant menu description",
    categories: [
      {
        id: "cat1",
        name: "Appetizers",
        description: "Start your meal with these delicious options",
      },
      { id: "cat2", name: "Main Courses", description: "Our signature dishes" },
      {
        id: "cat3",
        name: "Desserts",
        description: "Sweet treats to finish your meal",
      },
      { id: "cat4", name: "Beverages", description: "Drinks and refreshments" },
    ],
    items: [
      {
        id: "item1",
        name: "Bruschetta",
        description:
          "Toasted bread topped with tomatoes, garlic, and fresh basil",
        price: 8.99,
        cost: 2.5,
        category: "cat1",
        tags: ["vegetarian", "starter"],
      },
      {
        id: "item2",
        name: "Grilled Salmon",
        description:
          "Fresh salmon fillet with lemon butter sauce and seasonal vegetables",
        price: 22.99,
        cost: 9.75,
        category: "cat2",
        tags: ["seafood", "healthy"],
      },
      {
        id: "item3",
        name: "Chocolate Lava Cake",
        description:
          "Warm chocolate cake with a molten center, served with vanilla ice cream",
        price: 7.99,
        cost: 2.25,
        category: "cat3",
        tags: ["chocolate", "hot"],
      },
      {
        id: "item4",
        name: "Iced Tea",
        description: "Freshly brewed and chilled, served with lemon",
        price: 3.5,
        cost: 0.75,
        category: "cat4",
        tags: ["cold", "refreshing"],
      },
    ],
  };

  const [menu, setMenu] = useState(initialMenu || defaultMenu);
  const [activeTab, setActiveTab] = useState("items");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    menu.categories[0]?.id || null,
  );
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [newTag, setNewTag] = useState("");

  const handleMenuInfoChange = (field: string, value: string) => {
    setMenu({ ...menu, [field]: value });
  };

  const addCategory = () => {
    const newCategory = {
      id: `cat${Date.now()}`,
      name: "New Category",
      description: "Category description",
    };
    setMenu({ ...menu, categories: [...menu.categories, newCategory] });
    setSelectedCategory(newCategory.id);
  };

  const updateCategory = (id: string, field: string, value: string) => {
    setMenu({
      ...menu,
      categories: menu.categories.map((cat) =>
        cat.id === id ? { ...cat, [field]: value } : cat,
      ),
    });
  };

  const deleteCategory = (id: string) => {
    setMenu({
      ...menu,
      categories: menu.categories.filter((cat) => cat.id !== id),
      items: menu.items.filter((item) => item.category !== id),
    });
    if (selectedCategory === id) {
      setSelectedCategory(menu.categories[0]?.id || null);
    }
  };

  const addMenuItem = () => {
    if (!selectedCategory) return;

    const newItem = {
      id: `item${Date.now()}`,
      name: "New Item",
      description: "Item description",
      price: 0,
      cost: 0,
      category: selectedCategory,
      tags: [],
    };
    setMenu({ ...menu, items: [...menu.items, newItem] });
    setSelectedItem(newItem.id);
  };

  const updateMenuItem = (id: string, field: string, value: any) => {
    setMenu({
      ...menu,
      items: menu.items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    });
  };

  const deleteMenuItem = (id: string) => {
    setMenu({
      ...menu,
      items: menu.items.filter((item) => item.id !== id),
    });
    if (selectedItem === id) {
      setSelectedItem(null);
    }
  };

  const addTagToItem = (itemId: string) => {
    if (!newTag.trim()) return;

    setMenu({
      ...menu,
      items: menu.items.map((item) =>
        item.id === itemId
          ? { ...item, tags: [...item.tags, newTag.trim().toLowerCase()] }
          : item,
      ),
    });
    setNewTag("");
  };

  const removeTagFromItem = (itemId: string, tagToRemove: string) => {
    setMenu({
      ...menu,
      items: menu.items.map((item) =>
        item.id === itemId
          ? { ...item, tags: item.tags.filter((tag) => tag !== tagToRemove) }
          : item,
      ),
    });
  };

  const getSelectedItem = () => {
    return menu.items.find((item) => item.id === selectedItem);
  };

  const getCategoryName = (categoryId: string) => {
    return menu.categories.find((cat) => cat.id === categoryId)?.name || "";
  };

  const calculateProfit = (item: MenuItem) => {
    return item.price - item.cost;
  };

  const calculateProfitMargin = (item: MenuItem) => {
    if (item.price === 0) return 0;
    return ((item.price - item.cost) / item.price) * 100;
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="p-4 border-b">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold">Menu Builder</h1>
            <p className="text-muted-foreground">
              Create and optimize your restaurant menu
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">Save Draft</Button>
            <Button>Publish Menu</Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input
            placeholder="Menu Name"
            value={menu.name}
            onChange={(e) => handleMenuInfoChange("name", e.target.value)}
            className="text-lg font-medium"
          />
          <Input
            placeholder="Menu Description"
            value={menu.description}
            onChange={(e) =>
              handleMenuInfoChange("description", e.target.value)
            }
          />
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-2/3 flex flex-col border-r">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="flex-1 flex flex-col"
          >
            <div className="border-b px-4">
              <TabsList>
                <TabsTrigger value="items">Menu Items</TabsTrigger>
                <TabsTrigger value="categories">Categories</TabsTrigger>
                <TabsTrigger value="preview">Preview</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent
              value="items"
              className="flex-1 flex overflow-hidden p-0"
            >
              <div className="w-1/3 border-r p-4 overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-medium">Categories</h3>
                </div>
                <ScrollArea className="h-[calc(100vh-280px)]">
                  {menu.categories.map((category) => (
                    <div
                      key={category.id}
                      className={`p-2 mb-2 rounded-md cursor-pointer ${selectedCategory === category.id ? "bg-accent" : "hover:bg-muted"}`}
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      {category.name}
                    </div>
                  ))}
                </ScrollArea>
              </div>

              <div className="w-2/3 p-4 overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-medium">
                    {selectedCategory
                      ? `Items in ${getCategoryName(selectedCategory)}`
                      : "Select a category"}
                  </h3>
                  {selectedCategory && (
                    <Button size="sm" onClick={addMenuItem}>
                      <PlusIcon className="mr-1 h-4 w-4" /> Add Item
                    </Button>
                  )}
                </div>

                {selectedCategory && (
                  <ScrollArea className="h-[calc(100vh-280px)]">
                    <div className="space-y-2">
                      {menu.items
                        .filter((item) => item.category === selectedCategory)
                        .map((item) => (
                          <Card
                            key={item.id}
                            className={`${selectedItem === item.id ? "ring-2 ring-primary" : ""} cursor-pointer`}
                            onClick={() => setSelectedItem(item.id)}
                          >
                            <CardHeader className="p-4 pb-2">
                              <div className="flex justify-between">
                                <CardTitle className="text-base">
                                  {item.name}
                                </CardTitle>
                                <div className="text-base font-medium">
                                  ${item.price.toFixed(2)}
                                </div>
                              </div>
                              <CardDescription className="line-clamp-2">
                                {item.description}
                              </CardDescription>
                            </CardHeader>
                            <CardFooter className="p-4 pt-2 flex justify-between">
                              <div className="flex flex-wrap gap-1">
                                {item.tags.map((tag) => (
                                  <Badge
                                    key={tag}
                                    variant="secondary"
                                    className="text-xs"
                                  >
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Profit: ${calculateProfit(item).toFixed(2)}
                              </div>
                            </CardFooter>
                          </Card>
                        ))}
                    </div>
                  </ScrollArea>
                )}
              </div>
            </TabsContent>

            <TabsContent
              value="categories"
              className="flex-1 p-4 overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium">Menu Categories</h3>
                <Button size="sm" onClick={addCategory}>
                  <PlusIcon className="mr-1 h-4 w-4" /> Add Category
                </Button>
              </div>

              <div className="space-y-4">
                {menu.categories.map((category) => (
                  <Card key={category.id}>
                    <CardHeader className="p-4 pb-2">
                      <div className="flex justify-between items-center">
                        <Input
                          value={category.name}
                          onChange={(e) =>
                            updateCategory(category.id, "name", e.target.value)
                          }
                          className="font-medium text-base"
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteCategory(category.id)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 pt-2">
                      <Input
                        value={category.description}
                        onChange={(e) =>
                          updateCategory(
                            category.id,
                            "description",
                            e.target.value,
                          )
                        }
                        placeholder="Category description"
                      />
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <div className="text-sm text-muted-foreground">
                        {
                          menu.items.filter(
                            (item) => item.category === category.id,
                          ).length
                        }{" "}
                        items
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="preview" className="flex-1 p-4 overflow-y-auto">
              <Card>
                <CardHeader>
                  <CardTitle>{menu.name}</CardTitle>
                  <CardDescription>{menu.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {menu.categories.map((category) => (
                    <div key={category.id} className="mb-8">
                      <h3 className="text-lg font-semibold mb-2">
                        {category.name}
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        {category.description}
                      </p>
                      <div className="space-y-4">
                        {menu.items
                          .filter((item) => item.category === category.id)
                          .map((item) => (
                            <div
                              key={item.id}
                              className="flex justify-between border-b pb-4"
                            >
                              <div>
                                <div className="font-medium">{item.name}</div>
                                <div className="text-muted-foreground">
                                  {item.description}
                                </div>
                                <div className="flex gap-1 mt-1">
                                  {item.tags.map((tag) => (
                                    <Badge
                                      key={tag}
                                      variant="outline"
                                      className="text-xs"
                                    >
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              <div className="font-medium">
                                ${item.price.toFixed(2)}
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="w-1/3 p-4 overflow-y-auto">
          {selectedItem ? (
            <div>
              <h3 className="text-lg font-medium mb-4">Item Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Name</label>
                  <Input
                    value={getSelectedItem()?.name || ""}
                    onChange={(e) =>
                      updateMenuItem(selectedItem, "name", e.target.value)
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">
                    Description
                  </label>
                  <Input
                    value={getSelectedItem()?.description || ""}
                    onChange={(e) =>
                      updateMenuItem(
                        selectedItem,
                        "description",
                        e.target.value,
                      )
                    }
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">
                      Price ($)
                    </label>
                    <Input
                      type="number"
                      value={getSelectedItem()?.price || 0}
                      onChange={(e) =>
                        updateMenuItem(
                          selectedItem,
                          "price",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">
                      Cost ($)
                    </label>
                    <Input
                      type="number"
                      value={getSelectedItem()?.cost || 0}
                      onChange={(e) =>
                        updateMenuItem(
                          selectedItem,
                          "cost",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">
                    Category
                  </label>
                  <select
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={getSelectedItem()?.category || ""}
                    onChange={(e) =>
                      updateMenuItem(selectedItem, "category", e.target.value)
                    }
                  >
                    {menu.categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">Tags</label>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {getSelectedItem()?.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                        <button
                          className="ml-1 text-muted-foreground hover:text-foreground"
                          onClick={() => removeTagFromItem(selectedItem, tag)}
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      placeholder="Add a tag"
                      onKeyDown={(e) =>
                        e.key === "Enter" && addTagToItem(selectedItem)
                      }
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => addTagToItem(selectedItem)}
                    >
                      Add
                    </Button>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-2">Profitability</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">
                        Profit
                      </div>
                      <div className="text-lg font-medium">
                        $
                        {calculateProfit(getSelectedItem() as MenuItem).toFixed(
                          2,
                        )}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">
                        Margin
                      </div>
                      <div className="text-lg font-medium">
                        {calculateProfitMargin(
                          getSelectedItem() as MenuItem,
                        ).toFixed(1)}
                        %
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Button
                    variant="destructive"
                    onClick={() => deleteMenuItem(selectedItem)}
                    className="w-full"
                  >
                    <TrashIcon className="mr-2 h-4 w-4" /> Delete Item
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <MenuAnalytics menu={menu} />
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuBuilder;
