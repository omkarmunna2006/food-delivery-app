/**
 * LocalAuth - Mock authentication and role-based access control for LocalBite.
 * Uses localStorage for persistence of users and delivery partner credentials.
 */
class LocalAuth {
    constructor() {
        this.init();
    }

    init() {
        // Default Admin Credentials
        if (!localStorage.getItem('lb_admin_creds')) {
            localStorage.setItem('lb_admin_creds', JSON.stringify({ id: 'admin', password: 'admin123' }));
        }

        // Always ensure all 3 default delivery partners exist
        const defaultPartners = [
            { id: 'DP001', name: 'Srinivasan', password: 'pass123', phone: '9876543210', status: 'Available', location: 'Krishnankoil', earnings: 1250, completedOrders: 15 },
            { id: 'DP002', name: 'Ravi Kumar', password: 'pass123', phone: '8765432109', status: 'On Delivery', location: 'Rajapalayam', earnings: 840, completedOrders: 9 },
            { id: 'DP003', name: 'Balaji S', password: 'pass123', phone: '7654321098', status: 'Available', location: 'Srivilliputhur', earnings: 0, completedOrders: 0 }
        ];
        let stored = JSON.parse(localStorage.getItem('lb_delivery_partners')) || [];
        // Add any missing default partners (by ID)
        let changed = false;
        for (const def of defaultPartners) {
            if (!stored.find(p => p.id === def.id)) {
                stored.push(def);
                changed = true;
            }
        }
        if (stored.length === 0 || changed) {
            localStorage.setItem('lb_delivery_partners', JSON.stringify(stored));
        }

        // Current Session (Persist across reloads)
        this.currentUser = JSON.parse(localStorage.getItem('lb_current_user')) || null;
    }

    // Role-based Login
    loginAsAdmin(id, password) {
        if (!id || !password) return { success: false, message: 'All fields are required' };
        const creds = JSON.parse(localStorage.getItem('lb_admin_creds'));
        if (id === creds.id && password === creds.password) {
            this.setSession({ role: 'admin', name: 'Admin Manager', id: id });
            return { success: true };
        }
        return { success: false, message: 'Invalid Admin Credentials' };
    }

    loginAsDelivery(id, password) {
        if (!id || !password) return { success: false, message: 'All fields are required' };
        const partners = JSON.parse(localStorage.getItem('lb_delivery_partners'));
        const partner = partners.find(p => p.id === id && p.password === password);
        if (partner) {
            this.setSession({ role: 'delivery', name: partner.name, id: partner.id, ...partner });
            return { success: true };
        }
        return { success: false, message: 'Invalid Delivery Partner ID or Password' };
    }

    loginAsCustomer(details) {
        const { name, phone, email } = details;
        if (!name || !phone || !email) return { success: false, message: 'Name, Mobile, and Email are all required' };
        
        this.setSession({ 
            role: 'customer', 
            name: name, 
            email: email,
            phone: phone,
            address: '124 Main Street, Krishnankoil, TN'
        });
        return { success: true };
    }

    setSession(user) {
        this.currentUser = user;
        localStorage.setItem('lb_current_user', JSON.stringify(user));
        window.currentUser = user;
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('lb_current_user');
        window.currentUser = null;
        window.cart = [];
        if (window.updateCartBadge) window.updateCartBadge();
    }

    isAuthenticated() {
        return this.currentUser !== null;
    }

    getRole() {
        return this.currentUser ? this.currentUser.role : 'guest';
    }

    // Delivery Partner Management (Admin Only)
    getDeliveryPartners() {
        return JSON.parse(localStorage.getItem('lb_delivery_partners')) || [];
    }

    saveDeliveryPartner(partner) {
        const partners = this.getDeliveryPartners();
        const index = partners.findIndex(p => p.id === partner.id);
        
        // Ensure default stats
        if (!partner.earnings) partner.earnings = 0;
        if (!partner.completedOrders) partner.completedOrders = 0;

        if (index !== -1) {
            partners[index] = { ...partners[index], ...partner };
        } else {
            partners.push(partner);
        }
        localStorage.setItem('lb_delivery_partners', JSON.stringify(partners));
    }

    updatePartner(id, updates) {
        const partners = this.getDeliveryPartners();
        const index = partners.findIndex(p => p.id === id);
        if (index !== -1) {
            partners[index] = { ...partners[index], ...updates };
            localStorage.setItem('lb_delivery_partners', JSON.stringify(partners));
            return true;
        }
        return false;
    }

    resetPartnerPassword(id) {
        const newPass = Math.random().toString(36).slice(-6);
        this.updatePartner(id, { password: newPass });
        return newPass;
    }

    deleteDeliveryPartner(id) {
        let partners = this.getDeliveryPartners();
        partners = partners.filter(p => p.id !== id);
        localStorage.setItem('lb_delivery_partners', JSON.stringify(partners));
    }

    // --- Order Lifecycle Management ---

    getOrders() {
        return JSON.parse(localStorage.getItem('lb_orders')) || [];
    }

    saveOrders(orders) {
        localStorage.setItem('lb_orders', JSON.stringify(orders));
    }

    addOrder(orderData) {
        const orders = this.getOrders();
        const newOrder = {
            id: 'ORD' + Math.floor(1000 + Math.random() * 9000),
            ...orderData,
            status: 'Pending',
            partnerId: null,
            timestamp: new Date().toISOString(),
            steps: [{ name: 'Order Placed', time: new Date().toISOString() }],
            feedback: null
        };
        orders.unshift(newOrder);
        this.saveOrders(orders);
        return newOrder;
    }

    updateOrderStatus(orderId, status, partnerId = null, stepName = null) {
        const orders = this.getOrders();
        const index = orders.findIndex(o => o.id === orderId);
        if (index !== -1) {
            orders[index].status = status;
            if (partnerId) orders[index].partnerId = partnerId;
            if (stepName) {
                orders[index].steps.push({ name: stepName, time: new Date().toISOString() });
            }
            
            // If Delivered, update partner stats
            if (status === 'Delivered') {
                this.updatePartnerEarnings(orders[index].partnerId, 45); // Standard delivery fee 45
            }
            
            this.saveOrders(orders);
            return true;
        }
        return false;
    }

    updatePartnerEarnings(partnerId, amount) {
        if (!partnerId) return;
        const partners = this.getDeliveryPartners();
        const index = partners.findIndex(p => p.id === partnerId);
        if (index !== -1) {
            partners[index].earnings = (partners[index].earnings || 0) + amount;
            partners[index].completedOrders = (partners[index].completedOrders || 0) + 1;
            localStorage.setItem('lb_delivery_partners', JSON.stringify(partners));
        }
    }

    saveOrderFeedback(orderId, feedback) {
        const orders = this.getOrders();
        const index = orders.findIndex(o => o.id === orderId);
        if (index !== -1) {
            orders[index].feedback = feedback;
            this.saveOrders(orders);
            return true;
        }
        return false;
    }

    saveUser(user) {
        this.currentUser = user;
        localStorage.setItem('lb_current_user', JSON.stringify(user));
        window.currentUser = user;
    }
}

window.auth = new LocalAuth();
window.currentUser = window.auth.currentUser;
