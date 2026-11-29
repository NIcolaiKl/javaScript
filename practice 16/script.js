let user = null;

const topBarEl = document.querySelector('.topbar');
const userNameEl = document.querySelector('.user-name');
const userEmailEl = document.querySelector('.user-email');
const authForm = document.querySelector('.authForm');
const filmsContainer = document.querySelector('.films-container');
const errorContainer = document.querySelector('.global-error-container');
const networkAlert = document.querySelector('.network-alert');

const sanitize = (html) => {
  const el = document.createElement('div');
  el.innerHTML = html;
  return el.textContent;
};

const handleErrorResponse = (data) => {
  const isNeedAuth = data.errors.some(err => err.location === 'headers' && err.param === 'email');
  if (!isNeedAuth) return;

  const err = new Error('Некорректный email');
  err.name = 'AuthError';
  throw err;
};

const handleError = (error) => {
  if (error.name === 'AuthError') throw error;
  console.error(error);
};

const getFilms = async () => {
  try {
    const response = await fetch("https://sb-film.skillbox.cc/films", {
      headers: { email: user?.email }
    });
    const data = await response.json();

    if (!response.ok) {
      handleErrorResponse(data);
    }
    return data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

const renderApp = async () => {
  authForm.classList.add('hidden');
  topBarEl.classList.add('hidden');
  filmsContainer.classList.add('hidden');
  errorContainer.classList.add('hidden');

  if (!user) {
    authForm.classList.remove('hidden');
    return;
  }

  topBarEl.classList.remove('hidden');
  userNameEl.textContent = sanitize(user.name);
  userEmailEl.textContent = sanitize(user.email);

  try {
    const films = await getFilms();
    filmsContainer.classList.remove('hidden');
    filmsContainer.innerHTML = '';

    if (films.length === 0) {
      filmsContainer.textContent = 'Список фильмов пока пуст';
      return;
    }

    const filmsGrid = document.createElement('div');
    filmsGrid.className = 'films';

    films.forEach((film) => {
      const filmEl = document.createElement('div');
      filmEl.className = 'films-card';
      filmEl.dataset.watched = film.isWatched;
      filmEl.textContent = `${film.title} (${film.releaseYear})`;
      filmsGrid.append(filmEl);
    });

    filmsContainer.append(filmsGrid);
  } catch (error) {
    filmsContainer.classList.add('hidden');
    errorContainer.classList.remove('hidden');
    errorContainer.innerHTML = `<div class="error"><div class="error-title">Упс... Возникла ошибка</div><div class="error-message">${sanitize(error.message)}</div></div>`;
  }
};

authForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(authForm);
  user = Object.fromEntries(formData);
  renderApp();
});

const PING_URL = 'https://sb-film.skillbox.cc/ping';

const showNetworkAlert = (message, type) => {
  networkAlert.textContent = message;
  networkAlert.className = `network-alert ${type}`;
};

const hideNetworkAlert = () => {
  networkAlert.className = 'network-alert hidden';
};

const checkNetwork = async () => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 1000);
  const startTime = performance.now();

  try {
    const response = await fetch(PING_URL, { method: 'POST', signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) throw new Error('Server Error');

    const duration = performance.now() - startTime;
    if (duration > 500) {
      showNetworkAlert('Медленное соединение', 'slow');
    } else {
      hideNetworkAlert();
    }
  } catch (error) {
    clearTimeout(timeoutId);
    showNetworkAlert('Неполадки с сетью', 'error');
  }
};

checkNetwork();
setInterval(checkNetwork, 5000);
renderApp();