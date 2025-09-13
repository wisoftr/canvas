// Application State
        let currentUser = null;
        let isLoggedIn = false;
        let currentPage = 'dashboard';
        let selectedCategoryId = '';
        
        // User credentials
        const users = [
            {
                id: 1,
                name: 'Admin Kullanıcı',
                role: 'admin',
                email: 'admin@tanepro.com',
                password: '123456'
            },
            {
                id: 2,
                name: 'ABC Tedarikçi Ltd.',
                role: 'supplier',
                email: 'tedarikci@tanepro.com',
                password: '123456',
                supplierId: 1
            },
            {
                id: 3,
                name: 'Mehmet Yılmaz',
                role: 'customer',
                email: 'musteri@tanepro.com',
                password: '123456',
                customerId: 1
            },
            {
                id: 4,
                name: 'Bektaş Ali Ekber',
                role: 'customer',
                email: 'bektasaliekber83@gmail.com',
                password: '123456',
                customerId: 3
            }
        ];
        
        // Sample Data
        let suppliers = [
            { id: 1, name: 'ABC Tedarikçi Ltd.', phone: '+90 532 123 4567', email: 'info@abc.com', tabdkNo: '12345678901', address: 'İstanbul, Türkiye', createdAt: '2024-01-15' },
            { id: 2, name: 'XYZ Gıda San.', phone: '+90 533 987 6543', email: 'contact@xyz.com', tabdkNo: '98765432109', address: 'Ankara, Türkiye', createdAt: '2024-01-20' }
        ];
        
        let customers = [
            { id: 1, name: 'Mehmet Yılmaz', phone: '+90 534 111 2233', email: 'mehmet@email.com', tabdkNo: '11111111111', address: 'İzmir, Türkiye', createdAt: '2024-02-01' },
            { id: 2, name: 'Ayşe Kaya', phone: '+90 535 444 5566', email: 'ayse@email.com', tabdkNo: '22222222222', address: 'Bursa, Türkiye', createdAt: '2024-02-05' },
            { id: 3, name: 'Bektaş Ali Ekber', phone: '+90 536 777 8899', email: 'bektasaliekber83@gmail.com', tabdkNo: '33333333333', address: 'Ankara, Türkiye', createdAt: '2024-02-10' }
        ];
        
        let categories = [
            { id: 1, name: 'Bira', description: 'Bira çeşitleri' },
            { id: 2, name: 'Şarap', description: 'Şarap çeşitleri' },
            { id: 3, name: 'Viski', description: 'Viski çeşitleri' },
            { id: 4, name: 'Rakı', description: 'Rakı çeşitleri' },
            { id: 5, name: 'Cin', description: 'Cin çeşitleri' },
            { id: 6, name: 'Votka', description: 'Votka çeşitleri' },
            { id: 7, name: 'Tekila', description: 'Tekila çeşitleri' },
            { id: 8, name: 'Konyak', description: 'Konyak çeşitleri' },
            { id: 9, name: 'Likör', description: 'Likör çeşitleri' },
            { id: 10, name: 'Şampanya', description: 'Şampanya çeşitleri' }
        ];
        
        let products = [
            { id: 1, name: 'Efes Pilsen 500ml', categoryId: 1, supplierId: 1, stock: 150, shelfPrice: 25, sellingPrice: 20, image: null },
            { id: 2, name: 'Bomonti Filtresiz 330ml', categoryId: 1, supplierId: 1, stock: 200, shelfPrice: 22, sellingPrice: 18, image: null },
            { id: 3, name: 'Kavaklidere Kırmızı Şarap', categoryId: 2, supplierId: 2, stock: 50, shelfPrice: 180, sellingPrice: 150, image: null },
            { id: 4, name: 'Yeni Rakı 700ml', categoryId: 4, supplierId: 1, stock: 80, shelfPrice: 320, sellingPrice: 280, image: null },
            { id: 5, name: "Jack Daniel's Old No.7 35cl", categoryId: 3, supplierId: 1, stock: 25, shelfPrice: 885, sellingPrice: 750, image: null },
            { id: 6, name: "Jack Daniel's Old No.7 50cl", categoryId: 3, supplierId: 1, stock: 30, shelfPrice: 1195, sellingPrice: 1050, image: null },
            { id: 7, name: "Jack Daniel's Old No.7 70cl", categoryId: 3, supplierId: 1, stock: 40, shelfPrice: 1595, sellingPrice: 1350, image: null },
            { id: 8, name: "Jack Daniel's Old No.7 100cl", categoryId: 3, supplierId: 1, stock: 15, shelfPrice: 2195, sellingPrice: 1950, image: null },
            { id: 9, name: 'Efes Şişe Bira', categoryId: 1, supplierId: 1, stock: 120, shelfPrice: 95, sellingPrice: 85, image: null },
            { id: 10, name: 'Efes Kutu Bira', categoryId: 1, supplierId: 1, stock: 100, shelfPrice: 95, sellingPrice: 85, image: null },
            { id: 11, name: 'Efes Özel Seri Bira', categoryId: 1, supplierId: 1, stock: 80, shelfPrice: 95, sellingPrice: 85, image: null },
            { id: 12, name: 'Tuborg Gold Şişe 50cl', categoryId: 1, supplierId: 1, stock: 90, shelfPrice: 93, sellingPrice: 83, image: null },
            { id: 13, name: 'Tuborg Gold Şişe 33cl', categoryId: 1, supplierId: 1, stock: 110, shelfPrice: 80, sellingPrice: 72, image: null },
            { id: 14, name: 'Tuborg Gold Kutu 50cl', categoryId: 1, supplierId: 1, stock: 85, shelfPrice: 95, sellingPrice: 85, image: null },
            { id: 15, name: 'Tuborg Gold Kutu 33cl', categoryId: 1, supplierId: 1, stock: 95, shelfPrice: 80, sellingPrice: 72, image: null },
            { id: 16, name: 'Beefeater Original 70cl', categoryId: 5, supplierId: 1, stock: 45, shelfPrice: 1550, sellingPrice: 1395, image: null },
            { id: 17, name: 'Beefeater Pink 70cl', categoryId: 5, supplierId: 1, stock: 35, shelfPrice: 1550, sellingPrice: 1395, image: null },
            { id: 18, name: 'Beefeater 24 70cl', categoryId: 5, supplierId: 1, stock: 25, shelfPrice: 2300, sellingPrice: 2070, image: null },
            { id: 19, name: 'Beefeater Blood Orange 70cl', categoryId: 5, supplierId: 1, stock: 30, shelfPrice: 1550, sellingPrice: 1395, image: null },
            // Tekila Products
            { id: 20, name: 'Olmeca Gold 70cl', categoryId: 7, supplierId: 1, stock: 40, shelfPrice: 1400, sellingPrice: 1250, image: null },
            { id: 21, name: 'Olmeca Altos Plata 70cl', categoryId: 7, supplierId: 1, stock: 25, shelfPrice: 2000, sellingPrice: 1800, image: null },
            { id: 22, name: 'Olmeca Altos Reposado 70cl', categoryId: 7, supplierId: 1, stock: 20, shelfPrice: 2050, sellingPrice: 1850, image: null },
            { id: 23, name: 'Olmeca Dark Chocolate 70cl', categoryId: 7, supplierId: 1, stock: 35, shelfPrice: 1350, sellingPrice: 1200, image: null },
            // Konyak Products
            { id: 24, name: 'Martell VS 70cl', categoryId: 8, supplierId: 1, stock: 30, shelfPrice: 2200, sellingPrice: 1950, image: null },
            { id: 25, name: 'Martell VSOP 70cl', categoryId: 8, supplierId: 1, stock: 20, shelfPrice: 3250, sellingPrice: 2900, image: null },
            { id: 26, name: 'Martell XO 70cl', categoryId: 8, supplierId: 1, stock: 8, shelfPrice: 14500, sellingPrice: 12750, image: null },
            // Votka Products
            { id: 27, name: 'Smirnoff North 70cl', categoryId: 6, supplierId: 1, stock: 50, shelfPrice: 1250, sellingPrice: 1100, image: null },
            { id: 28, name: 'Smirnoff Green Apple 70cl', categoryId: 6, supplierId: 1, stock: 45, shelfPrice: 1250, sellingPrice: 1100, image: null },
            { id: 29, name: 'Smirnoff Raspberry 70cl', categoryId: 6, supplierId: 1, stock: 45, shelfPrice: 1250, sellingPrice: 1100, image: null },
            { id: 30, name: 'Ketel One 70cl', categoryId: 6, supplierId: 1, stock: 35, shelfPrice: 1350, sellingPrice: 1200, image: null },
            { id: 31, name: 'Cîroc 70cl', categoryId: 6, supplierId: 1, stock: 15, shelfPrice: 2450, sellingPrice: 2200, image: null },
            { id: 32, name: "Gordon's Vodka 70cl", categoryId: 6, supplierId: 1, stock: 60, shelfPrice: 1150, sellingPrice: 1000, image: null },
            { id: 33, name: 'Smirnoff Ice 33cl', categoryId: 6, supplierId: 1, stock: 120, shelfPrice: 165, sellingPrice: 145, image: null },
            // Rakı Products
            { id: 34, name: 'Yeni Rakı 35cl', categoryId: 4, supplierId: 1, stock: 60, shelfPrice: 665, sellingPrice: 595, image: null },
            { id: 35, name: 'Yeni Rakı 50cl', categoryId: 4, supplierId: 1, stock: 50, shelfPrice: 925, sellingPrice: 825, image: null },
            { id: 36, name: 'Yeni Rakı 70cl', categoryId: 4, supplierId: 1, stock: 45, shelfPrice: 1220, sellingPrice: 1090, image: null },
            { id: 37, name: 'Yeni Rakı 100cl', categoryId: 4, supplierId: 1, stock: 30, shelfPrice: 1625, sellingPrice: 1450, image: null },
            { id: 38, name: 'Yeni Rakı Uzun Demleme 70cl', categoryId: 4, supplierId: 1, stock: 35, shelfPrice: 1450, sellingPrice: 1300, image: null },
            { id: 39, name: 'Tekirdağ Rakısı 70cl', categoryId: 4, supplierId: 1, stock: 40, shelfPrice: 1400, sellingPrice: 1250, image: null },
            { id: 40, name: 'Tekirdağ Rakısı Altın Seri 70cl', categoryId: 4, supplierId: 1, stock: 25, shelfPrice: 1595, sellingPrice: 1425, image: null },
            { id: 41, name: 'Tekirdağ Rakısı No. 10 70cl', categoryId: 4, supplierId: 1, stock: 20, shelfPrice: 2020, sellingPrice: 1800, image: null },
            // Şarap Products - Kayra Versus Series
            { id: 42, name: 'Kayra Versus Alp.Ökg 2022 75cl', categoryId: 2, supplierId: 1, stock: 30, shelfPrice: 1175, sellingPrice: 1050, image: null },
            { id: 43, name: 'Kayra Versus Ddc.Blend 2022 75cl', categoryId: 2, supplierId: 1, stock: 30, shelfPrice: 1175, sellingPrice: 1050, image: null },
            { id: 44, name: 'Kayra Versus Shr.Vio 2020 75cl', categoryId: 2, supplierId: 1, stock: 25, shelfPrice: 1175, sellingPrice: 1050, image: null },
            { id: 45, name: 'Kayra Versus Cab.Fra 2021 75cl', categoryId: 2, supplierId: 1, stock: 25, shelfPrice: 1175, sellingPrice: 1050, image: null },
            { id: 46, name: 'Kayra Versus Cha.Vio 2022 75cl', categoryId: 2, supplierId: 1, stock: 30, shelfPrice: 1120, sellingPrice: 1000, image: null },
            // Şarap Products - Buzbağ Series
            { id: 47, name: 'Buzbağ Elazığ Ökg 2023 75cl', categoryId: 2, supplierId: 1, stock: 50, shelfPrice: 490, sellingPrice: 439, image: null },
            { id: 48, name: 'Buzbağ Ankara Kk 2023 75cl', categoryId: 2, supplierId: 1, stock: 50, shelfPrice: 490, sellingPrice: 439, image: null },
            { id: 49, name: 'Buzbağ Klasik 2022 37.5cl', categoryId: 2, supplierId: 1, stock: 80, shelfPrice: 210, sellingPrice: 189, image: null },
            { id: 50, name: 'Buzbağ Klasik 2023 75cl', categoryId: 2, supplierId: 1, stock: 60, shelfPrice: 480, sellingPrice: 429, image: null },
            { id: 51, name: 'Buzbağ Reserve 2021 75cl', categoryId: 2, supplierId: 1, stock: 35, shelfPrice: 670, sellingPrice: 599, image: null },
            { id: 52, name: 'Buzbağ Reserve 2021 150cl', categoryId: 2, supplierId: 1, stock: 15, shelfPrice: 1400, sellingPrice: 1250, image: null },
            { id: 53, name: 'Buzbağ Reserve Beyaz 2021 75cl', categoryId: 2, supplierId: 1, stock: 35, shelfPrice: 670, sellingPrice: 599, image: null },
            { id: 54, name: 'Buzbağ Beyaz 2023 75cl', categoryId: 2, supplierId: 1, stock: 60, shelfPrice: 480, sellingPrice: 429, image: null },
            { id: 55, name: 'Buzbağ Ökg Roze 2023 75cl', categoryId: 2, supplierId: 1, stock: 45, shelfPrice: 480, sellingPrice: 429, image: null },
            // Şampanya Products
            { id: 56, name: 'Marengo Brut Bianco', categoryId: 10, supplierId: 1, stock: 30, shelfPrice: 1570, sellingPrice: 1400, image: null },
            { id: 57, name: 'Cavicchioli Brut', categoryId: 10, supplierId: 1, stock: 20, shelfPrice: 2690, sellingPrice: 2400, image: null },
            { id: 58, name: 'Henkell Blanc de Blanc', categoryId: 10, supplierId: 1, stock: 25, shelfPrice: 2950, sellingPrice: 2630, image: null },
            { id: 59, name: 'Coppiere Prosecco Frizzante', categoryId: 10, supplierId: 1, stock: 15, shelfPrice: 3920, sellingPrice: 3500, image: null },
            { id: 60, name: 'Gordon Rouge', categoryId: 10, supplierId: 1, stock: 40, shelfPrice: 950, sellingPrice: 850, image: null },
            { id: 61, name: 'Villa Sandi Prosecco', categoryId: 10, supplierId: 1, stock: 50, shelfPrice: 620, sellingPrice: 550, image: null },
            // Likör Products
            { id: 62, name: 'Jägermeister 35cl', categoryId: 9, supplierId: 1, stock: 35, shelfPrice: 645, sellingPrice: 575, image: null },
            { id: 63, name: 'Jägermeister 50cl', categoryId: 9, supplierId: 1, stock: 30, shelfPrice: 885, sellingPrice: 790, image: null },
            { id: 64, name: 'Jägermeister 70cl', categoryId: 9, supplierId: 1, stock: 25, shelfPrice: 1175, sellingPrice: 1050, image: null },
            { id: 65, name: 'Baileys Original 70cl', categoryId: 9, supplierId: 1, stock: 40, shelfPrice: 1095, sellingPrice: 975, image: null },
            { id: 66, name: 'Baileys Original 50cl', categoryId: 9, supplierId: 1, stock: 45, shelfPrice: 980, sellingPrice: 875, image: null }
        ];
        
        let orders = [
            { id: 1, customerId: 1, supplierId: 1, status: 'pending', total: 40, items: [{ productId: 1, quantity: 2, price: 40 }], createdAt: '2024-03-01' },
            { id: 2, customerId: 2, supplierId: 2, status: 'completed', total: 150, items: [{ productId: 3, quantity: 1, price: 150 }], createdAt: '2024-03-02' }
        ];
        
        let cart = [];
        
        // Navigation Configuration
        const navigationConfig = {
            admin: [
                { id: 'dashboard', label: 'Dashboard', icon: 'home' },
                { id: 'suppliers', label: 'Tedarikçi Yönetimi', icon: 'truck' },
                { id: 'customers', label: 'Müşteri Yönetimi', icon: 'users' },
                { id: 'products', label: 'Ürün Yönetimi', icon: 'package' },
                { id: 'orders', label: 'Sipariş Yönetimi', icon: 'shopping-cart' }
            ],
            supplier: [
                { id: 'dashboard', label: 'Dashboard', icon: 'home' },
                { id: 'products', label: 'Ürün Yönetimi', icon: 'package' },
                { id: 'orders', label: 'Siparişlerim', icon: 'shopping-cart' }
            ],
            customer: [
                { id: 'dashboard', label: 'Dashboard', icon: 'home' },
                { id: 'browse', label: 'Ürünler', icon: 'search' },
                { id: 'cart', label: 'Sepetim', icon: 'shopping-bag' },
                { id: 'orders', label: 'Siparişlerim', icon: 'list' }
            ]
        };
        
        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            const colors = {
                success: 'bg-green-500 text-white',
                error: 'bg-red-500 text-white',
                info: 'bg-blue-500 text-white',
                warning: 'bg-yellow-500 text-white'
            };
            
            notification.className = `fixed top-4 right-4 ${colors[type] || colors.info} px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 translate-x-full`;
            notification.innerHTML = `
                <div class="flex items-center space-x-2">
                    <i data-lucide="${type === 'success' ? 'check-circle' : type === 'error' ? 'x-circle' : type === 'warning' ? 'alert-triangle' : 'info'}" class="w-5 h-5"></i>
                    <span>${message}</span>
                    <button onclick="this.parentElement.parentElement.remove()" class="ml-2 text-white hover:text-gray-200">
                        <i data-lucide="x" class="w-4 h-4"></i>
                    </button>
                </div>
            `;
            
            document.body.appendChild(notification);
            lucide.createIcons();
            
            setTimeout(() => {
                notification.classList.remove('translate-x-full');
            }, 100);
            
            setTimeout(() => {
                notification.classList.add('translate-x-full');
                setTimeout(() => {
                    if (notification.parentElement) {
                        notification.remove();
                    }
                }, 300);
            }, 5000);
        }
        
        function logout() {
            if (confirm('Çıkış yapmak istediğinizden emin misiniz?')) {
                currentUser = null;
                isLoggedIn = false;
                cart = [];
                showLoginScreen();
            }
        }
        
        // Initialize Application
        function initApp() {
            setupEventListeners();
            if (!isLoggedIn) {
                showLoginScreen();
            } else {
                showMainApp();
            }
            lucide.createIcons();
        }
        
        // Login Screen
        function showLoginScreen() {
            document.body.innerHTML = `
                <div class="min-h-screen bg-gradient-to-br from-blue-300 to-purple-300 flex items-center justify-center p-4">
                    <div class="bg-white rounded-lg shadow-xl w-full max-w-md p-8">
                        <div class="text-center mb-8">
                            <h1 class="text-3xl font-bold text-blue-600 mb-2">TanePro B2B</h1>
                            <p class="text-gray-600">Yönetim Paneli</p>
                        </div>
                        
                        <form onsubmit="handleLogin(event)" class="space-y-6">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">E-posta</label>
                                <input type="email" name="email" required 
                                       class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                       placeholder="E-posta adresinizi girin">
                            </div>
                            
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Şifre</label>
                                <input type="password" name="password" required 
                                       class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                       placeholder="Şifrenizi girin">
                            </div>
                            
                            <button type="submit" 
                                    class="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                                Giriş Yap
                            </button>
                        </form>
                        
                        <div class="mt-6 p-4 bg-gray-50 rounded-lg">
                            <p class="text-sm text-gray-600 mb-3">Demo Giriş Bilgileri:</p>
                            <div class="space-y-2">
                                <div class="text-xs">
                                    <p class="font-medium text-gray-700">Admin:</p>
                                    <p class="text-gray-500">admin@tanepro.com / 123456</p>
                                </div>
                                <div class="text-xs">
                                    <p class="font-medium text-gray-700">Tedarikçi:</p>
                                    <p class="text-gray-500">tedarikci@tanepro.com / 123456</p>
                                </div>
                                <div class="text-xs">
                                    <p class="font-medium text-gray-700">Müşteri 1:</p>
                                    <p class="text-gray-500">musteri@tanepro.com / 123456</p>
                                </div>
                                <div class="text-xs">
                                    <p class="font-medium text-gray-700">Müşteri 2:</p>
                                    <p class="text-gray-500">bektasaliekber83@gmail.com / 123456</p>
                                </div>
                            </div>
                        </div>
                        
                        <div id="loginError" class="hidden mt-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg text-sm"></div>
                    </div>
                </div>
            `;
            lucide.createIcons();
        }
        
        // Handle Login
        function handleLogin(event) {
            event.preventDefault();
            const formData = new FormData(event.target);
            const email = formData.get('email');
            const password = formData.get('password');
            
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                currentUser = user;
                isLoggedIn = true;
                showMainApp();
            } else {
                const errorDiv = document.getElementById('loginError');
                errorDiv.textContent = 'Geçersiz e-posta veya şifre!';
                errorDiv.classList.remove('hidden');
            }
        }
        
        // Show Main Application
        function showMainApp() {
            document.body.innerHTML = `
                <!-- Mobile Menu Overlay -->
                <div id="mobileOverlay" class="fixed inset-0 bg-black bg-opacity-50 z-40 hidden lg:hidden"></div>
                
                <!-- Sidebar -->
                <div id="sidebar" class="fixed left-0 top-0 h-full w-64 bg-white shadow-lg z-50 transform -translate-x-full lg:translate-x-0 sidebar-transition">
                    <div class="p-6 border-b border-gray-200">
                        <h1 class="text-2xl font-bold text-blue-600">TanePro B2B</h1>
                        <div class="mt-2 flex items-center space-x-2">
                            <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                <i data-lucide="user" class="w-4 h-4 text-blue-600"></i>
                            </div>
                            <div>
                                <p class="text-sm font-medium" id="userName">${currentUser.name}</p>
                                <p class="text-xs text-gray-500" id="userRole">${currentUser.role === 'admin' ? 'Yönetici' : currentUser.role === 'supplier' ? 'Tedarikçi' : 'Müşteri'}</p>
                            </div>
                        </div>
                    </div>
                    
                    <nav class="p-4 space-y-2" id="sidebarNav">
                        <!-- Navigation will be populated by JavaScript -->
                    </nav>
                    
                    <div class="absolute bottom-4 left-4 right-4">
                        <button onclick="logout()" class="w-full flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                            <i data-lucide="log-out" class="w-4 h-4"></i>
                            <span>Çıkış Yap</span>
                        </button>
                    </div>
                </div>
                
                <!-- Main Content -->
                <div class="lg:ml-64">
                    <!-- Header -->
                    <header class="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-4">
                                <button id="mobileMenuBtn" class="lg:hidden p-2 rounded-lg hover:bg-gray-100">
                                    <i data-lucide="menu" class="w-5 h-5"></i>
                                </button>
                                <h2 class="text-xl font-semibold text-gray-800" id="pageTitle">Dashboard</h2>
                            </div>
                            <div class="flex items-center space-x-4">
                                <button class="p-2 rounded-lg hover:bg-gray-100 relative">
                                    <i data-lucide="bell" class="w-5 h-5 text-gray-600"></i>
                                    <span class="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                                </button>
                                <div class="relative">
                                    <button id="profileBtn" class="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100">
                                        <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                            <i data-lucide="user" class="w-4 h-4 text-blue-600"></i>
                                        </div>
                                        <i data-lucide="chevron-down" class="w-4 h-4 text-gray-400"></i>
                                    </button>
                                </div>
                                <button onclick="logout()" class="flex items-center space-x-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                    <i data-lucide="log-out" class="w-4 h-4"></i>
                                    <span class="hidden sm:inline">Çıkış</span>
                                </button>
                            </div>
                        </div>
                    </header>
                    
                    <!-- Content Area -->
                    <main class="p-6" id="mainContent">
                        <!-- Content will be populated by JavaScript -->
                    </main>
                </div>
                
                <!-- Modals -->
                <div id="modalOverlay" class="fixed inset-0 bg-black bg-opacity-50 z-50 hidden flex items-center justify-center p-4">
                    <div id="modalContent" class="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <!-- Modal content will be populated by JavaScript -->
                    </div>
                </div>
            `;
            
            setupEventListeners();
            renderNavigation();
            renderPage('dashboard');
            lucide.createIcons();
        }
        
        // Event Listeners
        function setupEventListeners() {
            document.getElementById('mobileMenuBtn').addEventListener('click', toggleMobileMenu);
            document.getElementById('mobileOverlay').addEventListener('click', closeMobileMenu);
            document.getElementById('modalOverlay').addEventListener('click', (e) => {
                if (e.target === e.currentTarget) closeModal();
            });
        }
        
        // Mobile Menu Functions
        function toggleMobileMenu() {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('mobileOverlay');
            
            sidebar.classList.toggle('-translate-x-full');
            overlay.classList.toggle('hidden');
        }
        
        function closeMobileMenu() {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('mobileOverlay');
            
            sidebar.classList.add('-translate-x-full');
            overlay.classList.add('hidden');
        }
        
        // Navigation
        function renderNavigation() {
            const nav = document.getElementById('sidebarNav');
            const navItems = navigationConfig[currentUser.role] || [];
            
            nav.innerHTML = navItems.map(item => `
                <button onclick="renderPage('${item.id}')" 
                        class="nav-item w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors ${currentPage === item.id ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}">
                    <i data-lucide="${item.icon}" class="w-5 h-5"></i>
                    <span>${item.label}</span>
                </button>
            `).join('');
        }
        
        // Page Rendering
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
            
            closeMobileMenu();
            lucide.createIcons();
        }
        
        // Dashboard
        function renderDashboard() {
            const stats = getStatsForRole();
            
            return `
                <div class="fade-in">
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        ${stats.map(stat => `
                            <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200 card-hover">
                                <div class="flex items-center justify-between">
                                    <div>
                                        <p class="text-sm text-gray-600">${stat.label}</p>
                                        <p class="text-2xl font-bold text-gray-900">${stat.value}</p>
                                        <p class="text-xs text-green-600 mt-1">${stat.change}</p>
                                    </div>
                                    <div class="w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center">
                                        <i data-lucide="${stat.icon}" class="w-6 h-6 text-${stat.color}-600"></i>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <h3 class="text-lg font-semibold mb-4">Son Aktiviteler</h3>
                            <div class="space-y-4">
                                ${getRecentActivities().map(activity => `
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-${activity.color}-100 rounded-full flex items-center justify-center">
                                            <i data-lucide="${activity.icon}" class="w-4 h-4 text-${activity.color}-600"></i>
                                        </div>
                                        <div class="flex-1">
                                            <p class="text-sm text-gray-900">${activity.text}</p>
                                            <p class="text-xs text-gray-500">${activity.time}</p>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        
                        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <h3 class="text-lg font-semibold mb-4">Hızlı İşlemler</h3>
                            <div class="grid grid-cols-2 gap-4">
                                ${getQuickActions().map(action => `
                                    <button onclick="${action.onclick}" class="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center">
                                        <i data-lucide="${action.icon}" class="w-6 h-6 mx-auto mb-2 text-blue-600"></i>
                                        <p class="text-sm font-medium">${action.label}</p>
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
        
        // Suppliers Management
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
                                                    <div class="text-sm font-medium text-gray-900">${supplier.name}</div>
                                                    <div class="text-sm text-gray-500">${supplier.address}</div>
                                                </div>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div class="text-sm text-gray-900">${supplier.phone}</div>
                                                <div class="text-sm text-gray-500">${supplier.email}</div>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${supplier.tabdkNo}</td>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${formatDate(supplier.createdAt)}</td>
                                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <button class="text-blue-600 hover:text-blue-900 mr-3">Düzenle</button>
                                                <button class="text-red-600 hover:text-red-900">Sil</button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
        }
        
        // Customers Management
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
                                                    <div class="text-sm font-medium text-gray-900">${customer.name}</div>
                                                    <div class="text-sm text-gray-500">${customer.address}</div>
                                                </div>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div class="text-sm text-gray-900">${customer.phone}</div>
                                                <div class="text-sm text-gray-500">${customer.email}</div>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${customer.tabdkNo}</td>
                                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${formatDate(customer.createdAt)}</td>
                                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <button class="text-blue-600 hover:text-blue-900 mr-3">Düzenle</button>
                                                <button class="text-red-600 hover:text-red-900">Sil</button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
        }
        
        // Orders Management
        function renderOrders() {
            return `
                <div class="fade-in">
                    <div class="flex justify-between items-center mb-6">
                        <div class="flex items-center space-x-4">
                            <input type="text" placeholder="Sipariş ara..." 
                                   class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <select class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">Tüm Durumlar</option>
                                <option value="pending">Beklemede</option>
                                <option value="processing">İşleniyor</option>
                                <option value="completed">Tamamlandı</option>
                                <option value="cancelled">İptal Edildi</option>
                            </select>
                        </div>
                        <button class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                            <i data-lucide="download" class="w-4 h-4 inline mr-2"></i>CSV İndir
                        </button>
                    </div>
                    
                    <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                        <div class="overflow-x-auto">
                            <table class="w-full">
                                <thead class="bg-gray-50">
                                    <tr>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sipariş No</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Müşteri</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Toplam</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tarih</th>
                                        <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white divide-y divide-gray-200">
                                    ${orders.map(order => {
                                        const customer = customers.find(c => c.id === order.customerId);
                                        return `
                                            <tr class="hover:bg-gray-50">
                                                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#${order.id.toString().padStart(6, '0')}</td>
                                                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${customer?.name || 'Bilinmiyor'}</td>
                                                <td class="px-6 py-4 whitespace-nowrap">
                                                    <span class="px-2 py-1 text-xs font-medium rounded-full ${getStatusBadgeClass(order.status)}">
                                                        ${getStatusText(order.status)}
                                                    </span>
                                                </td>
                                                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${formatCurrency(order.total)}</td>
                                                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${formatDate(order.createdAt)}</td>
                                                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <button class="text-blue-600 hover:text-blue-900 mr-3">Görüntüle</button>
                                                    <button class="text-green-600 hover:text-green-900">Güncelle</button>
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
        }
        
        // Products Management
        function renderProducts() {
            return `
                <div class="fade-in">
                    <div class="flex justify-between items-center mb-6">
                        <div class="flex items-center space-x-4">
                            <input type="text" placeholder="Ürün ara..." 
                                   class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <div class="flex items-center space-x-3">
                            <button onclick="downloadProductsCSV()" class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                                <i data-lucide="download" class="w-4 h-4 inline mr-2"></i>CSV İndir
                            </button>
                            <button onclick="openCSVUploadModal()" class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                                <i data-lucide="upload" class="w-4 h-4 inline mr-2"></i>CSV Yükle
                            </button>
                            <button onclick="openAddProductModal()" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                                <i data-lucide="plus" class="w-4 h-4 inline mr-2"></i>Yeni Ürün
                            </button>
                        </div>
                    </div>
                    
                    <!-- Category Filter Bar -->
                    <div class="mb-6">
                        <div class="flex flex-wrap gap-3">
                            <button onclick="filterProductsByCategory('')" 
                                    class="category-filter px-4 py-2 ${selectedCategoryId === '' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'} rounded-lg hover:bg-blue-700 hover:text-white transition-colors">
                                Tüm Kategoriler
                            </button>
                            ${categories.map(cat => `
                                <button onclick="filterProductsByCategory(${cat.id})" 
                                        class="category-filter px-4 py-2 ${selectedCategoryId == cat.id ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'} rounded-lg hover:bg-blue-700 hover:text-white transition-colors">
                                    ${cat.name}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        ${getFilteredProducts().map(product => {
                            const category = categories.find(c => c.id === product.categoryId);
                            const discountPercent = Math.round(((product.shelfPrice - product.sellingPrice) / product.shelfPrice) * 100);
                            return `
                                <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden card-hover">
                                    <div class="h-64 bg-gray-100 flex items-center justify-center relative">
                                        ${product.image ? 
                                            `<img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">` :
                                            `<i data-lucide="image" class="w-12 h-12 text-gray-400"></i>`
                                        }
                                        ${discountPercent > 0 ? 
                                            `<div class="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                                                %${discountPercent} İndirim
                                            </div>` : ''
                                        }
                                        <div class="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                                            ${formatCurrency(product.shelfPrice)}
                                        </div>
                                    </div>
                                    <div class="p-4">
                                        <div class="flex items-center justify-between mb-2">
                                            <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">${category?.name || 'Kategori Yok'}</span>
                                            <span class="text-xs ${product.stock > 10 ? 'text-green-600' : product.stock > 0 ? 'text-yellow-600' : 'text-red-600'}">
                                                Stok: ${product.stock}
                                            </span>
                                        </div>
                                        <h3 class="font-medium text-gray-900 mb-2">${product.name}</h3>
                                        <div class="flex items-center justify-between">
                                            <div>
                                                <p class="text-lg font-bold text-green-600">${formatCurrency(product.sellingPrice)}</p>
                                            </div>
                                            <div class="flex space-x-2">
                                                <button onclick="openEditProductModal(${product.id})" class="text-blue-600 hover:text-blue-800">
                                                    <i data-lucide="edit" class="w-4 h-4"></i>
                                                </button>
                                                <button onclick="deleteProduct(${product.id})" class="text-red-600 hover:text-red-800">
                                                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }
        
        // Browse Products (Customer)
        function renderBrowse() {
            return `
                <div class="fade-in">
                    <div class="flex justify-between items-center mb-6">
                        <div class="flex items-center space-x-4">
                            <input type="text" placeholder="Ürün ara..." 
                                   class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <button onclick="renderPage('cart')" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors relative">
                            <i data-lucide="shopping-cart" class="w-4 h-4 inline mr-2"></i>Sepet (${cart.length})
                        </button>
                    </div>
                    
                    <!-- Category Filter Bar -->
                    <div class="mb-6">
                        <div class="flex flex-wrap gap-3">
                            <button onclick="filterProductsByCategory('')" 
                                    class="category-filter px-4 py-2 ${selectedCategoryId === '' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'} rounded-lg hover:bg-blue-700 hover:text-white transition-colors">
                                Tüm Kategoriler
                            </button>
                            ${categories.map(cat => `
                                <button onclick="filterProductsByCategory(${cat.id})" 
                                        class="category-filter px-4 py-2 ${selectedCategoryId == cat.id ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'} rounded-lg hover:bg-blue-700 hover:text-white transition-colors">
                                    ${cat.name}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        ${getFilteredProducts().map(product => {
                            const category = categories.find(c => c.id === product.categoryId);
                            const discountPercent = Math.round(((product.shelfPrice - product.sellingPrice) / product.shelfPrice) * 100);
                            return `
                                <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden card-hover">
                                    <div class="h-64 bg-gray-100 flex items-center justify-center relative">
                                        ${product.image ? 
                                            `<img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">` :
                                            `<i data-lucide="image" class="w-12 h-12 text-gray-400"></i>`
                                        }
                                        ${discountPercent > 0 ? 
                                            `<div class="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                                                %${discountPercent} İndirim
                                            </div>` : ''
                                        }
                                        <div class="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                                            ${formatCurrency(product.shelfPrice)}
                                        </div>
                                    </div>
                                    <div class="p-4">
                                        <div class="flex items-center justify-between mb-2">
                                            <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">${category?.name || 'Kategori Yok'}</span>
                                        </div>
                                        <h3 class="font-medium text-gray-900 mb-2">${product.name}</h3>
                                        <div class="flex items-center justify-between mb-3">
                                            <div>
                                                <p class="text-lg font-bold text-green-600">${formatCurrency(product.sellingPrice)}</p>
                                            </div>
                                            <span class="text-xs ${product.stock > 10 ? 'text-green-600' : product.stock > 0 ? 'text-yellow-600' : 'text-red-600'}">
                                                ${product.stock > 0 ? `${product.stock} adet` : 'Stokta Yok'}
                                            </span>
                                        </div>
                                        <button ${product.stock > 0 ? `onclick="addToCart(${product.id})"` : 'disabled'} 
                                                class="w-full px-4 py-2 ${product.stock > 0 ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'} rounded-lg transition-colors">
                                            <i data-lucide="shopping-cart" class="w-4 h-4 inline mr-2"></i>
                                            ${product.stock > 0 ? 'Sepete Ekle' : 'Stokta Yok'}
                                        </button>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }
        
        // Cart Management
        function renderCart() {
            const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            return `
                <div class="fade-in">
                    <div class="flex justify-between items-center mb-6">
                        <div>
                            <h2 class="text-2xl font-bold text-gray-900">Sepetim</h2>
                            <p class="text-gray-600">${cart.length} ürün</p>
                        </div>
                        <div class="flex space-x-3">
                            <button onclick="clearCart()" class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                                <i data-lucide="trash-2" class="w-4 h-4 inline mr-2"></i>Sepeti Temizle
                            </button>
                            <button onclick="renderPage('browse')" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                                <i data-lucide="plus" class="w-4 h-4 inline mr-2"></i>Ürün Ekle
                            </button>
                        </div>
                    </div>
                    
                    ${cart.length === 0 ? `
                        <div class="text-center py-12">
                            <i data-lucide="shopping-cart" class="w-16 h-16 text-gray-300 mx-auto mb-4"></i>
                            <h3 class="text-lg font-medium text-gray-900 mb-2">Sepetiniz boş</h3>
                            <p class="text-gray-600 mb-6">Alışverişe başlamak için ürünlere göz atın</p>
                            <button onclick="renderPage('browse')" class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                                Ürünlere Göz At
                            </button>
                        </div>
                    ` : `
                        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <!-- Cart Items -->
                            <div class="lg:col-span-2 space-y-4">
                                ${cart.map(item => {
                                    const product = products.find(p => p.id === item.productId);
                                    const category = categories.find(c => c.id === product?.categoryId);
                                    
                                    return `
                                        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                            <div class="flex items-center space-x-4">
                                                <div class="w-20 h-24 bg-gray-100 rounded-lg flex items-center justify-center">
                                                    ${product?.image ? 
                                                        `<img src="${product.image}" alt="${product?.name}" class="w-full h-full object-cover rounded-lg">` :
                                                        `<i data-lucide="image" class="w-8 h-8 text-gray-400"></i>`
                                                    }
                                                </div>
                                                <div class="flex-1">
                                                    <h3 class="font-medium text-gray-900">${product?.name || 'Ürün bulunamadı'}</h3>
                                                    <p class="text-sm text-gray-500">${category?.name || 'Kategori'}</p>
                                                    <p class="text-lg font-bold text-green-600 mt-1">${formatCurrency(item.price)}</p>
                                                </div>
                                                <div class="flex items-center space-x-3">
                                                    <button onclick="updateCartQuantity(${item.productId}, ${item.quantity - 1})" 
                                                            class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                                                        <i data-lucide="minus" class="w-4 h-4"></i>
                                                    </button>
                                                    <span class="w-12 text-center font-medium">${item.quantity}</span>
                                                    <button onclick="updateCartQuantity(${item.productId}, ${item.quantity + 1})" 
                                                            class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                                                        <i data-lucide="plus" class="w-4 h-4"></i>
                                                    </button>
                                                </div>
                                                <div class="text-right">
                                                    <p class="font-bold text-gray-900">${formatCurrency(item.price * item.quantity)}</p>
                                                    <button onclick="removeFromCart(${item.productId})" 
                                                            class="text-red-600 hover:text-red-700 text-sm mt-1">
                                                        <i data-lucide="trash-2" class="w-4 h-4 inline mr-1"></i>Kaldır
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                            
                            <!-- Order Summary -->
                            <div class="lg:col-span-1">
                                <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-6">
                                    <h3 class="text-lg font-semibold mb-4">Sipariş Özeti</h3>
                                    
                                    <div class="space-y-3 mb-4">
                                        <div class="flex justify-between">
                                            <span class="text-gray-600">Ara Toplam</span>
                                            <span class="font-medium">${formatCurrency(cartTotal)}</span>
                                        </div>
                                        <div class="flex justify-between">
                                            <span class="text-gray-600">KDV (%20)</span>
                                            <span class="font-medium">${formatCurrency(cartTotal * 0.20)}</span>
                                        </div>
                                        <div class="border-t pt-3">
                                            <div class="flex justify-between">
                                                <span class="text-lg font-semibold">Toplam</span>
                                                <span class="text-lg font-bold text-green-600">${formatCurrency(cartTotal * 1.20)}</span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div class="space-y-3">
                                        <button onclick="proceedToCheckout()" 
                                                class="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
                                            <i data-lucide="credit-card" class="w-4 h-4 inline mr-2"></i>Siparişi Tamamla
                                        </button>
                                        <button onclick="renderPage('browse')" 
                                                class="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                                            <i data-lucide="arrow-left" class="w-4 h-4 inline mr-2"></i>Alışverişe Devam
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `}
                </div>
            `;
        }
        
        // Modal Functions
        function openModal(content) {
            document.getElementById('modalContent').innerHTML = content;
            document.getElementById('modalOverlay').classList.remove('hidden');
            lucide.createIcons();
        }
        
        function closeModal() {
            document.getElementById('modalOverlay').classList.add('hidden');
        }
        
        function openAddSupplierModal() {
            openModal(`
                <div class="p-6">
                    <div class="flex items-center justify-between mb-6">
                        <h3 class="text-lg font-semibold">Yeni Tedarikçi Ekle</h3>
                        <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600">
                            <i data-lucide="x" class="w-5 h-5"></i>
                        </button>
                    </div>
                    
                    <form onsubmit="addSupplier(event)" class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Tedarikçi Adı *</label>
                            <input type="text" name="name" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Telefon *</label>
                                <input type="tel" name="phone" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">E-posta</label>
                                <input type="email" name="email" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">TABDK No *</label>
                            <input type="text" name="tabdkNo" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Adres</label>
                            <textarea name="address" rows="3" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
                        </div>
                        
                        <div class="flex justify-end space-x-3 pt-4">
                            <button type="button" onclick="closeModal()" class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">İptal</button>
                            <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Kaydet</button>
                        </div>
                    </form>
                </div>
            `);
        }
        
        function openAddCustomerModal() {
            openModal(`
                <div class="p-6">
                    <div class="flex items-center justify-between mb-6">
                        <h3 class="text-lg font-semibold">Yeni Müşteri Ekle</h3>
                        <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600">
                            <i data-lucide="x" class="w-5 h-5"></i>
                        </button>
                    </div>
                    
                    <form onsubmit="addCustomer(event)" class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Müşteri Adı *</label>
                            <input type="text" name="name" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Telefon *</label>
                                <input type="tel" name="phone" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">E-posta</label>
                                <input type="email" name="email" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">TABDK No *</label>
                            <input type="text" name="tabdkNo" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Adres</label>
                            <textarea name="address" rows="3" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
                        </div>
                        
                        <div class="flex justify-end space-x-3 pt-4">
                            <button type="button" onclick="closeModal()" class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">İptal</button>
                            <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Kaydet</button>
                        </div>
                    </form>
                </div>
            `);
        }
        
        function openAddProductModal() {
            openModal(`
                <div class="p-6">
                    <div class="flex items-center justify-between mb-6">
                        <h3 class="text-lg font-semibold">Yeni Ürün Ekle</h3>
                        <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600">
                            <i data-lucide="x" class="w-5 h-5"></i>
                        </button>
                    </div>
                    
                    <form onsubmit="addProduct(event)" class="space-y-4">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Kategori *</label>
                                <select name="categoryId" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                    <option value="">Kategori Seçin</option>
                                    ${categories.map(cat => `<option value="${cat.id}">${cat.name}</option>`).join('')}
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Ürün Adı *</label>
                                <input type="text" name="name" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Stok Miktarı *</label>
                                <input type="number" name="stock" required min="0" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Raf Fiyatı *</label>
                                <input type="number" name="shelfPrice" required min="0" step="0.01" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Satış Fiyatı *</label>
                                <input type="number" name="sellingPrice" required min="0" step="0.01" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Ürün Resmi</label>
                            <div class="flex items-center space-x-4">
                                <div id="imagePreview" class="w-24 h-32 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                                    <i data-lucide="image" class="w-8 h-8 text-gray-400"></i>
                                </div>
                                <div class="flex-1">
                                    <input type="file" id="productImage" name="image" accept="image/*" onchange="previewImage(this)" class="hidden">
                                    <button type="button" onclick="document.getElementById('productImage').click()" 
                                            class="px-4 py-2 bg-blue-50 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
                                        <i data-lucide="upload" class="w-4 h-4 inline mr-2"></i>Resim Seç
                                    </button>
                                    <p class="text-xs text-gray-500 mt-1">JPG, PNG veya GIF formatında, maksimum 5MB</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="flex justify-end space-x-3 pt-4">
                            <button type="button" onclick="closeModal()" class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">İptal</button>
                            <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Kaydet</button>
                        </div>
                    </form>
                </div>
            `);
        }
        
        function openEditProductModal(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) {
                showNotification('Ürün bulunamadı!', 'error');
                return;
            }
            
            openModal(`
                <div class="p-6">
                    <div class="flex items-center justify-between mb-6">
                        <h3 class="text-lg font-semibold">Ürün Düzenle</h3>
                        <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600">
                            <i data-lucide="x" class="w-5 h-5"></i>
                        </button>
                    </div>
                    
                    <form onsubmit="updateProduct(event, ${productId})" class="space-y-4">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Kategori *</label>
                                <select name="categoryId" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                    <option value="">Kategori Seçin</option>
                                    ${categories.map(cat => `<option value="${cat.id}" ${cat.id === product.categoryId ? 'selected' : ''}>${cat.name}</option>`).join('')}
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Ürün Adı *</label>
                                <input type="text" name="name" value="${product.name}" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Stok Miktarı *</label>
                                <input type="number" name="stock" value="${product.stock}" required min="0" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Raf Fiyatı *</label>
                                <input type="number" name="shelfPrice" value="${product.shelfPrice}" required min="0" step="0.01" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Satış Fiyatı *</label>
                                <input type="number" name="sellingPrice" value="${product.sellingPrice}" required min="0" step="0.01" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Ürün Resmi</label>
                            <div class="flex items-center space-x-4">
                                <div id="imagePreview" class="w-24 h-32 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                                    ${product.image ? 
                                        `<img src="${product.image}" alt="Current image" class="w-full h-full object-cover rounded-lg">` :
                                        `<i data-lucide="image" class="w-8 h-8 text-gray-400"></i>`
                                    }
                                </div>
                                <div class="flex-1">
                                    <input type="file" id="productImage" name="image" accept="image/*" onchange="previewImage(this)" class="hidden">
                                    <button type="button" onclick="document.getElementById('productImage').click()" 
                                            class="px-4 py-2 bg-blue-50 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
                                        <i data-lucide="upload" class="w-4 h-4 inline mr-2"></i>Resim Değiştir
                                    </button>
                                    <p class="text-xs text-gray-500 mt-1">JPG, PNG veya GIF formatında, maksimum 5MB</p>
                                    ${product.image ? '<p class="text-xs text-gray-500">Mevcut resmi değiştirmek için yeni bir resim seçin</p>' : ''}
                                </div>
                            </div>
                        </div>
                        
                        <div class="flex justify-end space-x-3 pt-4">
                            <button type="button" onclick="closeModal()" class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">İptal</button>
                            <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Güncelle</button>
                        </div>
                    </form>
                </div>
            `);
        }
        
        // Form Handlers
        function addSupplier(event) {
            event.preventDefault();
            const formData = new FormData(event.target);
            const newSupplier = {
                id: suppliers.length + 1,
                name: formData.get('name'),
                phone: formData.get('phone'),
                email: formData.get('email'),
                tabdkNo: formData.get('tabdkNo'),
                address: formData.get('address'),
                createdAt: new Date().toISOString().split('T')[0]
            };
            
            suppliers.push(newSupplier);
            closeModal();
            renderPage('suppliers');
            showNotification('Tedarikçi başarıyla eklendi!', 'success');
        }
        
        function addCustomer(event) {
            event.preventDefault();
            const formData = new FormData(event.target);
            const newCustomer = {
                id: customers.length + 1,
                name: formData.get('name'),
                phone: formData.get('phone'),
                email: formData.get('email'),
                tabdkNo: formData.get('tabdkNo'),
                address: formData.get('address'),
                createdAt: new Date().toISOString().split('T')[0]
            };
            
            customers.push(newCustomer);
            closeModal();
            renderPage('customers');
            showNotification('Müşteri başarıyla eklendi!', 'success');
        }
        
        function previewImage(input) {
            const preview = document.getElementById('imagePreview');
            
            if (input.files && input.files[0]) {
                const file = input.files[0];
                
                // Check file size (5MB limit)
                if (file.size > 5 * 1024 * 1024) {
                    showNotification('Dosya boyutu 5MB\'dan büyük olamaz!', 'error');
                    input.value = '';
                    return;
                }
                
                // Check file type
                if (!file.type.startsWith('image/')) {
                    showNotification('Lütfen geçerli bir resim dosyası seçin!', 'error');
                    input.value = '';
                    return;
                }
                
                const reader = new FileReader();
                reader.onload = function(e) {
                    preview.innerHTML = `<img src="${e.target.result}" alt="Preview" class="w-full h-full object-cover rounded-lg">`;
                };
                reader.readAsDataURL(file);
            } else {
                preview.innerHTML = '<i data-lucide="image" class="w-8 h-8 text-gray-400"></i>';
                lucide.createIcons();
            }
        }
        
        function addProduct(event) {
            event.preventDefault();
            const formData = new FormData(event.target);
            const imageFile = formData.get('image');
            let imageData = null;
            
            // Convert image to base64 if selected
            if (imageFile && imageFile.size > 0) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const newProduct = {
                        id: products.length + 1,
                        name: formData.get('name'),
                        categoryId: parseInt(formData.get('categoryId')),
                        supplierId: currentUser.supplierId || currentUser.id,
                        stock: parseInt(formData.get('stock')),
                        shelfPrice: parseFloat(formData.get('shelfPrice')),
                        sellingPrice: parseFloat(formData.get('sellingPrice')),
                        image: e.target.result
                    };
                    
                    products.push(newProduct);
                    closeModal();
                    renderPage('products');
                    showNotification('Ürün başarıyla eklendi!', 'success');
                };
                reader.readAsDataURL(imageFile);
            } else {
                const newProduct = {
                    id: products.length + 1,
                    name: formData.get('name'),
                    categoryId: parseInt(formData.get('categoryId')),
                    supplierId: currentUser.supplierId || currentUser.id,
                    stock: parseInt(formData.get('stock')),
                    shelfPrice: parseFloat(formData.get('shelfPrice')),
                    sellingPrice: parseFloat(formData.get('sellingPrice')),
                    image: null
                };
                
                products.push(newProduct);
                closeModal();
                renderPage('products');
                showNotification('Ürün başarıyla eklendi!', 'success');
            }
        }
        
        function updateProduct(event, productId) {
            event.preventDefault();
            const formData = new FormData(event.target);
            const imageFile = formData.get('image');
            
            const productIndex = products.findIndex(p => p.id === productId);
            if (productIndex === -1) {
                showNotification('Ürün bulunamadı!', 'error');
                return;
            }
            
            const updateProductData = () => {
                products[productIndex] = {
                    ...products[productIndex],
                    name: formData.get('name'),
                    categoryId: parseInt(formData.get('categoryId')),
                    stock: parseInt(formData.get('stock')),
                    shelfPrice: parseFloat(formData.get('shelfPrice')),
                    sellingPrice: parseFloat(formData.get('sellingPrice'))
                };
                
                closeModal();
                renderPage('products');
                showNotification('Ürün başarıyla güncellendi!', 'success');
            };
            
            // Convert image to base64 if new image selected
            if (imageFile && imageFile.size > 0) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    products[productIndex].image = e.target.result;
                    updateProductData();
                };
                reader.readAsDataURL(imageFile);
            } else {
                updateProductData();
            }
        }
        
        function deleteProduct(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) {
                showNotification('Ürün bulunamadı!', 'error');
                return;
            }
            
            if (confirm(`"${product.name}" ürününü silmek istediğinizden emin misiniz?`)) {
                const productIndex = products.findIndex(p => p.id === productId);
                products.splice(productIndex, 1);
                renderPage('products');
                showNotification('Ürün başarıyla silindi!', 'success');
            }
        }
        
        // Cart Functions
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (!product || product.stock <= 0) {
                showNotification('Ürün stokta yok!', 'error');
                return;
            }
            
            const existingItem = cart.find(item => item.productId === productId);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    productId: productId,
                    quantity: 1,
                    price: product.sellingPrice
                });
            }
            
            showNotification('Ürün sepete eklendi!', 'success');
            
            // Update cart count in browse page
            if (currentPage === 'browse') {
                renderPage('browse');
            }
        }
        
        function removeFromCart(productId) {
            cart = cart.filter(item => item.productId !== productId);
            showNotification('Ürün sepetten kaldırıldı!', 'info');
            renderPage('cart');
        }
        
        function updateCartQuantity(productId, newQuantity) {
            if (newQuantity <= 0) {
                removeFromCart(productId);
                return;
            }
            
            const item = cart.find(item => item.productId === productId);
            if (item) {
                item.quantity = newQuantity;
                renderPage('cart');
            }
        }
        
        function clearCart() {
            if (confirm('Sepeti temizlemek istediğinizden emin misiniz?')) {
                cart = [];
                showNotification('Sepet temizlendi!', 'info');
                renderPage('cart');
            }
        }
        
        function proceedToCheckout() {
            if (cart.length === 0) {
                showNotification('Sepetiniz boş!', 'error');
                return;
            }
            
            // Create new order
            const newOrder = {
                id: orders.length + 1,
                customerId: currentUser.id,
                supplierId: 1, // For demo purposes
                status: 'pending',
                total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
                items: cart.map(item => ({
                    productId: item.productId,
                    quantity: item.quantity,
                    price: item.price * item.quantity
                })),
                createdAt: new Date().toISOString().split('T')[0]
            };
            
            orders.push(newOrder);
            cart = [];
            
            showNotification('Siparişiniz başarıyla oluşturuldu!', 'success');
            renderPage('orders');
        }
        
        // Utility Functions
        function formatDate(dateString) {
            return new Date(dateString).toLocaleDateString('tr-TR');
        }
        
        function formatCurrency(amount) {
            return new Intl.NumberFormat('tr-TR', {
                style: 'currency',
                currency: 'TRY'
            }).format(amount);
        }
        
        function getStatusBadgeClass(status) {
            const classes = {
                pending: 'bg-yellow-100 text-yellow-800',
                processing: 'bg-blue-100 text-blue-800',
                completed: 'bg-green-100 text-green-800',
                cancelled: 'bg-red-100 text-red-800'
            };
            return classes[status] || 'bg-gray-100 text-gray-800';
        }
        
        function getStatusText(status) {
            const texts = {
                pending: 'Beklemede',
                processing: 'İşleniyor',
                completed: 'Tamamlandı',
                cancelled: 'İptal Edildi'
            };
            return texts[status] || 'Bilinmiyor';
        }
        
        function getStatsForRole() {
            if (currentUser.role === 'admin') {
                return [
                    { label: 'Toplam Tedarikçi', value: suppliers.length, change: '+2 bu ay', icon: 'truck', color: 'blue' },
                    { label: 'Toplam Müşteri', value: customers.length, change: '+5 bu ay', icon: 'users', color: 'green' },
                    { label: 'Aktif Siparişler', value: orders.filter(o => o.status !== 'completed').length, change: '+12%', icon: 'shopping-cart', color: 'yellow' },
                    { label: 'Toplam Gelir', value: formatCurrency(orders.reduce((sum, o) => sum + o.total, 0)), change: '+8%', icon: 'dollar-sign', color: 'purple' }
                ];
            } else if (currentUser.role === 'supplier') {
                return [
                    { label: 'Toplam Ürün', value: products.filter(p => p.supplierId === currentUser.supplierId).length, change: '+3 bu ay', icon: 'package', color: 'blue' },
                    { label: 'Aktif Siparişler', value: orders.filter(o => o.supplierId === currentUser.supplierId && o.status !== 'completed').length, change: '+5%', icon: 'shopping-cart', color: 'yellow' },
                    { label: 'Toplam Satış', value: formatCurrency(orders.filter(o => o.supplierId === currentUser.supplierId).reduce((sum, o) => sum + o.total, 0)), change: '+15%', icon: 'dollar-sign', color: 'green' },
                    { label: 'Düşük Stok', value: products.filter(p => p.supplierId === currentUser.supplierId && p.stock < 10).length, change: 'Dikkat', icon: 'alert-triangle', color: 'red' }
                ];
            } else {
                return [
                    { label: 'Toplam Sipariş', value: orders.filter(o => o.customerId === currentUser.customerId).length, change: '+2 bu ay', icon: 'shopping-cart', color: 'blue' },
                    { label: 'Bekleyen Sipariş', value: orders.filter(o => o.customerId === currentUser.customerId && o.status === 'pending').length, change: 'Güncel', icon: 'clock', color: 'yellow' },
                    { label: 'Toplam Harcama', value: formatCurrency(orders.filter(o => o.customerId === currentUser.customerId).reduce((sum, o) => sum + o.total, 0)), change: '+10%', icon: 'dollar-sign', color: 'green' },
                    { label: 'Sepet', value: cart.length, change: 'Ürün', icon: 'shopping-bag', color: 'purple' }
                ];
            }
        }
        
        function getRecentActivities() {
            if (currentUser.role === 'admin') {
                return [
                    { text: 'Yeni müşteri kaydı: Bektaş Ali Ekber', time: '2 saat önce', icon: 'user-plus', color: 'green' },
                    { text: 'Sipariş #000003 tamamlandı', time: '4 saat önce', icon: 'check-circle', color: 'green' },
                    { text: 'Yeni ürün eklendi: Efes Pilsen 500ml', time: '6 saat önce', icon: 'package', color: 'blue' },
                    { text: 'Tedarikçi bilgileri güncellendi', time: '1 gün önce', icon: 'edit', color: 'yellow' }
                ];
            } else if (currentUser.role === 'supplier') {
                return [
                    { text: 'Yeni sipariş alındı #000003', time: '1 saat önce', icon: 'shopping-cart', color: 'green' },
                    { text: 'Ürün stoğu güncellendi', time: '3 saat önce', icon: 'package', color: 'blue' },
                    { text: 'Sipariş #000002 teslim edildi', time: '5 saat önce', icon: 'truck', color: 'green' },
                    { text: 'Fiyat listesi güncellendi', time: '1 gün önce', icon: 'edit', color: 'yellow' }
                ];
            } else {
                return [
                    { text: 'Siparişiniz onaylandı #000003', time: '30 dakika önce', icon: 'check-circle', color: 'green' },
                    { text: 'Sepete ürün eklendi', time: '1 saat önce', icon: 'shopping-bag', color: 'blue' },
                    { text: 'Profil bilgileri güncellendi', time: '2 gün önce', icon: 'user', color: 'yellow' },
                    { text: 'Hesap oluşturuldu', time: '1 hafta önce', icon: 'user-plus', color: 'green' }
                ];
            }
        }
        
        function getQuickActions() {
            if (currentUser.role === 'admin') {
                return [
                    { label: 'Yeni Tedarikçi', icon: 'truck', onclick: 'openAddSupplierModal()' },
                    { label: 'Yeni Müşteri', icon: 'users', onclick: 'openAddCustomerModal()' },
                    { label: 'Yeni Ürün', icon: 'package', onclick: 'openAddProductModal()' },
                    { label: 'Raporlar', icon: 'bar-chart', onclick: 'showNotification("Raporlar yakında gelecek!", "info")' }
                ];
            } else if (currentUser.role === 'supplier') {
                return [
                    { label: 'Yeni Ürün', icon: 'package', onclick: 'openAddProductModal()' },
                    { label: 'Stok Güncelle', icon: 'edit', onclick: 'renderPage("products")' },
                    { label: 'Siparişler', icon: 'shopping-cart', onclick: 'renderPage("orders")' },
                    { label: 'İstatistikler', icon: 'bar-chart', onclick: 'showNotification("İstatistikler yakında gelecek!", "info")' }
                ];
            } else {
                return [
                    { label: 'Ürünlere Göz At', icon: 'search', onclick: 'renderPage("browse")' },
                    { label: 'Sepetim', icon: 'shopping-bag', onclick: 'renderPage("cart")' },
                    { label: 'Siparişlerim', icon: 'list', onclick: 'renderPage("
<script>(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'97e0000f242bcbf4',t:'MTc1NzY4NjM1MS4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();