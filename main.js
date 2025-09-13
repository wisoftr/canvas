// Entry point — progressive modularization
import { state } from './state.js';
import * as Utils from './utils.js';
import * as API from './api.js';
import * as UI from './ui.js';
import { renderProductsPage, renderOrdersPage, renderCategoriesPage, renderAnalyticsPage } from './pages.js';
import { registerGlobalEvents } from './events.js';

// Geçiş sürecinde, mevcut davranışı bozmamak için legacy kodu da yüklüyoruz.
// AŞAMA 2'de app.legacy.js'ten bağımsız hâle getirilecek.
import './app.legacy.js';

window.App = { state, Utils, API, UI, renderProductsPage, renderOrdersPage, renderCategoriesPage, renderAnalyticsPage };

document.addEventListener('DOMContentLoaded', () => {
  registerGlobalEvents();
  // Varsayılan olarak ürün sayfasını çiz
  try { renderProductsPage(); } catch {}
});
