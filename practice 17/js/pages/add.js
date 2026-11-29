import { addItem, getItems, saveItems } from '../storage.js';

export const renderAddPage = (navigate) => {
  const container = document.createElement('div');
  
  const title = document.createElement('h1');
  title.textContent = 'Добавить запись';
  container.append(title);

  const form = document.createElement('form');
  form.className = 'form-group';
  form.innerHTML = `
    <div class="form-field">
      <label>Название:</label>
      <input type="text" name="name" />
      <div class="error-msg name-err"></div>
    </div>
    <div class="form-field">
      <label>Полка:</label>
      <input type="text" name="shelf" />
      <div class="error-msg shelf-err"></div>
    </div>
    <div class="form-field">
      <label>Вес (кг):</label>
      <input type="number" name="weight" step="0.1" />
      <div class="error-msg weight-err"></div>
    </div>
    <div class="form-field">
      <label>Время хранения:</label>
      <input type="text" name="storageTime" />
      <div class="error-msg storageTime-err"></div>
    </div>
    <button type="submit" class="btn">Добавить</button>
  `;

  const validationConfig = {
    name: { errorEl: form.querySelector('.name-err'), message: 'Введите название', isNumber: false },
    shelf: { errorEl: form.querySelector('.shelf-err'), message: 'Введите полку', isNumber: false },
    weight: { errorEl: form.querySelector('.weight-err'), message: 'Введите вес', isNumber: true },
    storageTime: { errorEl: form.querySelector('.storageTime-err'), message: 'Введите время хранения', isNumber: false }
  };

  const validateField = (value, config) => {
    const isValid = value.trim().length > 0 && (!config.isNumber || !isNaN(Number(value)));
    
    if (!isValid) {
      config.errorEl.textContent = config.message;
      config.errorEl.style.display = 'block';
      return false;
    }
    config.errorEl.style.display = 'none';
    return true;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    let isValid = true;

    for (const [key, value] of formData.entries()) {
      const config = validationConfig[key];
      if (config && !validateField(value, config)) {
        isValid = false;
      }
    }

    if (!isValid) return;

    const newItem = {
      id: Date.now(),
      name: formData.get('name').trim(),
      shelf: formData.get('shelf').trim(),
      weight: +formData.get('weight'),
      storageTime: formData.get('storageTime').trim()
    };

    const currentItems = getItems();
    const updatedItems = addItem(newItem, currentItems);
    saveItems(updatedItems);
    
    navigate('/');
  });

  container.append(form);
  return container;
};