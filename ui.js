// UI helpers & widgets
function renderNavigation() {
            const nav = document.getElementById('sidebarNav');
            const navItems = navigationConfig[currentUser.role] || [];

            nav.innerHTML = navItems.map(item => `
                <button onclick="renderPage('${item.id}

function renderPage(pageId) {
            currentPage = pageId;
            renderNavigation();

            const content = document.getElementById('mainContent');
            const title = document.getElementById('pageTitle');

            switch (pageId) {
                case 'dashboard':
                    title.textContent = 'Dashboard';
                    content.innerHTML = renderDashboard();
                    break;
                case 'suppliers':
                    title.textContent = 'Tedarikçi Yönetimi';
                    content.innerHTML = renderSuppliers();
                    break;
                case 'customers':
                    title.textContent = 'Müşteri Yönetimi';
                    content.innerHTML = renderCustomers();
                    break;
                case 'orders':
                    title.textContent = 'Sipariş Yönetimi';
                    content.innerHTML = renderOrders();
                    break;
                case 'products':
                    title.textContent = 'Ürün Yönetimi';
                    content.innerHTML = renderProducts();
                    break;
                case 'browse':
                    title.textContent = 'Ürünler';
                    content.innerHTML = renderBrowse();
                    break;
                case 'cart':
                    title.textContent = 'Sepetim';
                    content.innerHTML = renderCart();
                    break;
                default:
                    title.textContent = 'Dashboard';
                    content.innerHTML = renderDashboard();
            }

function renderDashboard() {
            const stats = getStatsForRole();

            return `
                <div class="fade-in">
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        ${stats.map(stat => `
                            <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200 card-hover">
                                <div class="flex items-center justify-between">
                                    <div>
                                        <p class="text-sm text-gray-600">${stat.label}

function renderSuppliers() {
            return `
                <div class="fade-in">
                    <div class="flex justify-between items-center mb-6">
                        <div class="flex items-center space-x-4">
                            <input type="text" placeholder="Tedarikçi ara..." 
                                   class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <button class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                                <i data-lucide="filter" class="w-4 h-4 inline mr-2"></i>Filtrele
                            </button>
                        </div>
                        <button onclick="openAddSupplierModal()" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            <i data-lucide="plus" class="w-4 h-4 inline mr-2"></i>Yeni Tedarikçi
                        </button>
                    </div>

                    <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                        <div class="overflow-x-auto">
                            <table class="w-full">
                                <thead class="bg-gray-50">
                                    <tr>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tedarikçi</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İletişim</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">TABDK No</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kayıt Tarihi</th>
                                        <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white divide-y divide-gray-200">
                                    ${suppliers.map(supplier => `
                                        <tr class="hover:bg-gray-50">
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    <div class="text-sm font-medium text-gray-900">${supplier.name}

function renderCustomers() {
            return `
                <div class="fade-in">
                    <div class="flex justify-between items-center mb-6">
                        <div class="flex items-center space-x-4">
                            <input type="text" placeholder="Müşteri ara..." 
                                   class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <button class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                                <i data-lucide="filter" class="w-4 h-4 inline mr-2"></i>Filtrele
                            </button>
                        </div>
                        <button onclick="openAddCustomerModal()" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            <i data-lucide="plus" class="w-4 h-4 inline mr-2"></i>Yeni Müşteri
                        </button>
                    </div>

                    <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                        <div class="overflow-x-auto">
                            <table class="w-full">
                                <thead class="bg-gray-50">
                                    <tr>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Müşteri</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İletişim</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">TABDK No</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kayıt Tarihi</th>
                                        <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white divide-y divide-gray-200">
                                    ${customers.map(customer => `
                                        <tr class="hover:bg-gray-50">
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    <div class="text-sm font-medium text-gray-900">${customer.name}

function renderBrowse() {
            return `
                <div class="fade-in">
                    <div class="flex justify-between items-center mb-6">
                        <div class="flex items-center space-x-4">
                            <input type="text" placeholder="Ürün ara..." 
                                   class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <button onclick="renderPage('cart')" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors relative">
                            <i data-lucide="shopping-cart" class="w-4 h-4 inline mr-2"></i>Sepet (${cart.length}

function renderCart() {
            const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

            return `
                <div class="fade-in">
                    <div class="flex justify-between items-center mb-6">
                        <div>
                            <h2 class="text-2xl font-bold text-gray-900">Sepetim</h2>
                            <p class="text-gray-600">${cart.length}
