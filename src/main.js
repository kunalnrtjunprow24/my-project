import './style.css';
import { HomePage } from './pages/home.js';
import { ProductsPage } from './pages/products.js';
import { CartPage } from './pages/cart.js';
import { AdminPage } from './pages/admin.js';

const routes = {
  '/': HomePage,
  '/products': ProductsPage,
  '/cart': CartPage,
  '/admin': AdminPage,
};

function NotFoundPage() {
  return `
    <section class="mx-auto max-w-xl px-6 py-20 text-center">
      <div class="rounded-3xl border border-amber-200/90 bg-white p-10 shadow-sm">
        <p class="text-4xl font-bold text-amber-600">404</p>
        <h1 class="mt-2 text-2xl font-bold text-stone-900">ไม่พบหน้า</h1>
        <a
          href="/"
          data-link
          class="mt-6 inline-flex items-center rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-amber-700"
        >
          กลับหน้าแรก
        </a>
      </div>
    </section>
  `;
}

function Navbar(currentPath) {
  const navItems = [
    { path: '/', label: 'หน้าแรก' },
    { path: '/products', label: 'สินค้า' },
    { path: '/cart', label: 'รายการสั่งซื้อ' },
    { path: '/admin', label: 'จัดการร้าน' },
  ];

  return `
    <header class="sticky top-0 z-10 border-b border-amber-200/80 bg-white/95 backdrop-blur-xs">
      <nav class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <a href="/" data-link class="text-xl font-extrabold tracking-tight text-amber-700">
          Crumbly
        </a>
        <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
          ${navItems
            .map((item) => {
              const isActive = currentPath === item.path;
              return `
                <a
                  href="${item.path}"
                  data-link
                  class="rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-amber-600 text-white shadow-2xs'
                      : 'text-stone-600 hover:bg-amber-100/70 hover:text-amber-900'
                  }"
                >
                  ${item.label}
                </a>
              `;
            })
            .join('')}
        </div>
      </nav>
    </header>
  `;
}

function render() {
  const path = window.location.pathname;
  const PageComponent = routes[path] || NotFoundPage;

  document.querySelector('#app').innerHTML = `
    <div class="flex min-h-screen flex-col">
      ${Navbar(path)}
      <main class="flex-1">
        ${PageComponent()}
      </main>
    </div>
  `;
}

function navigateTo(url) {
  window.history.pushState(null, null, url);
  render();
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[data-link]');
  if (link) {
    e.preventDefault();
    navigateTo(link.getAttribute('href'));
  }
});

window.addEventListener('popstate', render);
render();