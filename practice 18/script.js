const catImages = [
  'Практика картинки/cat1.jpg',
  'Практика картинки/cat2.jpg',
  'Практика картинки/cat3.jpg'
];

const dogImages = [
  'Практика картинки/dog1.jpg',
  'Практика картинки/dog2.jpg',
  'Практика картинки/dog3.jpg'
];

const appContainer = document.querySelector('.app');
const imagesSection = document.querySelector('.images-section');

const getRandomTime = () => Math.floor(Math.random() * 3000) + 2000;

const mockFetchWithTime = (images) => {
  const time = getRandomTime();
  const promise = new Promise((resolve) => {
    setTimeout(() => resolve(images), time);
  });
  return { promise, time };
};

const renderImages = (images) => {
  const row = document.createElement('div');
  row.className = 'image-row';
  
  images.forEach((url) => {
    const img = document.createElement('img');
    img.src = url;
    img.alt = 'Картинка';
    row.append(img);
  });
  
  imagesSection.append(row);
};

const createProgressBlock = () => {
  const container = document.createElement('div');
  container.className = 'progress-section';
  container.innerHTML = `
    <div class="progress-bar">
      <div class="progress-bar__fill"></div>
    </div>
    <div class="progress-timer">0 с</div>
  `;
  appContainer.append(container);
  return container;
};

const progress = (timeSec, container) => {
  return new Promise((resolve) => {
    const barFill = container.querySelector('.progress-bar__fill');
    const timerEl = container.querySelector('.progress-timer');
    
    barFill.style.transition = 'none';
    barFill.style.transform = 'scaleX(0)';
    timerEl.textContent = '0 с';
    
    void barFill.offsetWidth;
    
    barFill.style.transition = `transform ${timeSec}s linear`;
    barFill.style.transform = 'scaleX(1)';

    let secondsPassed = 0;
    const interval = setInterval(() => {
      secondsPassed++;
      if (secondsPassed <= timeSec) {
        timerEl.textContent = `${secondsPassed} с`;
      }
    }, 1000);

    setTimeout(() => {
      clearInterval(interval);
      timerEl.textContent = `${timeSec} с`;
      resolve();
    }, timeSec * 1000);
  });
};

const runApp = async () => {
  appContainer.innerHTML = '';
  imagesSection.innerHTML = '';

  const catData = mockFetchWithTime(catImages);
  const catBlock = createProgressBlock();
  
  await Promise.all([
    catData.promise,
    progress(Math.ceil(catData.time / 1000), catBlock)
  ]);
  
  renderImages(catImages);

  const dogData = mockFetchWithTime(dogImages);
  const dogBlock = createProgressBlock();
  
  await Promise.all([
    dogData.promise,
    progress(Math.ceil(dogData.time / 1000), dogBlock)
  ]);
  
  renderImages(dogImages);
};

runApp();