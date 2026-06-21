import Home from './views/Home.js';
import Products from './views/Products.js';
import ProductDetail from './views/ProductDetail.js';
import FlavorFinder from './views/FlavorFinder.js';
import Story from './views/Story.js';
import Recipes from './views/Recipes.js';
import WhereToBuy from './views/WhereToBuy.js';
import Promotions from './views/Promotions.js';
import Sustainability from './views/Sustainability.js';
import FAQ from './views/FAQ.js';
import Contact from './views/Contact.js';

// Router setup
const routes = {
  '/': Home,
  '/products': Products,
  '/flavor-finder': FlavorFinder,
  '/story': Story,
  '/recipes': Recipes,
  '/where-to-buy': WhereToBuy,
  '/promotions': Promotions,
  '/sustainability': Sustainability,
  '/faq': FAQ,
  '/contact': Contact,
};

// Simple dynamic route matching for ProductDetail (e.g., /products/cherry)
const matchRoute = (path) => {
  if (routes[path]) return { view: routes[path], params: {} };
  
  if (path.startsWith('/products/')) {
    const id = path.split('/')[2];
    return { view: ProductDetail, params: { id } };
  }
  
  // Default to home for unknown routes
  return { view: Home, params: {} };
};

const router = async () => {
  const path = window.location.pathname;
  const match = matchRoute(path);
  
  const app = document.getElementById('app');
  app.innerHTML = match.view(match.params);
  
  // Re-initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Scroll to top on route change
  window.scrollTo(0, 0);
  
  // Initialize any view-specific scripts
  if (match.view.init) {
    setTimeout(() => match.view.init(), 0);
  }
};

// Handle navigation
const navigateTo = (url) => {
  history.pushState(null, null, url);
  router();
};

document.addEventListener('DOMContentLoaded', () => {
  document.body.addEventListener('click', e => {
    if (e.target.matches('[data-link]') || e.target.closest('[data-link]')) {
      e.preventDefault();
      const target = e.target.matches('[data-link]') ? e.target : e.target.closest('[data-link]');
      navigateTo(target.href);
      
      // Close mobile menu if open
      const nav = document.getElementById('navbarNav');
      if (nav.classList.contains('active')) {
        nav.classList.remove('active');
      }
    }
  });

  // Mobile Menu Toggle
  document.getElementById('menuToggle').addEventListener('click', () => {
    document.getElementById('navbarNav').classList.toggle('active');
  });

  // Navbar Scroll Effect
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
      nav.classList.remove('transparent');
    } else {
      if(window.location.pathname === '/' || window.location.pathname.startsWith('/products/')) {
        nav.classList.add('transparent');
        nav.classList.remove('scrolled');
      } else {
         // other pages might have solid navs immediately
         nav.classList.add('scrolled');
         nav.classList.remove('transparent');
      }
    }
  });

  router();
});

window.addEventListener('popstate', router);
