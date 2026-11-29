import { renderAddPage } from './pages/add.js';
import { renderListPage } from './pages/list.js';

const app = document.getElementById('app');

const navigate = (path) => {
  app.innerHTML = '';
  
  if (path === '/add') {
    app.append(renderAddPage(navigate));
  } else {
    app.append(renderListPage(navigate));
  }
};

navigate('/');