export class Delivery {
  constructor(name, address, distance) {
    this.name = name;
    this.address = address;
    this.distance = distance;
  }

  get name() { return this._name; }
  set name(value) { this._name = value; }

  get address() { return this._address; }
  set address(value) { this._address = value; }

  get distance() { return this._distance; }
  set distance(value) { this._distance = value; }

  render() {
    const card = document.createElement('div');
    card.className = 'delivery-card';
    
    card.innerHTML = `
      <div class="field-label">Имя</div>
      <div class="field-value">${this.name}</div>
      
      <div class="field-label">Адрес</div>
      <div class="field-value">${this.address}</div>
      
      <div class="field-label">Расстояние</div>
      <div class="field-value">${this.distance} км</div>
    `;

    return card;
  }
}