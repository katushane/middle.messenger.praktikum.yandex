import './styles/styles.scss';
import './style.css';
import Handlebars from 'handlebars';

import * as Pages from './pages';
import * as Components from './components';

const pages = {
  login: [
    Pages.LoginPage,
    {
      arg: 'dsad',
    },
  ],
  register: [Pages.RegisterPage],
  profile: [Pages.ProfilePage],
  'profile-change-data': [Pages.ProfilePage, { state: { changeData: true } }],
  'profile-change-password': [
    Pages.ProfilePage,
    { state: { changePassword: true } },
  ],
  '404': [Pages.Page404],
  '500': [Pages.Page500],
  nav: [Pages.NavigatePage],
};

Object.entries({
  ...Components,
  ...Pages.LoginModules,
  ...Pages.RegisterModules,
  ...Pages.ProfileModules,
}).forEach(([name, template]) => {
  Handlebars.registerPartial(name, template);
});

// Helpers
Handlebars.registerHelper('parseJSON', function (jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (e) {
    console.error('JSON parse error:', e);
    return [];
  }
});

Handlebars.registerHelper('default', function(value, defaultValue) {
    return value || defaultValue;
});

function navigate(page: string) {
  // @ts-ignore
  const [source, context] = pages[page];
  const container = document.getElementById('app');

  const templatingFunction = Handlebars.compile(source);
  if (container) {
    container.innerHTML = templatingFunction(context);
  }
}

document.addEventListener('DOMContentLoaded', () => navigate('nav'));

document.addEventListener('click', (e) => {
  // @ts-ignore
  const page = e.target.getAttribute('page');

  if (page) {
    navigate(page);

    e.preventDefault();
    e.stopImmediatePropagation();
  }
});
