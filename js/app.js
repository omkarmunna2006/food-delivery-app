// window.currentUser is managed by auth.js

// Simple Router Implementation
const routes = {
    '/': 'welcome', // Landing screen
    '/home': 'home',
    '/search': 'search',
    '/cart': 'cart',
    '/profile': 'profile',
    '/login-customer': 'loginCustomer',
    '/login-delivery': 'loginDelivery',
    '/login-admin': 'loginAdmin',
    '/admin': 'admin',
    '/delivery': 'delivery',
    '/track-order': 'trackOrder',
    '/my-orders': 'myOrders'
};


function router() {
    let hash = window.location.hash;
    // Handle empty hash or root hash explicitly
    if (!hash || hash === '#' || hash === '#/') {
        hash = '#/welcome';
    }
    
    let fullRoute = hash.replace('#', '');
    let [route, queryString] = fullRoute.split('?');
    const bottomNav = document.getElementById('bottom-nav');
    const role = window.auth.getRole();
    
    // Role-based Access Control
    if (route === '/' || route === '/welcome') {
        renderWelcome(document.getElementById('main-content'));
        if(bottomNav) bottomNav.style.display = 'none';
        return;
    }

    // Direct Login routes
    if (route === '/login-customer' || route === '/login-delivery' || route === '/login-admin') {
        if (role !== 'guest' && role !== 'customer') {
             // If already logged in as admin/delivery, don't show login
             window.location.hash = role === 'admin' ? '#/admin' : '#/delivery';
             return;
        }
        if(bottomNav) bottomNav.style.display = 'none';
    } else {
        // Restricted Zones
        if (route === '/admin' && role !== 'admin') {
            window.location.hash = '#/login-admin';
            return;
        }
        if (route === '/delivery' && role !== 'delivery') {
            window.location.hash = '#/login-delivery';
            return;
        }
        // Customer profile/checkout restricted
        if ((route === '/profile' || route === '/checkout') && role === 'guest') {
            window.location.hash = '#/login-customer';
            return;
        }

        if (bottomNav) {
            bottomNav.style.display = (role === 'admin' || role === 'delivery') ? 'none' : 'flex';
        }
    }

    // Check for dynamic routes
    const mainContent = document.getElementById('main-content');
    if (route.startsWith('/restaurant/')) {
        let restaurantId = route.split('/')[2];
        renderRestaurant(mainContent, parseInt(restaurantId));
        return;
    }

    let viewId = routes[route] || 'home';
    
    // Update active nav
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    document.getElementById(`nav-${viewId}`)?.classList.add('active');

    // Render View
    if (viewId === 'welcome') {
        renderWelcome(mainContent);
    } else if (viewId === 'home') {
        renderHome(mainContent);
    } else if (viewId === 'search') {
        renderSearch(mainContent);
    } else if (viewId === 'cart') {
        renderCart(mainContent);
    } else if (viewId === 'profile') {
        renderProfile(mainContent);
    } else if (viewId === 'loginCustomer') {
        renderLoginCustomer(mainContent);
    } else if (viewId === 'loginDelivery') {
        renderLoginDelivery(mainContent);
    } else if (viewId === 'loginAdmin') {
        renderLoginAdmin(mainContent);
    } else if (viewId === 'admin') {
        renderAdmin(mainContent);
    } else if (viewId === 'delivery') {
        renderDelivery(mainContent);
    } else if (viewId === 'trackOrder') {
        renderTrackOrder(mainContent);
    } else if (viewId === 'myOrders') {
        renderMyOrders(mainContent);
    }
}

window.logout = function() {
    window.auth.logout();
    window.location.hash = '#/';
};

function renderWelcome(container) {
    container.innerHTML = `
        <div class="view welcome-view" style="height:100vh; display:flex; flex-direction:column; background:#ffffff; position:relative; overflow:hidden; font-family:'Outfit', sans-serif;">
            <!-- Decorative background elements -->
            <div style="position:absolute; top:-100px; right:-100px; width:300px; height:300px; background:radial-gradient(circle, rgba(255,69,0,0.1) 0%, rgba(255,255,255,0) 70%); border-radius:50%;"></div>
            <div style="position:absolute; bottom:-50px; left:-50px; width:200px; height:200px; background:radial-gradient(circle, rgba(255,140,0,0.05) 0%, rgba(255,255,255,0) 70%); border-radius:50%;"></div>

            <!-- 3-Dot Menu (Top Right) -->
            <div id="role-menu-btn" onclick="window.toggleRoleMenu(event)" style="position:absolute; top:24px; right:24px; cursor:pointer; padding:12px; z-index:100; border-radius:50%; transition:all 0.3s; background:rgba(255,255,255,0.8); backdrop-filter:blur(8px); box-shadow:0 4px 15px rgba(0,0,0,0.08);">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="5" r="1.5" fill="#1a1a1a"/><circle cx="12" cy="12" r="1.5" fill="#1a1a1a"/><circle cx="12" cy="19" r="1.5" fill="#1a1a1a"/></svg>
            </div>
            
            <!-- Floating Menu -->
            <div id="role-menu" style="display:none; position:absolute; top:80px; right:24px; background:rgba(255,255,255,0.98); backdrop-filter:blur(15px); border-radius:20px; box-shadow:0 20px 50px rgba(0,0,0,0.15); width:240px; z-index:200; border:1px solid rgba(0,0,0,0.05); overflow:hidden; animation: menuFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);">
                <div onclick="window.location.hash='#/login-customer'" style="padding:18px 24px; cursor:pointer; font-weight:700; color:#1a1a1a; border-bottom:1px solid #f1f5f9; font-size:1rem; display:flex; align-items:center; gap:14px; transition:0.2s;">
                   <div style="width:32px;height:32px;border-radius:10px;background:rgba(255,69,0,0.1);display:flex;align-items:center;justify-content:center;color:var(--primary);"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>
                   Login as Customer
                </div>
                <div onclick="window.location.hash='#/login-delivery'" style="padding:18px 24px; cursor:pointer; font-weight:700; color:#1a1a1a; border-bottom:1px solid #f1f5f9; font-size:1rem; display:flex; align-items:center; gap:14px; transition:0.2s;">
                   <div style="width:32px;height:32px;border-radius:10px;background:rgba(16,185,129,0.1);display:flex;align-items:center;justify-content:center;color:#10b981;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polyline points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></div>
                   Login as Delivery Partner
                </div>
                <div onclick="window.location.hash='#/login-admin'" style="padding:18px 24px; cursor:pointer; font-weight:700; color:#1a1a1a; font-size:1rem; display:flex; align-items:center; gap:14px; transition:0.2s;">
                   <div style="width:32px;height:32px;border-radius:10px;background:rgba(239,68,68,0.1);display:flex;align-items:center;justify-content:center;color:#ef4444;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>
                   Login as Admin
                </div>
            </div>

            <div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:0 40px; text-align:center;">
                <div style="width:120px; height:120px; background:var(--primary-gradient); border-radius:32px; display:flex; align-items:center; justify-content:center; margin-bottom:40px; box-shadow:0 20px 40px rgba(255, 69, 0, 0.3); transform: rotate(-6deg); animation: logoFloat 3s ease-in-out infinite alternate;">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                </div>
                <h1 style="font-size:3.8rem; font-weight:900; color:#1a1a1a; margin-bottom:16px; letter-spacing:-2.5px; line-height:0.9;">LocalBite</h1>
                <p style="font-size:1.25rem; color:#6b7280; line-height:1.6; max-width:300px; margin-bottom:56px; font-weight:500;">Your favorite local meals, delivered fast to your home.</p>
                <button onclick="window.location.hash='#/home'" style="width:100%; border:none; padding:20px; border-radius:24px; background:var(--primary-gradient); color:white; font-size:1.35rem; font-weight:900; cursor:pointer; box-shadow:0 12px 32px rgba(255, 69, 0, 0.35); transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);-webkit-tap-highlight-color: transparent;">Get Started</button>
            </div>
            
            <!-- Bottom decorative bar -->
            <div style="height:12px; background:var(--primary-gradient); opacity:0.8;"></div>
        </div>
        <style>
          @keyframes menuFadeIn { from { opacity: 0; transform: translateY(-10px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
          @keyframes logoFloat { from { transform: rotate(-6deg) translateY(0); } to { transform: rotate(-4deg) translateY(-10px); } }
        </style>
    `;
}

window.toggleRoleMenu = function(e) {
    e.stopPropagation();
    const menu = document.getElementById('role-menu');
    menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
};

document.addEventListener('click', (e) => {
    const menu = document.getElementById('role-menu');
    const btn = document.getElementById('role-menu-btn');
    if(menu && !menu.contains(e.target) && !btn.contains(e.target)) {
        menu.style.display = 'none';
    }
});

function renderLoginCustomer(container) {
    container.innerHTML = `
        <div class="view login-view" style="display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:100vh; background:#f8fafc; padding:20px;">
            <div style="background:white; padding:32px; border-radius:24px; box-shadow:var(--shadow-lg); width:100%; max-width:400px;">
                <button onclick="window.location.hash='#/'" style="background:none; border:none; color:var(--text-muted); cursor:pointer; margin-bottom:20px; display:flex; align-items:center; gap:8px;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> Back
                </button>
                <h2 style="font-size:1.8rem; font-weight:800; color:var(--text-main); margin-bottom:8px;">Customer Login</h2>
                <p style="color:var(--text-muted); margin-bottom:28px;">Please provide all details to continue</p>
                
                <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:28px;">
                    <div>
                        <label style="font-size:0.85rem; font-weight:700; color:var(--text-muted); margin-bottom:8px; display:block;">Full Name</label>
                        <input type="text" id="cust-name" placeholder="Enter your full name" style="width:100%; padding:14px; border-radius:12px; border:2px solid #e2e8f0; font-family:inherit; font-size:1rem; outline:none;" onfocus="this.style.borderColor='var(--primary)'" onblur="this.style.borderColor='#e2e8f0'">
                    </div>
                    <div>
                        <label style="font-size:0.85rem; font-weight:700; color:var(--text-muted); margin-bottom:8px; display:block;">Mobile Number</label>
                        <input type="tel" id="cust-phone" placeholder="98765 43210" maxlength="10" style="width:100%; padding:14px; border-radius:12px; border:2px solid #e2e8f0; font-family:inherit; font-size:1rem; outline:none;" onfocus="this.style.borderColor='var(--primary)'" onblur="this.style.borderColor='#e2e8f0'">
                    </div>
                    <div>
                        <label style="font-size:0.85rem; font-weight:700; color:var(--text-muted); margin-bottom:8px; display:block;">Email Address</label>
                        <input type="email" id="cust-email" placeholder="name@example.com" style="width:100%; padding:14px; border-radius:12px; border:2px solid #e2e8f0; font-family:inherit; font-size:1rem; outline:none;" onfocus="this.style.borderColor='var(--primary)'" onblur="this.style.borderColor='#e2e8f0'">
                    </div>
                </div>

                <button onclick="window.handleCustomerLogin()" style="width:100%; background:var(--primary-gradient); color:white; border:none; padding:16px; border-radius:12px; font-weight:800; font-size:1.1rem; cursor:pointer;">Login & Start Ordering</button>

                <div style="text-align:center; margin-top:20px;">
                    <p style="color:var(--text-muted); font-size:0.9rem;">Or sign in with</p>
                    <button onclick="alert('Google Login coming soon!')" style="margin-top:12px; width:100%; padding:12px; background:white; border:1px solid #e2e8f0; border-radius:12px; display:flex; align-items:center; justify-content:center; gap:10px; font-weight:700; cursor:pointer;">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" width="18" height="18"> Continue with Google
                    </button>
                </div>
            </div>
        </div>
    `;
}

window.handleCustomerLogin = function() {
    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const email = document.getElementById('cust-email').value.trim();

    if (!name || !phone || !email) {
        alert("Please enter your Name, Mobile Number, and Email to login.");
        return;
    }
    if (phone.length < 10) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    const res = window.auth.loginAsCustomer({ name, phone, email });
    if (res.success) {
        window.location.hash = '#/home';
    } else {
        alert(res.message);
    }
};

function renderLoginDelivery(container) {
    container.innerHTML = `
        <div class="view login-view" style="display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:100vh; background:#f0fdf4; padding:24px; font-family:'Outfit', sans-serif;">
            <div style="background:white; padding:40px; border-radius:32px; box-shadow:0 20px 60px rgba(16,185,129,0.12); width:100%; max-width:440px; border:1px solid #d1fae5; position:relative;">
                <button onclick="window.location.hash='#/'" style="background:none; border:none; color:#6b7280; cursor:pointer; margin-bottom:24px; display:flex; align-items:center; gap:8px; font-weight:700; transition:0.2s;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> Back
                </button>
                <div style="width:64px;height:64px;background:#10b981;border-radius:18px;display:flex;align-items:center;justify-content:center;margin-bottom:24px;box-shadow:0 10px 20px rgba(16,185,129,0.25);">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path></svg>
                </div>
                <h2 style="font-size:2rem; font-weight:900; color:#064e3b; margin-bottom:8px; letter-spacing:-1px;">Delivery Partner</h2>
                <p style="color:#6b7280; margin-bottom:32px; font-size:1rem; font-weight:500;">Enter your ID and Password from Admin</p>
                
                <div style="margin-bottom:20px;">
                    <label style="font-size:0.85rem; font-weight:800; color:#374151; margin-bottom:10px; display:block; text-transform:uppercase; letter-spacing:0.05em;">Partner ID</label>
                    <div style="position:relative;">
                        <input type="text" id="delivery-id" placeholder="e.g. DP001" style="width:100%; padding:16px; border-radius:16px; border:2px solid #e5e7eb; font-family:inherit; font-size:1.1rem; outline:none; transition:0.3s; background:#f9fafb;" onfocus="this.style.borderColor='#10b981'; this.style.background='white';">
                    </div>
                </div>

                <div style="margin-bottom:32px;">
                    <label style="font-size:0.85rem; font-weight:800; color:#374151; margin-bottom:10px; display:block; text-transform:uppercase; letter-spacing:0.05em;">Password</label>
                    <div style="position:relative;">
                        <input type="password" id="delivery-password" placeholder="••••••••" style="width:100%; padding:16px; border-radius:16px; border:2px solid #e5e7eb; font-family:inherit; font-size:1.1rem; outline:none; transition:0.3s; background:#f9fafb;" onfocus="this.style.borderColor='#10b981'; this.style.background='white';">
                    </div>
                </div>

                <button onclick="window.handleDeliveryLogin()" style="width:100%; background:#10b981; color:white; border:none; padding:18px; border-radius:18px; font-weight:800; font-size:1.15rem; cursor:pointer; box-shadow:0 8px 20px rgba(16,185,129,0.3); transition:0.3s;">Login Securely</button>
            </div>
        </div>
    `;
}

window.handleDeliveryLogin = function() {
    const id = document.getElementById('delivery-id').value.trim();
    const pass = document.getElementById('delivery-password').value.trim();
    if(!id || !pass) {
        alert("Please enter both Partner ID and Password.");
        return;
    }
    const res = window.auth.loginAsDelivery(id, pass);
    if(res.success) {
        window.location.hash = '#/delivery';
    } else {
        alert(res.message);
    }
};

function renderLoginAdmin(container) {
    container.innerHTML = `
        <div class="view login-view" style="display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:100vh; background:#fef2f2; padding:24px; font-family:'Outfit', sans-serif;">
            <div style="background:white; padding:40px; border-radius:32px; box-shadow:0 20px 60px rgba(239,68,68,0.12); width:100%; max-width:440px; border:1px solid #fee2e2; position:relative;">
                <button onclick="window.location.hash='#/'" style="background:none; border:none; color:#6b7280; cursor:pointer; margin-bottom:24px; display:flex; align-items:center; gap:8px; font-weight:700; transition:0.2s;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> Back
                </button>
                <div style="width:64px;height:64px;background:#ef4444;border-radius:18px;display:flex;align-items:center;justify-content:center;margin-bottom:24px;box-shadow:0 10px 20px rgba(239,68,68,0.25);">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                </div>
                <h2 style="font-size:2rem; font-weight:900; color:#991b1b; margin-bottom:8px; letter-spacing:-1px;">Admin Portal</h2>
                <p style="color:#6b7280; margin-bottom:32px; font-size:1rem; font-weight:500;">Secure access for authorized managers</p>
                
                <div style="margin-bottom:20px;">
                    <label style="font-size:0.85rem; font-weight:800; color:#374151; margin-bottom:10px; display:block; text-transform:uppercase; letter-spacing:0.05em;">Admin ID</label>
                    <input type="text" id="admin-id" placeholder="e.g. admin" style="width:100%; padding:16px; border-radius:16px; border:2px solid #e5e7eb; font-family:inherit; font-size:1.1rem; outline:none; transition:0.3s; background:#f9fafb;" onfocus="this.style.borderColor='#ef4444'; this.style.background='white';">
                </div>

                <div style="margin-bottom:32px;">
                    <label style="font-size:0.85rem; font-weight:800; color:#374151; margin-bottom:10px; display:block; text-transform:uppercase; letter-spacing:0.05em;">Password</label>
                    <input type="password" id="admin-password" placeholder="••••••••" style="width:100%; padding:16px; border-radius:16px; border:2px solid #e5e7eb; font-family:inherit; font-size:1.1rem; outline:none; transition:0.3s; background:#f9fafb;" onfocus="this.style.borderColor='#ef4444'; this.style.background='white';">
                </div>

                <button onclick="window.handleAdminLogin()" style="width:100%; background:#ef4444; color:white; border:none; padding:18px; border-radius:18px; font-weight:800; font-size:1.15rem; cursor:pointer; box-shadow:0 8px 20px rgba(239,68,68,0.3); transition:0.3s;">Authorize Access</button>
            </div>
        </div>
    `;
}

window.handleAdminLogin = function() {
    const id = document.getElementById('admin-id').value.trim();
    const pass = document.getElementById('admin-password').value.trim();
    if(!id || !pass) {
        alert("Please enter both Admin ID and Password.");
        return;
    }
    const res = window.auth.loginAsAdmin(id, pass);
    if(res.success) {
        window.location.hash = '#/admin';
    } else {
        alert(res.message);
    }
};

function renderAdmin(container) {
    const deliveryBoys = window.auth.getDeliveryPartners();
    const orders = window.auth.getOrders();
    const totalRevenue = orders.reduce((sum, o) => sum + parseFloat(o.total), 0).toFixed(0);
    const todayOrders = orders.filter(o => new Date(o.timestamp).toDateString() === new Date().toDateString()).length;

    container.innerHTML = `
        <div class="view admin-view" style="padding-bottom:20px; background:#f8fafc; min-height:100vh;">
            <header class="app-header" style="justify-content:space-between; padding:20px; background:white; position:sticky; top:0; z-index:10; border-bottom:1px solid #e2e8f0;">
                <div style="display:flex; align-items:center; gap:12px;">
                    <div style="width:40px;height:40px;background:var(--primary);border-radius:10px;display:flex;align-items:center;justify-content:center;">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                    </div>
                    <div>
                        <h2 style="color:var(--text-main); font-weight:900; margin-bottom:2px; font-size:1.2rem;">Admin Portal</h2>
                        <p style="color:var(--text-muted); font-size:0.8rem;">Welcome back, ${window.auth.currentUser.name}</p>
                    </div>
                </div>
                <button onclick="window.logout()" style="background:none; border:none; color:#ef4444; font-weight:700; font-size:0.9rem; cursor:pointer; padding:8px;">Log out</button>
            </header>
            
            <div style="padding:20px;">
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:24px;">
                    <div style="background:var(--primary-gradient); color:white; padding:20px; border-radius:16px; box-shadow:var(--shadow-sm);">
                        <div style="font-size:0.85rem; font-weight:600; opacity:0.9;">Today's Orders</div>
                        <div style="font-size:2rem; font-weight:900; margin-top:8px;">${todayOrders}</div>
                    </div>
                    <div style="background:#10b981; color:white; padding:20px; border-radius:16px; box-shadow:0 4px 10px rgba(16, 185, 129, 0.2);">
                        <div style="font-size:0.85rem; font-weight:600; opacity:0.9;">Total Revenue</div>
                        <div style="font-size:1.5rem; font-weight:900; margin-top:8px;">₹${totalRevenue}</div>
                    </div>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                    <h3 style="font-size:1.2rem; font-weight:800; color:var(--text-main); margin:0;">Delivery Partners</h3>
                    <button onclick="window.showAddPartnerModal()" style="background:var(--primary); color:white; border:none; padding:8px 16px; border-radius:8px; font-weight:700; cursor:pointer; font-size:0.85rem;">+ Add Partner</button>
                </div>
                
                <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:32px;">
                    ${deliveryBoys.map(boy => `
                        <div style="background:white; border:1px solid #e2e8f0; border-radius:12px; padding:12px; display:flex; justify-content:space-between; align-items:center; box-shadow:var(--shadow-sm);">
                            <div style="flex:1;">
                                <div style="font-weight:700; font-size:1rem; color:var(--text-main);">${boy.name} <span style="color:var(--text-muted); font-size:0.8rem; font-weight:normal;">(${boy.id})</span></div>
                                <div style="color:var(--text-muted); font-size:0.8rem; margin-top:2px;">${boy.phone} • ${boy.location}</div>
                                <div style="color:var(--primary); font-size:0.75rem; font-weight:700; margin-top:4px;">Pwd: ${boy.password}</div>
                                <div style="color:#6b7280; font-size:0.7rem; margin-top:2px;">Earnings: ₹${boy.earnings || 0} • Orders: ${boy.completedOrders || 0}</div>
                            </div>
                            <div style="display:flex; flex-direction:column; align-items:flex-end; gap:6px;">
                                <span style="background:${boy.status === 'Available' ? '#bbf7d0' : '#fef08a'}; color:${boy.status === 'Available' ? '#166534' : '#854d0e'}; padding:4px 10px; border-radius:12px; font-weight:700; font-size:0.75rem;">${boy.status}</span>
                                <div style="display:flex; gap:8px;">
                                    <button onclick="window.editPartner('${boy.id}')" style="background:none; border:none; color:var(--primary); font-size:0.75rem; font-weight:700; cursor:pointer;">Edit</button>
                                    <button onclick="window.resetPass('${boy.id}')" style="background:none; border:none; color:#6366f1; font-size:0.75rem; font-weight:700; cursor:pointer;">Reset</button>
                                    <button onclick="window.deletePartner('${boy.id}')" style="background:none; border:none; color:#ef4444; font-size:0.75rem; font-weight:700; cursor:pointer;">Delete</button>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                    ${deliveryBoys.length === 0 ? '<p style="text-align:center; color:var(--text-muted); padding:20px;">No delivery partners found.</p>' : ''}
                </div>

                <h3 style="font-size:1.2rem; font-weight:800; margin-bottom:16px; color:var(--text-main);">Live Orders</h3>
                <div style="display:flex; flex-direction:column; gap:16px;">
                    ${orders.map(order => `
                        <div style="background:white; border:1px solid #e2e8f0; border-radius:16px; padding:16px; box-shadow:var(--shadow-sm);">
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
                                <div>
                                    <div style="font-weight:800; font-size:1.1rem; color:var(--text-main);">${order.id}</div>
                                    <div style="color:var(--text-muted); font-size:0.85rem; margin-top:2px;">${order.customer.name} • ₹${order.total}</div>
                                </div>
                                <span style="background:${order.status==='Pending'?'#fee2e2':order.status==='Delivered'?'#dcfce7':'#fef08a'}; color:${order.status==='Pending'?'#991b1b':order.status==='Delivered'?'#166534':'#854d0e'}; padding:4px 10px; border-radius:12px; font-weight:700; font-size:0.75rem;">${order.status.toUpperCase()}</span>
                            </div>
                            
                            ${order.status === 'Pending' ? `
                                <div style="display:flex; gap:12px; margin-top:12px; padding-top:12px; border-top:1px dashed #e2e8f0;">
                                    <select id="rider-select-${order.id}" style="flex:1; padding:10px; border-radius:10px; border:1px solid #e2e8f0; font-family:inherit; font-size:0.85rem; outline:none;">
                                        <option value="">Select Available Rider...</option>
                                        ${deliveryBoys.filter(b => b.status === 'Available').map(b => `<option value="${b.id}">${b.name} (${b.id})</option>`).join('')}
                                    </select>
                                    <button style="background:var(--primary); color:white; border:none; font-weight:700; padding:10px 20px; border-radius:12px; cursor:pointer;" onclick="window.assignOrder('${order.id}')">Assign</button>
                                </div>
                            ` : `
                                <div style="font-size:0.8rem; color:var(--text-muted); font-weight:600; margin-top:8px;">
                                    Partner: ${deliveryBoys.find(b => b.id === order.partnerId)?.name || 'Unknown'} (${order.partnerId})
                                </div>
                            `}

                            ${order.feedback ? `
                                <div style="margin-top:12px; padding:10px; background:#f0fdf4; border-radius:10px; border:1px solid #dcfce7;">
                                    <div style="color:#166534; font-size:0.75rem; font-weight:800; margin-bottom:4px;">CUSTOMER FEEDBACK</div>
                                    <div style="color:#fbbf24; font-size:0.9rem; margin-bottom:2px;">${'★'.repeat(order.feedback.rating)}${'☆'.repeat(5-order.feedback.rating)}</div>
                                    <div style="font-size:0.8rem; color:#374151;">"${order.feedback.comment}"</div>
                                </div>
                            ` : ''}
                        </div>
                    `).join('')}
                    ${orders.length === 0 ? '<p style="text-align:center; color:var(--text-muted); padding:40px;">No live orders yet.</p>' : ''}
                </div>
            </div>
        </div>
    `;
}

window.assignOrder = function(orderId) {
    const riderId = document.getElementById(`rider-select-${orderId}`).value;
    if(!riderId) {
        alert("Please select a rider first.");
        return;
    }
    const success = window.auth.updateOrderStatus(orderId, 'Accepted', riderId, 'Assigning Partner');
    if(success) {
        alert(`Order ${orderId} assigned!`);
        router();
    }
};

window.editPartner = function(id) {
    const partners = window.auth.getDeliveryPartners();
    const partner = partners.find(p => p.id === id);
    if(!partner) return;

    const newName = prompt("Update Name:", partner.name);
    if(newName === null) return;
    const newPhone = prompt("Update Phone:", partner.phone);
    if(newPhone === null) return;

    window.auth.updatePartner(id, { name: newName, phone: newPhone });
    router();
};

window.resetPass = function(id) {
    if(confirm("Reset password for this partner?")) {
        const newPass = window.auth.resetPartnerPassword(id);
        alert(`New Password for ${id}: ${newPass}`);
        router();
    }
};

window.showAddPartnerModal = function() {
    const name = prompt("Delivery Partner Name:");
    if(!name) return;
    const phone = prompt("Phone Number:");
    if(!phone) return;
    const id = "DP" + Math.floor(100 + Math.random() * 900);
    const pass = Math.random().toString(36).slice(-6); 
    
    window.auth.saveDeliveryPartner({
        id: id,
        name: name,
        phone: phone,
        password: pass,
        status: 'Available',
        location: 'Krishnankoil'
    });
    router();
    alert(`Partner Added! \nID: ${id} \nPassword: ${pass}`);
};

window.deletePartner = function(id) {
    if(confirm("Delete this delivery partner?")) {
        window.auth.deleteDeliveryPartner(id);
        router();
    }
};

// ===== DELIVERY PARTNER PORTAL =====
function renderDelivery(container) {
    const user = window.auth.currentUser;
    const allOrders = window.auth.getOrders();
    
    // Requests available for everyone (Pending)
    const availableOrders = allOrders.filter(o => o.status === 'Pending');
    
    // Assigned to this partner
    const myActiveOrder = allOrders.find(o => o.partnerId === user.id && o.status !== 'Delivered');

    container.innerHTML = `
        <div style="background:#f0fdf4; min-height:100vh; font-family:inherit;">
            <header style="background:white; padding:20px 20px 14px; border-bottom:1px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center; position:sticky; top:0; z-index:10;">
                <div style="display:flex; align-items:center; gap:12px;">
                    <div style="width:40px;height:40px;background:#10b981;border-radius:10px;display:flex;align-items:center;justify-content:center;">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    </div>
                    <div>
                        <div style="font-weight:800; font-size:1.1rem; color:#166534;">Delivery Portal</div>
                        <div style="font-size:0.78rem; color:#6b7280;">Welcome, ${user.name}</div>
                    </div>
                </div>
                <button onclick="window.logout()" style="background:none; border:none; color:#ef4444; font-weight:700; font-size:0.9rem; cursor:pointer;">Log out</button>
            </header>

            <div style="padding:16px 20px; background:white; border-bottom:1px solid #e2e8f0; display:grid; grid-template-columns:1fr 1fr; gap:12px;">
                <div style="background:#f0fdf4; padding:12px; border-radius:12px; border:1px solid #dcfce7;">
                    <div style="font-size:0.7rem; font-weight:700; color:#166534; text-transform:uppercase; letter-spacing:0.025em;">Total Earnings</div>
                    <div style="font-size:1.25rem; font-weight:800; color:#111827; margin-top:2px;">₹${user.earnings || 0}</div>
                </div>
                <div style="background:#eff6ff; padding:12px; border-radius:12px; border:1px solid #dbeafe;">
                    <div style="font-size:0.7rem; font-weight:700; color:#1e40af; text-transform:uppercase; letter-spacing:0.025em;">Orders Completed</div>
                    <div style="font-size:1.25rem; font-weight:800; color:#111827; margin-top:2px;">${user.completedOrders || 0}</div>
                </div>
            </div>

            <div style="padding:16px 20px; background:white; border-bottom:1px solid #e2e8f0; display:flex; align-items:center; justify-content:space-between;">
                <div>
                    <div style="font-weight:700; color:#111827;">Your Status</div>
                    <div id="status-label" style="font-size:0.85rem; color:#10b981; font-weight:600;">🟢 Online</div>
                </div>
                <button id="status-toggle" onclick="window.toggleDeliveryStatus()" style="background:#10b981; color:white; border:none; padding:10px 20px; border-radius:24px; font-weight:800; cursor:pointer;">Go Offline</button>
            </div>

            <div style="padding:20px;">
                <!-- Current Active Order -->
                ${myActiveOrder ? `
                    <div style="background:white; border-radius:16px; padding:16px; box-shadow:0 10px 30px rgba(16,185,129,0.1); border:2px solid #10b981; margin-bottom:24px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                            <div style="font-weight:800; font-size:1.1rem; color:#111827;">Active Order: ${myActiveOrder.id}</div>
                            <span style="background:#dcfce7; color:#166534; padding:4px 10px; border-radius:12px; font-weight:700; font-size:0.75rem;">${myActiveOrder.status.toUpperCase()}</span>
                        </div>
                        
                        <div style="display:flex; gap:10px; margin-bottom:20px;">
                            <div style="flex:1; background:#f8fafc; padding:12px; border-radius:12px; border:1px solid #e2e8f0;">
                                <div style="font-size:0.7rem; font-weight:700; color:#6b7280; letter-spacing:0.5px;">PICK UP FROM</div>
                                <div style="font-weight:700; font-size:0.9rem; color:#111827; margin-top:4px;">${myActiveOrder.items[0]?.restaurantName || 'Restaurant'}</div>
                            </div>
                            <div style="flex:1; background:#f8fafc; padding:12px; border-radius:12px; border:1px solid #e2e8f0;">
                                <div style="font-size:0.7rem; font-weight:700; color:#6b7280; letter-spacing:0.5px;">DELIVER TO</div>
                                <div style="font-weight:700; font-size:0.9rem; color:#111827; margin-top:4px;">${myActiveOrder.customer.name}</div>
                                <div style="font-size:0.75rem; color:#6b7280;">${myActiveOrder.customer.address}</div>
                            </div>
                        </div>

                        ${myActiveOrder.status === 'Accepted' ? `
                            <button onclick="window.pickupOrder('${myActiveOrder.id}')" style="width:100%; background:var(--primary-gradient); color:white; border:none; padding:16px; border-radius:12px; font-weight:800; font-size:1.1rem; cursor:pointer;">Pick Up Order</button>
                        ` : `
                            <button onclick="window.deliverOrder('${myActiveOrder.id}')" style="width:100%; background:#10b981; color:white; border:none; padding:16px; border-radius:12px; font-weight:800; font-size:1.1rem; cursor:pointer;">Mark as Delivered ✓</button>
                        `}
                    </div>
                ` : ''}

                <!-- Available Requests -->
                <div style="font-weight:800; font-size:1.1rem; color:#111827; margin-bottom:16px;">Available Order Requests</div>
                <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:32px;">
                    ${availableOrders.map(order => `
                        <div style="background:#fff7ed; border:1px solid #fed7aa; border-radius:16px; padding:16px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                                <div>
                                    <div style="font-weight:800; color:#9a3412; font-size:1rem;">Request ${order.id}</div>
                                    <div style="font-size:0.8rem; color:#ea580c;">${order.items.length} items • ${order.customer.address}</div>
                                </div>
                                <div style="background:#ffedd5; padding:6px 12px; border-radius:8px; font-weight:800; font-size:0.9rem; color:#9a3412;">₹45</div>
                            </div>
                            <div style="display:flex; gap:10px;">
                                <button onclick="window.acceptOrder('${order.id}')" style="flex:1; background:#10b981; color:white; border:none; padding:12px; border-radius:10px; font-weight:700; cursor:pointer;">Accept Request</button>
                                <button onclick="this.parentElement.parentElement.style.display='none'" style="background:#fed7aa; color:#9a3412; border:none; padding:12px; border-radius:10px; font-weight:700; cursor:pointer;">Ignore</button>
                            </div>
                        </div>
                    `).join('')}
                    ${availableOrders.length === 0 ? '<p style="text-align:center; color:#9a3412; font-size:0.9rem; padding:20px; background:#fff7ed; border-radius:12px; border:1px dashed #fed7aa;">No new requests available at the moment.</p>' : ''}
                </div>

                <!-- Simulation Map (Pure Static UI) -->
                <div style="font-weight:800; font-size:1.05rem; color:#111827; margin-bottom:12px;">Local Delivery Area</div>
                <div id="delivery-map" style="width:100%; height:200px; background:#e5f3ff; border-radius:16px; border:2px solid #bfdbfe; display:flex; align-items:center; justify-content:center; color:#3b82f6; font-weight:700; font-size:0.9rem; text-align:center; padding:20px;">
                    MAP VIEW: KRISHNANKOIL<br>Live Tracking Enabled
                </div>
            </div>
        </div>
    `;
}

window.acceptOrder = function(orderId) {
    const user = window.auth.currentUser;
    const success = window.auth.updateOrderStatus(orderId, 'Accepted', user.id, 'Partner Accepted Order');
    if(success) {
        alert("Order Accepted! Head to the restaurant.");
        router();
    }
};

window.pickupOrder = function(orderId) {
    const success = window.auth.updateOrderStatus(orderId, 'Picked Up', null, 'Order Picked Up by Partner');
    if(success) {
        alert("Order Picked Up! Delivering to customer...");
        router();
    }
};

window.deliverOrder = function(orderId) {
    const success = window.auth.updateOrderStatus(orderId, 'Delivered', null, 'Order Delivered Successfully');
    if(success) {
        alert("Awesome! Order Delivered. Payment credited to your wallet.");
        router();
    }
};

window.toggleDeliveryStatus = function() {
    const label = document.getElementById('status-label');
    const btn = document.getElementById('status-toggle');
    if (!label || !btn) return;
    if (btn.textContent === 'Go Offline') {
        label.textContent = '🔴 Offline';
        label.style.color = '#ef4444';
        btn.textContent = 'Go Online';
        btn.style.background = '#ef4444';
    } else {
        label.textContent = '🟢 Online';
        label.style.color = '#10b981';
        btn.textContent = 'Go Offline';
        btn.style.background = '#10b981';
    }
};

// ===== CUSTOMER ORDER TRACKING =====
function renderTrackOrder(container) {
    container.innerHTML = `
        <div style="background:#f8fafc; min-height:100vh;">
            <header style="background:white; padding:20px; border-bottom:1px solid #e2e8f0; display:flex; align-items:center; gap:14px; position:sticky; top:0; z-index:10;">
                <button onclick="window.location.hash='#/'" style="background:none; border:none; cursor:pointer; display:flex; align-items:center;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                </button>
                <div>
                    <div style="font-weight:800; font-size:1.15rem; color:#111827;">Track Your Order</div>
                    <div style="font-size:0.8rem; color:#6b7280;">Order #1042</div>
                </div>
            </header>

            <!-- Status Steps -->
            <div style="padding:20px; background:white; border-bottom:1px solid #e2e8f0;">
                <div style="display:flex; justify-content:space-between; align-items:center; position:relative;">
                    <div style="position:absolute; top:18px; left:10%; right:10%; height:3px; background:#e2e8f0; z-index:0;"></div>
                    <div style="position:absolute; top:18px; left:10%; width:55%; height:3px; background:var(--primary); z-index:1; border-radius:3px;"></div>
                    ${[
                        { label: 'Confirmed', icon: '✓', done: true },
                        { label: 'Preparing', icon: '🍳', done: true },
                        { label: 'On the Way', icon: '🛵', done: true },
                        { label: 'Delivered', icon: '🏠', done: false }
                    ].map((step, i) => `
                        <div style="display:flex; flex-direction:column; align-items:center; gap:6px; z-index:2;">
                            <div style="width:36px; height:36px; border-radius:50%; background:${step.done ? 'var(--primary)' : '#e2e8f0'}; display:flex; align-items:center; justify-content:center; font-size:1rem; border:3px solid ${step.done ? 'white' : '#e2e8f0'}; box-shadow:${step.done ? '0 2px 8px rgba(255,69,0,0.3)' : 'none'};">
                                ${step.done ? '✓' : step.icon}
                            </div>
                            <div style="font-size:0.7rem; font-weight:700; color:${step.done ? 'var(--primary)' : '#9ca3af'}; text-align:center;">${step.label}</div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Delivery Boy Info -->
            <div style="padding:20px;">
                <div style="background:white; border-radius:16px; padding:16px; box-shadow:0 2px 10px rgba(0,0,0,0.06); border:1px solid #e2e8f0; margin-bottom:20px; display:flex; align-items:center; gap:14px;">
                    <div style="width:48px; height:48px; background:#10b981; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:1.2rem; color:white;">S</div>
                    <div style="flex:1;">
                        <div style="font-weight:800; font-size:1rem; color:#111827;">Srinivasan</div>
                        <div style="color:#6b7280; font-size:0.82rem;">Your delivery partner</div>
                        <div style="color:#10b981; font-size:0.8rem; font-weight:600; margin-top:2px;">⭐ 4.9 Rating • On the way</div>
                    </div>
                    <a href="tel:9876543210" style="background:#10b981; color:white; border:none; width:42px; height:42px; border-radius:50%; display:flex; align-items:center; justify-content:center; text-decoration:none; box-shadow:0 2px 8px rgba(16,185,129,0.3);">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.71 3.38 2 2 0 0 1 3.68 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    </a>
                </div>

                <!-- Live Map -->
                <div style="font-weight:800; font-size:1.05rem; color:#111827; margin-bottom:12px;">Live Tracking</div>
                <div style="width:100%; height:280px; background:#e5f3ff; border-radius:16px; position:relative; overflow:hidden; border:2px solid #bfdbfe; box-shadow:0 4px 12px rgba(0,0,0,0.08);">
                    <div style="position:absolute; inset:0; background:linear-gradient(145deg, #dbeafe 0%, #e0f2fe 50%, #d1fae5 100%);"></div>
                    <!-- Roads -->
                    <div style="position:absolute; top:50%; left:0; right:0; height:6px; background:#cbd5e1; transform:translateY(-50%); border-radius:4px;"></div>
                    <div style="position:absolute; left:40%; top:0; bottom:0; width:6px; background:#cbd5e1; transform:translateX(-50%); border-radius:4px;"></div>
                    <!-- Your Home Marker -->
                    <div style="position:absolute; top:50%; left:60%; transform:translate(-50%,-120%);">
                        <div style="background:#ef4444; width:30px; height:30px; border-radius:50% 50% 50% 0; transform:rotate(-45deg); border:3px solid white; box-shadow:0 2px 6px rgba(0,0,0,0.25);"></div>
                        <div style="background:white; border-radius:6px; padding:3px 8px; font-size:0.7rem; font-weight:700; color:#111827; margin-top:6px; white-space:nowrap; box-shadow:0 1px 4px rgba(0,0,0,0.2); text-align:center;">🏠 Your Home</div>
                    </div>
                    <!-- Restaurant Marker -->
                    <div style="position:absolute; top:35%; left:18%; transform:translate(-50%,-50%);">
                        <div style="background:var(--primary,#ff4500); width:28px; height:28px; border-radius:50%; border:3px solid white; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 6px rgba(0,0,0,0.25); font-size:0.9rem;">🍽️</div>
                        <div style="background:white; border-radius:6px; padding:3px 6px; font-size:0.65rem; font-weight:700; color:#374151; margin-top:4px; text-align:center; box-shadow:0 1px 4px rgba(0,0,0,0.2);">Restaurant</div>
                    </div>
                    <!-- Delivery Boy - Animated Position -->
                    <div id="tracking-marker" style="position:absolute; top:35%; left:30%; transform:translate(-50%,-50%);">
                        <div style="background:#10b981; width:36px; height:36px; border-radius:50%; border:3px solid white; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 8px rgba(16,185,129,0.5);">
                            🛵
                        </div>
                        <div style="background:white; border-radius:6px; padding:3px 8px; font-size:0.7rem; font-weight:700; color:#10b981; margin-top:4px; text-align:center; white-space:nowrap; box-shadow:0 1px 4px rgba(0,0,0,0.2);">Srinivasan</div>
                    </div>
                    <!-- Labels -->
                    <div style="position:absolute; bottom:12px; left:12px; background:rgba(255,255,255,0.95); border-radius:10px; padding:6px 10px; font-size:0.75rem; font-weight:700; color:#374151; box-shadow:0 1px 4px rgba(0,0,0,0.15);">
                        📍 Krishnankoil, Tamil Nadu
                    </div>
                    <div style="position:absolute; top:12px; right:12px; background:rgba(16,185,129,0.9); border-radius:10px; padding:4px 10px; font-size:0.72rem; font-weight:700; color:white;">🔴 LIVE</div>
                </div>
                <div style="text-align:center; color:#6b7280; font-size:0.8rem; margin-top:8px;">Estimated arrival: <b style="color:#111827;">~12 minutes</b></div>
            </div>
        </div>
        <style>
          @keyframes trackMove {
            0%   { top: 35%; left: 30%; }
            30%  { top: 40%; left: 40%; }
            60%  { top: 45%; left: 52%; }
            100% { top: 50%; left: 60%; }
          }
          #tracking-marker { animation: trackMove 10s linear infinite alternate; }
        </style>
    `;
}


window.changeAdminPassword = function() {
    const input = document.getElementById('new-admin-password');
    if(input && input.value.trim().length > 0) {
        window.adminPassword = input.value.trim();
        alert('Admin password updated successfully!');
        router(); // re-render
    } else {
        alert('Password cannot be empty.');
    }
};

function renderHome(container) {
    // Generate categories HTML safely using mock data
    const categoriesHtml = (window.categoriesData || []).map(cat => `
        <div class="category-item">
            <div class="category-icon-bg">${cat.icon}</div>
            <span class="category-label">${cat.name}</span>
        </div>
    `).join('');

    // Generate restaurants HTML
    const restaurantsHtml = (window.restaurantsData || []).map(restaurant => `
        <div class="restaurant-card" onclick="window.location.hash='#/restaurant/${restaurant.id}'">
            <div class="restaurant-image" style="background-image: url('${restaurant.image}')">
                <div class="restaurant-time">${restaurant.time}</div>
            </div>
            <div class="restaurant-info">
                <div class="restaurant-header">
                    <h4>${restaurant.name}</h4>
                    <span class="restaurant-rating">★ ${restaurant.rating}</span>
                </div>
                <p class="restaurant-cuisines">${restaurant.cuisines.join(', ')}</p>
                <div class="restaurant-footer">
                    <span class="free-delivery">Free Delivery</span>
                </div>
            </div>
        </div>
    `).join('');

    container.innerHTML = `
        <div class="view home-view">
            <header class="app-header" style="flex-direction: column; align-items: stretch; gap: 12px; padding: 16px 20px 8px 20px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <img src="assets/logo.png" alt="LocalBite" style="width: 32px; height: 32px; border-radius: 8px; object-fit: cover;">
                        <span style="font-weight: 700; font-size: 1.25rem; color: var(--primary);">LocalBite</span>
                    </div>
                    <div class="header-action" style="display:flex; align-items:center; gap:16px;">
                        ${window.auth.getRole() === 'guest' ? `
                            <button onclick="window.location.hash='#/login-customer'" style="background:var(--primary); color:white; border:none; padding:6px 12px; border-radius:8px; font-weight:700; cursor:pointer; font-size:0.85rem;">Login</button>
                        ` : ''}
                        <div style="cursor: pointer;" onclick="window.showNotifications()">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                        </div>
                    </div>
                </div>
                <div class="location-selector" style="font-size: 0.9rem; color: var(--text-muted);">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    <span style="font-weight: 600; color: var(--text-main);">Krishnankoil, 626126 TN</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </div>
            </header>
            
            <div class="banner-container">
                <div class="banner">
                    <h2>50% OFF<br>First Order</h2>
                    <p>Use code LOCAL50 at checkout</p>
                </div>
            </div>

            <h3 class="section-title">Categories</h3>
            <div class="categories-container">${categoriesHtml}</div>

            <div id="restaurants-container" style="padding: 0 20px 20px 20px; display: grid; grid-template-columns: 1fr; gap: 20px;">
                ${restaurantsHtml}
            </div>
        </div>
    `;
}

function renderSearch(container) {
    container.innerHTML = `
        <div class="view search-view">
             <header class="app-header">
                <h3>Search All Food & Restaurants</h3>
            </header>
            <div style="padding: 20px;">
                <div class="search-input-container">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--text-muted); position: absolute; left: 16px; top: 14px;"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    <input type="text" id="live-search-input" class="search-input" placeholder="Search for Madurai famous food..." onkeyup="window.handleSearch(this.value)" />
                </div>
                
                <h4 style="margin: 24px 0 16px 0; font-size: 1rem;">All Available Food Items</h4>
                <div id="search-results-container" style="margin-top: 16px;">
                    <!-- Live search results go here -->
                </div>
            </div>
        </div>
    `;

    // Populate all items initially when the view loads
    setTimeout(() => {
        if(window.handleSearch) window.handleSearch('');
    }, 50);
}

window.handleSearch = function(query) {
    const resultsContainer = document.getElementById('search-results-container');
    if(!resultsContainer) return;

    let results = [];
    const lowerQuery = (query || '').toLowerCase().trim();

    // If query is empty, show all items from all restaurants
    window.restaurantsData.forEach(restaurant => {
        let matchingItems = [];
        let isRestaurantMatch = false;

        if (lowerQuery === '') {
            matchingItems = restaurant.menu;
        } else {
            isRestaurantMatch = restaurant.name.toLowerCase().includes(lowerQuery) || 
                                restaurant.cuisines.some(c => c.toLowerCase().includes(lowerQuery));
            matchingItems = restaurant.menu.filter(m => m.name.toLowerCase().includes(lowerQuery) || m.description.toLowerCase().includes(lowerQuery));
        }

        if (isRestaurantMatch || matchingItems.length > 0) {
            // If the user typed the restaurant name, show all items for that restaurant.
            if(isRestaurantMatch && lowerQuery !== '' && matchingItems.length === 0) {
                matchingItems = restaurant.menu;
            }
            results.push({ restaurant, matchingItems, isRestaurantMatch });
        }
    });

    if (results.length === 0) {
        resultsContainer.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:20px;">No items or restaurants found for "${query}"</p>`;
        return;
    }

    // Render results
    const resultsHtml = results.map(res => {
        const itemHtml = res.matchingItems.map(item => `
            <div class="menu-item-row" style="background:var(--bg-surface); padding:12px; border-radius:8px; margin-top:8px; border:1px solid var(--border);">
                <div class="menu-item-info">
                    <h4 style="font-size:0.95rem;">${item.name}</h4>
                    <div class="menu-item-price" style="font-size:0.85rem; font-weight:700;">₹${item.price}</div>
                    <p style="font-size:0.75rem;">${item.description}</p>
                </div>
                <div class="menu-item-action">
                    <img src="${item.image}" style="width:70px; height:70px;" alt="${item.name}">
                    <button class="add-btn" style="padding:4px 16px; font-size:0.8rem; bottom:-12px;" onclick="window.addToCart(${item.id}, ${res.restaurant.id})">ADD</button>
                </div>
            </div>
        `).join('');

        return `
            <div style="margin-bottom: 24px;">
                <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px; cursor:pointer;" onclick="window.location.hash='#/restaurant/${res.restaurant.id}'">
                    <img src="${res.restaurant.image}" style="width:28px; height:28px; border-radius:50%; object-fit:cover;">
                    <h4 style="font-size:1.1rem; margin:0; color:var(--text-main);">${res.restaurant.name}</h4>
                </div>
                ${itemHtml}
            </div>
        `;
    }).join('');

    resultsContainer.innerHTML = resultsHtml;
};

function renderRestaurant(container, id) {
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    
    const restaurant = window.restaurantsData.find(r => r.id === id);
    if (!restaurant) return;

    const menuHtml = restaurant.menu.map(item => `
        <div class="menu-item-row">
            <div class="menu-item-info">
                <h4>${item.name}</h4>
                <div class="menu-item-price">₹${item.price}</div>
                <p>${item.description}</p>
            </div>
            <div class="menu-item-action">
                <img src="${item.image}" alt="${item.name}">
                <button class="add-btn" onclick="window.addToCart(${item.id}, ${restaurant.id})">ADD</button>
            </div>
        </div>
    `).join('');

    container.innerHTML = `
        <div class="view restaurant-view" style="background:var(--bg-light); min-height:100vh;">
            <div class="restaurant-hero" style="background-image: linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.6)), url('${restaurant.image}'); background-size: cover; background-position: center; height: 260px; position:relative;">
                <button class="back-btn" onclick="window.history.back()" style="position:absolute; top:20px; left:20px; background:white; color:var(--text-main); border:none; width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; box-shadow:var(--shadow-md); cursor:pointer;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m15 18-6-6 6-6"/></svg>
                </button>
            </div>
            <div class="restaurant-hero-details" style="background:white; margin: -40px 20px 0 20px; padding: 24px; border-radius: 24px; border:1px solid #f1f5f9; box-shadow:var(--shadow-lg); position:relative; z-index:5;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                    <div>
                        <h2 style="font-weight:900; font-size:1.6rem; color:var(--text-main); margin:0;">${restaurant.name}</h2>
                        <p style="color:var(--text-muted); font-size:0.9rem; margin-top:4px; font-weight:500;">${restaurant.cuisines.join(', ')}</p>
                    </div>
                    <div class="rating-badge" style="background:#fefce8; color:#854d0e; padding:8px 12px; border-radius:12px; font-weight:800; border:1px solid #fef08a;">★ ${restaurant.rating}</div>
                </div>
                <div style="display:flex; gap:16px; margin-top:16px; font-size:0.85rem; color:var(--text-muted); font-weight:600;">
                    <span style="display:flex; align-items:center; gap:4px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>${restaurant.time}</span>
                    <span style="display:flex; align-items:center; gap:4px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path></svg>Krishnankoil</span>
                </div>
            </div>
            
            <div style="padding: 24px 20px;">
                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:20px;">
                    <h3 style="font-weight:900; font-size:1.2rem; color:var(--text-main); margin:0;">Popular Menu</h3>
                    <div style="font-size:0.8rem; color:var(--primary); font-weight:800;">VEG / NON-VEG</div>
                </div>
                <div class="menu-container" style="display:flex; flex-direction:column; gap:16px;">
                    ${menuHtml}
                </div>
            </div>
        </div>
    `;
}

function renderCart(container) {
    if (window.cart.length === 0) {
        container.innerHTML = `
            <div class="view cart-view">
                 <header class="app-header"><h3>Cart</h3></header>
                 <div class="empty-state">
                    <div style="font-size: 3rem; margin-bottom: 16px;">🛒</div>
                    <h3>Your cart is empty</h3>
                    <p style="color: var(--text-muted); margin-top: 8px;">Looks like you haven't added anything yet.</p>
                 </div>
            </div>
        `;
        return;
    }

    const subtotal = window.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05;
    const delivery = 2.99;
    const total = subtotal + tax + delivery;

    const cartHtml = window.cart.map(item => `
        <div class="cart-item">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom: 8px;">
                <div style="font-weight: 600;">${item.name}</div>
                <div style="font-weight: 700;">₹${(item.price * item.quantity).toFixed(2)}</div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <div style="font-size: 0.8rem; color: var(--text-muted);">${item.restaurantName}</div>
                <div class="quantity-controls">
                    <button onclick="window.removeFromCart(${item.id})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="window.addToCart(${item.id}, ${item.restaurantId})">+</button>
                </div>
            </div>
        </div>
    `).join('');

    const role = window.auth.getRole();

    container.innerHTML = `
        <div class="view cart-view">
            <header class="app-header">
                <h3>Cart</h3>
            </header>
            <div style="padding: 20px;">
                <div class="cart-items-container">
                    ${cartHtml}
                </div>

                <div class="bill-details">
                    <h4>Bill Details</h4>
                    <div class="bill-row"><span>Item Total</span><span>₹${subtotal.toFixed(2)}</span></div>
                    <div class="bill-row"><span>Delivery Fee</span><span>₹${delivery}</span></div>
                    <div class="bill-row"><span>Taxes (5%)</span><span>₹${tax.toFixed(2)}</span></div>
                    <div class="bill-separator"></div>
                    <div class="bill-row total"><span>To Pay</span><span>₹${total.toFixed(2)}</span></div>
                </div>

                ${role === 'guest' ? `
                    <div style="background:#fff7ed; padding:16px; border-radius:12px; border:1px solid #ffedd5; margin-top:24px; text-align:center;">
                        <p style="color:#9a3412; font-size:0.9rem; font-weight:600; margin-bottom:12px;">Please login to place your order</p>
                        <button class="primary-btn" style="width: 100%;" onclick="window.location.hash='#/login-customer'">Login to Checkout</button>
                    </div>
                ` : `
                    <button class="primary-btn mt-4" style="width: 100%;" onclick="window.showPaymentModal()">Proceed to Checkout ₹${total.toFixed(2)}</button>
                `}
            </div>
        </div>
    `;
}

window.showPaymentModal = function() {
    const subtotal = window.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = (subtotal + (subtotal * 0.05) + 2.99).toFixed(2);
    
    // Remove if already exists
    const existing = document.getElementById('payment-modal');
    if(existing) existing.remove();

    const modalHtml = `
        <div id="payment-modal" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); z-index:1000; display:flex; align-items:flex-end; opacity:0; transition:opacity 0.2s;">
            <div style="background:var(--bg-surface); width:100%; max-width:480px; margin:0 auto; border-radius:30px 30px 0 0; padding:24px; animation: slideUpModal 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
                    <h3 style="font-size:1.4rem; font-weight:800; color:var(--text-main);">Payment Options</h3>
                    <button onclick="document.getElementById('payment-modal').remove()" style="background:#f1f5f9; border:none; width:36px; height:36px; border-radius:50%; font-size:1.2rem; cursor:pointer; color:var(--text-muted); display:flex; align-items:center; justify-content:center;">&times;</button>
                </div>
                
                <div style="margin-bottom:20px;">
                    <div style="font-size:0.75rem; font-weight:700; color:var(--primary); margin-bottom:12px; letter-spacing:0.5px;">RECOMMENDED FOR YOU</div>
                    <div onclick="window.showUpiOptions()" style="display:flex; align-items:center; gap:16px; padding:16px; border:2px solid #e2e8f0; border-radius:16px; cursor:pointer; background:white; transition:var(--transition); box-shadow:0 2px 10px rgba(0,0,0,0.03);">
                        <div style="width:48px;height:48px;background:#eff6ff;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:900;color:#2563eb;font-size:1.1rem; border:1px solid #bfdbfe;">
                            UPI
                        </div>
                        <div style="flex:1;">
                            <div style="font-weight:700; font-size:1.05rem; color:var(--text-main); margin-bottom:2px;">Pay via UPI</div>
                            <div style="font-size:0.8rem; color:var(--text-muted);">GPay, PhonePe, Paytm, Amazon Pay</div>
                        </div>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
                    </div>
                </div>

                <div style="margin-bottom:24px;">
                    <div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); margin-bottom:12px; letter-spacing:0.5px;">OTHER OPTIONS</div>
                    <div onclick="window.processPayment('Cash on Delivery')" style="display:flex; align-items:center; gap:16px; padding:16px; border:2px solid #e2e8f0; border-radius:16px; cursor:pointer; background:white; transition:var(--transition); box-shadow:0 2px 10px rgba(0,0,0,0.03);">
                        <div style="width:48px;height:48px;background:#ecfdf5;border-radius:12px;display:flex;align-items:center;justify-content:center; border:1px solid #a7f3d0;">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>
                        </div>
                        <div style="flex:1;">
                            <div style="font-weight:700; font-size:1.05rem; color:var(--text-main); margin-bottom:2px;">Cash on Delivery</div>
                            <div style="font-size:0.8rem; color:var(--text-muted);">Pay directly at your doorstep</div>
                        </div>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
                    </div>
                </div>

                <div style="display:flex; align-items:center; gap:8px; margin-bottom:16px; padding:12px; background:#f8fafc; border-radius:8px; border:1px dashed #cbd5e1;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path></svg>
                    <div style="font-size:0.85rem; color:var(--text-muted); flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                        Deliver to: <b style="color:var(--text-main);">${window.auth.currentUser ? window.auth.currentUser.address : 'Loading address...'}</b>
                    </div>
                </div>

                <div style="background:var(--primary-gradient); color:white; padding:18px; border-radius:16px; text-align:center; font-weight:800; font-size:1.1rem; box-shadow:0 8px 20px rgba(255, 69, 0, 0.3);">
                    Securely Pay ₹${total}
                </div>
            </div>
        </div>
        <style>
            @keyframes slideUpModal { from { transform: translateY(100%); } to { transform: translateY(0); } }
        </style>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    setTimeout(() => {
        const m = document.getElementById('payment-modal');
        if(m) m.style.opacity = '1';
    }, 10);
};

window.showUpiOptions = function() {
    const existing = document.getElementById('payment-modal');
    if(existing) existing.remove();

    const upiHtml = `
        <div id="payment-modal" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); z-index:1000; display:flex; align-items:flex-end; opacity:1;">
            <div style="background:var(--bg-surface); width:100%; max-width:480px; margin:0 auto; border-radius:30px 30px 0 0; padding:24px; animation: slideUpModal 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
                    <div style="display:flex; align-items:center; gap:12px;">
                        <button onclick="window.showPaymentModal()" style="background:none; border:none; cursor:pointer; display:flex; align-items:center;">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                        </button>
                        <h3 style="font-size:1.4rem; font-weight:800; color:var(--text-main); margin:0;">Select UPI App</h3>
                    </div>
                    <button onclick="document.getElementById('payment-modal').remove()" style="background:#f1f5f9; border:none; width:36px; height:36px; border-radius:50%; font-size:1.2rem; cursor:pointer; display:flex; align-items:center; justify-content:center;">&times;</button>
                </div>

                <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:24px;">
                    <button onclick="window.processPayment('Google Pay')" style="display:flex; align-items:center; gap:16px; padding:16px; border:2px solid #e2e8f0; border-radius:16px; cursor:pointer; background:white;">
                        <div style="width:40px;height:40px; background:#f8fafc; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:1.2rem;">G</div>
                        <span style="font-weight:700; font-size:1.1rem; flex:1; text-align:left;">Google Pay</span>
                    </button>
                    <button onclick="window.processPayment('PhonePe')" style="display:flex; align-items:center; gap:16px; padding:16px; border:2px solid #e2e8f0; border-radius:16px; cursor:pointer; background:white;">
                        <div style="width:40px;height:40px; background:#f8fafc; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; color:#5e2ca5; font-size:1.2rem;">पे</div>
                        <span style="font-weight:700; font-size:1.1rem; flex:1; text-align:left;">PhonePe</span>
                    </button>
                    <button onclick="window.processPayment('Paytm')" style="display:flex; align-items:center; gap:16px; padding:16px; border:2px solid #e2e8f0; border-radius:16px; cursor:pointer; background:white;">
                        <div style="width:40px;height:40px; background:#f8fafc; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; color:#002970; font-size:1.2rem;">P</div>
                        <span style="font-weight:700; font-size:1.1rem; flex:1; text-align:left;">Paytm</span>
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', upiHtml);
};

window.showOrderSuccess = function(method, orderId) {
    const address = window.auth.currentUser ? window.auth.currentUser.address : "Your Address";
    const successHtml = `
        <div id="success-overlay" style="position:fixed; top:0; left:0; width:100%; height:100%; background:var(--bg-surface); z-index:2000; display:flex; flex-direction:column; align-items:center; justify-content:center; animation: fadeIn 0.3s forwards;">
            <div style="width:90px;height:90px;background:#10b981;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-bottom:24px; animation: scaleIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <h2 style="font-size:2rem; font-weight:800; color:var(--text-main); margin-bottom:12px;">Order Placed!</h2>
            <p style="color:var(--text-muted); font-size:1.05rem; text-align:center; max-width:85%; line-height:1.6; margin-bottom:20px;">
                Your payment via <b style="color:var(--text-main);">${method}</b> was successful.<br><br>
                Delivering to:<br><b style="color:var(--primary);">${address}</b>
            </p>
            
            <img src="https://images.unsplash.com/photo-1594921935706-0cd4c7d0d046?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Delivery" style="width:200px; height:120px; object-fit:cover; border-radius:16px; margin-bottom:32px; box-shadow:0 8px 16px rgba(0,0,0,0.1);">
            
            <button onclick="document.getElementById('success-overlay').remove(); window.cart=[]; window.updateCartBadge(); window.location.hash='#/track-order?id=${orderId}';" style="background:var(--primary-gradient); color:white; border:none; padding:16px 36px; border-radius:24px; font-weight:800; font-size:1.1rem; cursor:pointer; box-shadow:0 8px 20px rgba(255, 69, 0, 0.3);">Track Order</button>
        </div>
        <style>
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            @keyframes scaleIn { 0% { transform: scale(0); opacity:0; } 100% { transform: scale(1); opacity:1; } }
        </style>
    `;
    document.body.insertAdjacentHTML('beforeend', successHtml);
};

window.userData = window.userData || { name: 'John Doe', phone: '+91 98765 43210', address: '124 Main Street, Krishnankoil, TN' };

window.toggleEditProfile = function() {
    const displayDiv = document.getElementById('profile-display');
    const editDiv = document.getElementById('profile-edit');
    const btn = document.getElementById('edit-profile-btn');

    if (editDiv.style.display === 'none') {
        displayDiv.style.display = 'none';
        editDiv.style.display = 'flex';
        btn.textContent = 'Cancel';
    } else {
        editDiv.style.display = 'none';
        displayDiv.style.display = 'block';
        btn.textContent = 'Edit';
    }
};

window.saveProfile = function() {
    const user = window.auth.currentUser;
    if(!user) return;

    const nameInput = document.getElementById('edit-name').value;
    const phoneInput = document.getElementById('edit-phone').value;
    const addressInput = document.getElementById('edit-address').value;

    if(nameInput.trim() !== '') user.name = nameInput;
    if(phoneInput.trim() !== '') user.phone = phoneInput;
    if(addressInput.trim() !== '') user.address = addressInput;

    window.auth.saveUser(user);
    router(); // re-render layout to apply changes
};

function renderProfile(container) {
    const user = window.auth.currentUser;
    const role = window.auth.getRole();

    if (role === 'guest') {
        container.innerHTML = `
            <div class="view profile-view" style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:80vh; padding:40px; text-align:center;">
                <div style="width:80px; height:80px; background:#f1f5f9; border-radius:50%; display:flex; align-items:center; justify-content:center; margin-bottom:20px;">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </div>
                <h3 style="font-size:1.4rem; font-weight:800; color:var(--text-main); margin-bottom:8px;">Your Profile</h3>
                <p style="color:var(--text-muted); margin-bottom:32px;">Login to view your orders and manage your account</p>
                <button onclick="window.location.hash='#/login-customer'" style="background:var(--primary-gradient); color:white; border:none; padding:14px 32px; border-radius:12px; font-weight:800; cursor:pointer;">Login Now</button>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="view profile-view">
            <header class="app-header">
                <h3>Profile</h3>
                <button id="edit-profile-btn" onclick="window.toggleEditProfile()" style="background:none; border:none; font-weight:700; color:var(--primary); font-size:1rem; cursor:pointer;">Edit</button>
            </header>
            <div style="padding: 20px;">
                <div class="profile-header" style="display:flex; align-items:center; gap:20px; background:white; padding:24px; border-radius:20px; border:1px solid #f1f5f9; margin-bottom:24px; box-shadow:var(--shadow-sm);">
                    <div class="profile-avatar" style="width:64px; height:64px; background:var(--primary-gradient); color:white; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:1.5rem; font-weight:800;">${user.name.charAt(0).toUpperCase()}</div>
                    
                    <div id="profile-display" style="flex:1;">
                        <h3 style="margin:0 0 4px 0; font-size:1.25rem; font-weight:800; color:var(--text-main);">${user.name}</h3>
                        <p style="color: var(--text-muted); font-size: 0.9rem; margin:0;">${user.phone}</p>
                        <p style="color: var(--text-muted); font-size: 0.8rem; margin-top:8px; display:flex; align-items:center; gap:4px;">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                            ${user.address}
                        </p>
                    </div>

                    <div id="profile-edit" style="flex:1; display:none; flex-direction:column; gap:12px;">
                        <input type="text" id="edit-name" value="${user.name}" placeholder="Name" style="padding:10px 12px; border:2px solid #e2e8f0; border-radius:12px; width:100%; font-family:inherit; font-weight:600;">
                        <input type="text" id="edit-phone" value="${user.phone}" placeholder="Phone Number" style="padding:10px 12px; border:2px solid #e2e8f0; border-radius:12px; width:100%; font-family:inherit;">
                        <textarea id="edit-address" placeholder="Delivery Address" style="padding:10px 12px; border:2px solid #e2e8f0; border-radius:12px; width:100%; font-family:inherit; resize:none; min-height:60px;">${user.address}</textarea>
                        <button onclick="window.saveProfile()" style="background:var(--primary-gradient); color:white; border:none; padding:10px; border-radius:12px; font-weight:800; cursor:pointer;">Save Profile</button>
                    </div>
                </div>

                <div class="profile-menu">
                    <div class="profile-menu-item" onclick="window.location.hash='#/my-orders'" style="display:flex; align-items:center; gap:16px; padding:18px; background:white; border-radius:16px; margin-bottom:12px; border:1px solid #f1f5f9; cursor:pointer; font-weight:600;">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                        <span>My Orders</span>
                    </div>
                    <div class="profile-menu-item" onclick="alert('Primary Delivery Address:\\n' + window.auth.currentUser.address)" style="display:flex; align-items:center; gap:16px; padding:18px; background:white; border-radius:16px; margin-bottom:12px; border:1px solid #f1f5f9; cursor:pointer; font-weight:600;">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        <span>Saved Addresses</span>
                    </div>
                    <div class="profile-menu-item" style="display:flex; align-items:center; gap:16px; padding:18px; background:white; border-radius:16px; margin-bottom:12px; border:1px solid #f1f5f9; cursor:pointer; font-weight:600; color: #ef4444;" onclick="window.logout()">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                        <span>Log Out</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}


function renderTrackOrder(container, params) {
    const urlParams = new URLSearchParams(window.location.hash.split('?')[1]);
    const orderId = urlParams.get('id');
    const orders = window.auth.getOrders();
    const order = orders.find(o => o.id === orderId);

    if (!order) {
        container.innerHTML = `
            <div class="view track-order-view" style="padding:40px; text-align:center;">
                <div style="font-size:3rem; margin-bottom:20px;">🔍</div>
                <h3>Order Not Found</h3>
                <p style="color:var(--text-muted); margin-top:12px;">We couldn't find an order with ID: ${orderId}</p>
                <button onclick="window.location.hash='#/'" class="primary-btn mt-4">Go Home</button>
            </div>
        `;
        return;
    }

    const stepsHtml = order.steps.map((step, idx) => `
        <div style="display:flex; gap:16px; position:relative; padding-bottom:24px;">
            <div style="display:flex; flex-direction:column; align-items:center;">
                <div style="width:24px; height:24px; background:${idx === order.steps.length - 1 ? 'var(--primary)' : '#e2e8f0'}; border-radius:50%; z-index:2; display:flex; align-items:center; justify-content:center; border:4px solid white;">
                    <div style="width:8px; height:8px; background:white; border-radius:50%;"></div>
                </div>
                ${idx < order.steps.length - 1 ? '<div style="width:2px; flex:1; background:#e2e8f0; position:absolute; top:24px; left:11px; z-index:1;"></div>' : ''}
            </div>
            <div style="flex:1;">
                <h4 style="font-size:0.95rem; font-weight:700; color:var(--text-main); margin:0;">${step.name}</h4>
                <p style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">${new Date(step.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
            </div>
        </div>
    `).join('');

    const feedbackHtml = order.status === 'Delivered' && !order.feedback ? `
        <div id="feedback-section" style="margin-top:32px; background:white; padding:24px; border-radius:20px; border:1px solid var(--border); box-shadow:var(--shadow-sm);">
            <h3 style="font-size:1.2rem; font-weight:800; margin-bottom:12px;">How was your delivery?</h3>
            <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:20px;">Rate your experience with our delivery partner.</p>
            
            <div style="display:flex; gap:12px; margin-bottom:20px; justify-content:center;">
                ${[1,2,3,4,5].map(star => `<span onclick="window.selectRating(${star})" class="feedback-star" data-rating="${star}" style="font-size:2rem; cursor:pointer; color:#e2e8f0;">★</span>`).join('')}
            </div>
            <textarea id="feedback-comment" placeholder="Any comments?..." style="width:100%; padding:12px; border-radius:12px; border:1px solid #e2e8f0; font-family:inherit; margin-bottom:16px; resize:none;"></textarea>
            <button onclick="window.submitFeedback('${order.id}')" class="primary-btn" style="width:100%;">Submit Feedback</button>
        </div>
    ` : order.feedback ? `
        <div style="margin-top:32px; background:#f0fdf4; padding:20px; border-radius:16px; border:1px solid #bbf7d0; text-align:center;">
            <p style="color:#166534; font-weight:700;">Feedback Submitted! Thank you.</p>
        </div>
    ` : '';

    container.innerHTML = `
        <div class="view track-order-view" style="padding: 20px; padding-top: 40px;">
            <header style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
                <button onclick="window.location.hash='#/'" style="background:#f1f5f9; border:none; width:44px; height:44px; border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text-main)" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                </button>
                <div style="text-align:right;">
                    <div style="font-size:0.75rem; color:var(--text-muted); font-weight:700;">ORDER ID</div>
                    <div style="font-size:1rem; font-weight:800; color:var(--primary);">${order.id}</div>
                </div>
            </header>

            <div style="background:white; padding:24px; border-radius:24px; border:1px solid var(--border); box-shadow:var(--shadow-md); margin-bottom:32px;">
                <h3 style="font-size:1.3rem; font-weight:900; margin-bottom:24px; display:flex; items-center; gap:8px;">
                    <span style="display:block; width:12px; height:12px; background:#10b981; border-radius:50%; margin-top:8px; animation: pulse 2s infinite;"></span>
                    Current Status: ${order.status}
                </h3>
                <div class="steps-container">
                    ${stepsHtml}
                </div>
            </div>

            <div style="background:#f8fafc; padding:20px; border-radius:20px; border:1px solid #e2e8f0; margin-bottom:32px;">
                <h4 style="font-size:0.9rem; font-weight:700; margin-bottom:12px; color:var(--text-main);">Order Details</h4>
                ${order.items.map(item => `<div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:4px;"><span>${item.quantity}x ${item.name}</span><span>₹${item.price * item.quantity}</span></div>`).join('')}
                <div style="border-top:1px dashed #cbd5e1; margin-top:8px; padding-top:8px; display:flex; justify-content:space-between; font-weight:800; color:var(--primary);">
                    <span>Total Amount</span><span>₹${order.total}</span>
                </div>
            </div>

            ${feedbackHtml}

            <style>
                @keyframes pulse { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.5); opacity: 0.5; } 100% { transform: scale(1); opacity: 1; } }
            </style>
        </div>
    `;
}

window.selectedRating = 0;
window.selectRating = function(rating) {
    window.selectedRating = rating;
    document.querySelectorAll('.feedback-star').forEach(star => {
        const val = parseInt(star.getAttribute('data-rating'));
        star.style.color = val <= rating ? '#fbbf24' : '#e2e8f0';
    });
};

function renderMyOrders(container) {
    const user = window.auth.currentUser;
    const allOrders = window.auth.getOrders();
    // Filter orders for this customer (by name/email/phone match)
    const myOrders = allOrders.filter(o => o.customer.email === user.email);

    container.innerHTML = `
        <div class="view my-orders-view" style="background:#f8fafc; min-height:100vh; padding-bottom:80px;">
            <header style="background:white; padding:20px; border-bottom:1px solid #e2e8f0; display:flex; align-items:center; gap:16px; position:sticky; top:0; z-index:10;">
                <button onclick="window.location.hash='#/profile'" style="background:#f1f5f9; border:none; width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-main)" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                </button>
                <h2 style="font-weight:900; font-size:1.3rem; color:var(--text-main); margin:0;">My Order History</h2>
            </header>

            <div style="padding:20px;">
                ${myOrders.length === 0 ? `
                    <div style="text-align:center; padding:60px 20px; background:white; border-radius:30px; box-shadow:var(--shadow-sm);">
                        <div style="font-size:4rem; margin-bottom:20px;">🥘</div>
                        <h3 style="color:var(--text-main);">No orders yet!</h3>
                        <p style="color:var(--text-muted); margin-top:8px;">Your delicious meals will appear here once you place an order.</p>
                        <button onclick="window.location.hash='#/home'" style="margin-top:24px; padding:14px 24px; background:var(--primary-gradient); color:white; border:none; border-radius:14px; font-weight:800; cursor:pointer;">Explore Restaurants</button>
                    </div>
                ` : `
                    <div style="display:flex; flex-direction:column; gap:16px;">
                        ${myOrders.map(order => `
                            <div style="background:white; border-radius:22px; border:1px solid #f1f5f9; padding:20px; box-shadow:var(--shadow-md); position:relative; overflow:hidden;">
                                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:16px;">
                                    <div>
                                        <div style="font-size:0.75rem; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:0.8px; margin-bottom:4px;">${order.id}</div>
                                        <div style="font-weight:900; font-size:1.15rem; color:var(--text-main);">${order.items[0]?.restaurantName || 'LocalBite Partner'}</div>
                                        <div style="font-size:0.8rem; color:var(--text-muted); margin-top:2px;">${new Date(order.timestamp).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</div>
                                    </div>
                                    <span style="background:${order.status==='Pending'?'#fee2e2':order.status==='Delivered'?'#dcfce7':'#fef08a'}; color:${order.status==='Pending'?'#991b1b':order.status==='Delivered'?'#166534':'#854d0e'}; padding:6px 12px; border-radius:10px; font-weight:800; font-size:0.75rem;">${order.status.toUpperCase()}</span>
                                </div>
                                
                                <div style="border-top:1px dashed #e2e8f0; border-bottom:1px dashed #e2e8f0; padding:12px 0; margin-bottom:16px;">
                                    <div style="font-size:0.85rem; color:var(--text-main); font-weight:600;">
                                        ${order.items.map(item => `${item.quantity}x ${item.name}`).join(', ')}
                                    </div>
                                    <div style="margin-top:8px; font-weight:900; color:var(--text-main); font-size:1rem;">₹${order.total}</div>
                                </div>

                                <div style="display:flex; gap:10px;">
                                    <button onclick="window.location.hash='#/track-order?id=${order.id}'" style="flex:1; padding:12px; border-radius:12px; background:var(--bg-light); border:1px solid var(--border); font-weight:700; color:var(--text-main); cursor:pointer; font-size:0.85rem;">View Details</button>
                                    <button onclick="alert('Re-ordering coming soon!')" style="flex:1; padding:12px; border-radius:12px; background:var(--primary-gradient); border:none; font-weight:800; color:white; cursor:pointer; font-size:0.85rem;">Reorder</button>
                                </div>

                                ${order.feedback ? `
                                    <div style="margin-top:16px; padding:12px; background:#f0fdf4; border-radius:14px; border:1px solid #dcfce7; position:relative;">
                                        <div style="position:absolute; top:12px; right:12px; color:#fbbf24; font-size:0.9rem;">${'★'.repeat(order.feedback.rating)}</div>
                                        <div style="color:#166534; font-size:0.72rem; font-weight:900; text-transform:uppercase; margin-bottom:4px;">Your Feedback</div>
                                        <div style="font-size:0.85rem; color:#374151; font-style:italic;">"${order.feedback.comment}"</div>
                                    </div>
                                ` : ''}
                            </div>
                        `).join('')}
                    </div>
                `}
            </div>
        </div>
    `;
}

window.submitFeedback = function(orderId) {
    if (window.selectedRating === 0) {
        alert("Please select a star rating.");
        return;
    }
    const comment = document.getElementById('feedback-comment').value;
    window.auth.saveOrderFeedback(orderId, { rating: window.selectedRating, comment: comment });
    router(); // re-render track view
};

// Initialize Router
window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', () => {
    try {
        router();
    } catch (e) {
        console.error("Router Initialization Error:", e);
        // Fallback for user visibility
        const main = document.getElementById('main-content');
        if (main && main.innerHTML.includes('Loading')) {
            main.innerHTML = `<div style="padding:40px; text-align:center;"><h3>Oops! Something went wrong.</h3><p>${e.message}</p><button onclick="window.location.reload()" style="background:var(--primary); color:white; border:none; padding:10px 20px; border-radius:12px; margin-top:20px;">Refresh Page</button></div>`;
        }
    }
});
