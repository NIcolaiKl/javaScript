const STORAGE_KEY = 'warehouse_items';

export const getItems = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveItems = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

export const addItem = (item, itemsArray) => {
  return [...itemsArray, item];
};

export const removeItem = (id, itemsArray) => {
  return itemsArray.filter(item => item.id !== id);
};