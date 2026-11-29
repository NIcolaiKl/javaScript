import { Delivery } from './delivery.js';

export class EditDelivery extends Delivery {
  constructor(name, address, distance, status = 'delivery') {
    super(name, address, distance);
    this.status = status;
  }

  get status() { return this._status; }
  set status(value) {
    const allowed = ['delivery', 'delivered', 'canceled'];
    if (allowed.includes(value)) {
      this._status = value;
    }
  }

  render() {
    const card = super.render();
    card.classList.add(`status-${this.status}`);

    const editBtn = document.createElement('button');
    editBtn.className = 'edit-btn';
    editBtn.textContent = 'Изменить';
    editBtn.addEventListener('click', () => this._openEditForm(card));
    
    card.append(editBtn);
    return card;
  }

  _openEditForm(cardElement) {
    const overlay = document.createElement('div');
    overlay.className = 'edit-form-overlay';

    const form = document.createElement('form');
    form.className = 'edit-form';
    form.innerHTML = `
      <label>Имя</label>
      <input type="text" name="name" value="${this.name}" required />
      <label>Адрес</label>
      <input type="text" name="address" value="${this.address}" required />
      <label>Расстояние (км)</label>
      <input type="number" name="distance" value="${this.distance}" required />
      <label>Статус</label>
      <select name="status">
        <option value="delivery" ${this.status === 'delivery' ? 'selected' : ''}>Доставляется</option>
        <option value="delivered" ${this.status === 'delivered' ? 'selected' : ''}>Доставлен</option>
        <option value="canceled" ${this.status === 'canceled' ? 'selected' : ''}>Отменён</option>
      </select>
      <button type="submit">Сохранить</button>
    `;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      
      this.name = formData.get('name').trim();
      this.address = formData.get('address').trim();
      this.distance = +formData.get('distance');
      this.status = formData.get('status');

      const newCard = this.render();
      cardElement.replaceWith(newCard);
      overlay.remove();
    });

    overlay.append(form);
    document.body.append(overlay);
  }

  static getTotalDistance(deliveries) {
    return deliveries
      .filter(d => d.status !== 'canceled')
      .reduce((sum, d) => sum + d.distance, 0);
  }
}