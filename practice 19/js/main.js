import { EditDelivery } from './editDelivery.js';

const deliveryArr = [
  new EditDelivery("Ольга", "ул. Вымыслов, д. 12", 8, "delivered"),
  new EditDelivery("Дмитрий", "ул. Задачная, д. 7", 3, "delivered"),
  new EditDelivery("Оля", "ул. Ткачей, д. 43", 11, "canceled")
];

const listContainer = document.querySelector('.delivery-list');
const totalDistanceEl = document.querySelector('.total-distance');
const calcBtn = document.querySelector('.btn-calc');

const renderList = () => {
  listContainer.innerHTML = '';
  deliveryArr.forEach(delivery => {
    listContainer.append(delivery.render());
  });
};

calcBtn.addEventListener('click', () => {
  const total = EditDelivery.getTotalDistance(deliveryArr);
  totalDistanceEl.textContent = `Общее расстояние: ${total} км`;
});

renderList();