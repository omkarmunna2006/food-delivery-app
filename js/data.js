// Mock Data for LocalBite
window.restaurantsData = [
    { 
        id: 1, name: "Kaara Saaram Restaurant", rating: 4.6, time: "20-30 min", cuisines: ["South Indian", "Rajapalayam Specials"], image: "https://images.unsplash.com/photo-1610192200508-41710986be2e?auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 101, name: "Masala Dosa", description: "Crispy rice crepe served with potato masala and coconut chutney.", price: 60.00, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80" },
            { id: 102, name: "Idli Sambar", description: "Soft steamed rice cakes served with aromatic hot sambar.", price: 40.00, image: "https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?auto=format&fit=crop&w=800&q=80" },
            { id: 103, name: "Medu Vada", description: "Crispy lentil donut flavored with peppercorns.", price: 30.00, image: "https://images.unsplash.com/photo-1605335967073-61fc0f8fa552?auto=format&fit=crop&w=800&q=80" }
        ]
    },
    { 
        id: 2, name: "Kathiravan Veg", rating: 4.5, time: "25-35 min", cuisines: ["Vegetarian", "Srivilliputhur Meals"], image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 201, name: "Full South Indian Meal", description: "Traditional Tamil thali with rice, sambar, rasam, and poriyal.", price: 120.00, image: "https://images.unsplash.com/photo-1626804475297-41609ea504eb?auto=format&fit=crop&w=800&q=80" },
            { id: 202, name: "Ghee Pongal", description: "Rich melt-in-the-mouth rice and lentil porridge.", price: 50.00, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80" },
            { id: 203, name: "Filter Coffee", description: "The authentic Kumbakonam style degree coffee.", price: 25.00, image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=800&q=80" }
        ]
    },
    { 
        id: 3, name: "Aasife Biriyani", rating: 4.4, time: "30-45 min", cuisines: ["Biryani", "Non-Veg"], image: "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 301, name: "Mutton Biryani", description: "Succulent meat layered with aromatic basmati rice and hand-ground spices.", price: 180.00, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80" },
            { id: 302, name: "Pepper Chicken Chukka", description: "Slow-roasted chicken with black pepper and curry leaves.", price: 220.00, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80" },
            { id: 303, name: "Veechu Parotta (2 pcs)", description: "Large flaky layered flatbread served with spicy salna.", price: 50.00, image: "https://images.unsplash.com/photo-1628189874836-39ce36005b8a?auto=format&fit=crop&w=800&q=80" }
        ]
    },
    { 
        id: 4, name: "Kurinchi Restaurant", rating: 4.8, time: "15-25 min", cuisines: ["Desserts", "Sweets"], image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 401, name: "Srivilliputhur Palkova (250g)", description: "The famous authentic local dairy sweet milk fudge from Srivilliputhur.", price: 100.00, image: "https://images.unsplash.com/photo-1605335967073-61fc0f8fa552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
        ]
    },
    {
        id: 5, name: "Amma Fast Food", rating: 4.2, time: "15-20 min", cuisines: ["Fast Food", "Chinese", "Snacks"], image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 501, name: "Chicken Fried Rice", description: "Wok-tossed rice with veggies, egg, and chicken chunks.", price: 120.00, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 502, name: "Egg Fried Rice", description: "Classic Indo-Chinese egg fried rice.", price: 100.00, image: "https://images.unsplash.com/photo-1623851509641-da832aa76e53?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 503, name: "Veg Fried Rice", description: "Vegetarian fried rice with cabbage, carrots, and beans.", price: 90.00, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 504, name: "Chicken Noodles", description: "Spicy chicken Hakka noodles.", price: 130.00, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 505, name: "Veg Noodles", description: "Thin noodles stir-fried with vegetables.", price: 90.00, image: "https://images.unsplash.com/photo-1552611052-33e04de081de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 506, name: "Chicken Manchurian", description: "Deep-fried chicken balls in soy and garlic based gravy.", price: 140.00, image: "https://images.unsplash.com/photo-1626082896492-766af4eb65ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 507, name: "Gobi Manchurian", description: "Crispy cauliflower florets tossed in sweet and tangy Chinese sauce.", price: 110.00, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 508, name: "Chilli Chicken", description: "Spicy South Indian style chilli chicken starter.", price: 150.00, image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 509, name: "Chicken 65", description: "Deep-fried spicy chicken marinated with robust spices.", price: 140.00, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 510, name: "Paneer Butter Masala", description: "Soft paneer cubes cooked in a rich, creamy tomato gravy.", price: 160.00, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
        ]
    },
    {
        id: 6, name: "Royal Bytes Burgers & Pizzas", rating: 4.3, time: "20-30 min", cuisines: ["Fast Food", "Burgers", "Pizza"], image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 601, name: "Grilled Chicken Burger", description: "Flame-grilled patty with melted cheddar and caramelized onions.", price: 99.00, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80" },
            { id: 602, name: "Pepperoni Feast Pizza", description: "Signature thin-crust pizza with extra cheese and Italian herbs.", price: 199.00, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80" },
            { id: 603, name: "Oreo Mud Shake", description: "Thick creamy shake blended with real Oreo chunks.", price: 129.00, image: "https://images.unsplash.com/photo-1572490122747-3968b75bb877?auto=format&fit=crop&w=800&q=80" }
        ]
    },
    {
        id: 7, name: "Summer Sips & Cool Drinks", rating: 4.7, time: "10-15 min", cuisines: ["Drinks", "Juices", "Desserts"], image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            // Fresh Juices
            { id: 701, name: "Fresh Watermelon Juice", description: "Chilled pure watermelon juice, no added sugar.", price: 60.00, image: "https://images.unsplash.com/photo-1513662241-11dd740ff384?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 702, name: "Lemon Mint Cooler", description: "Refreshing lemon juice crushed with fresh mint leaves.", price: 40.00, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 703, name: "Fresh Apple Juice", description: "Freshly pressed apple juice loaded with vitamins.", price: 80.00, image: "https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 704, name: "Orange Juice", description: "Freshly squeezed Valencia oranges.", price: 70.00, image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 705, name: "Muskmelon Juice", description: "Sweet and creamy muskmelon blended fresh.", price: 60.00, image: "https://images.unsplash.com/photo-1596796931758-c0b89aa6b1bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 706, name: "Sweet Lime (Sathukudi)", description: "Traditional sweet lime juice, great for health.", price: 65.00, image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            // Milkshakes
            { id: 707, name: "Classic Vanilla Shake", description: "Thick vanilla ice cream blended with milk.", price: 90.00, image: "https://images.unsplash.com/photo-1572490122747-3968b75bb877?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 708, name: "Chocolate Hazelnut Shake", description: "Rich chocolate blended with hazelnut spread.", price: 110.00, image: "https://images.unsplash.com/photo-1571115177098-24eb539f37bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 709, name: "Strawberry Shake", description: "Blended with fresh strawberries and ice cream.", price: 100.00, image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 710, name: "Mango Milkshake", description: "Seasonal fresh Alphonso mangoes chilled with milk.", price: 120.00, image: "https://images.unsplash.com/photo-1546173159-315724a31696?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 711, name: "Oreo Mud Shake", description: "Thick cookies and cream shake with chocolate drizzle.", price: 130.00, image: "https://images.unsplash.com/photo-1626082896492-766af4eb65ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            // Mocktails & Chillers
            { id: 712, name: "Virgin Mojito", description: "Classic mocktail with mint, lime, and soda.", price: 80.00, image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 713, name: "Blue Lagoon", description: "Tropical blue curacao syrup mixed with lemon and soda.", price: 90.00, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 714, name: "Green Apple Fizz", description: "Crisp green apple flavor in a sparkling cooler.", price: 85.00, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 715, name: "Sunrise Peach", description: "Peach flavored iced beverage.", price: 95.00, image: "https://images.unsplash.com/photo-1596796931758-c0b89aa6b1bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            // traditional / sodas
            { id: 716, name: "Rose Milk", description: "Classic South Indian iced milk beverage flavored with sweet rose syrup.", price: 40.00, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 717, name: "Badam Milk (Cold)", description: "Chilled milk packed with almonds and saffron.", price: 60.00, image: "https://images.unsplash.com/photo-1571115177098-24eb539f37bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 718, name: "Jigarthanda", description: "Madurai special cold beverage famous for its unique rich taste.", price: 80.00, image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 719, name: "Nannari Sarbath", description: "Traditional cooling drink made from Sarsaparilla root.", price: 30.00, image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
            { id: 720, name: "Fresh Lemon Soda", description: "Sparkling soda with freshly squeezed lemon - Sweet or Salt.", price: 35.00, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
        ]
    }
];

window.categoriesData = [
    { id: "southindian", name: "South Indian", icon: "🍛" },
    { id: "biryani", name: "Biryani", icon: "🍗" },
    { id: "fastfood", name: "Fast Food", icon: "🍜" },
    { id: "snacks", name: "Snacks", icon: "🥟" },
    { id: "desserts", name: "Desserts", icon: "🍦" },
    { id: "drinks", name: "Drinks", icon: "☕" }
];

// Global Cart State
window.cart = [];
window.addToCart = function(itemId, restaurantId) {
    const restaurant = window.restaurantsData.find(r => r.id === restaurantId);
    if (!restaurant) return;
    const item = restaurant.menu.find(m => m.id === itemId);
    if (!item) return;

    const existingItem = window.cart.find(i => i.id === itemId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        window.cart.push({ ...item, quantity: 1, restaurantName: restaurant.name, restaurantId: restaurant.id });
    }
    window.updateCartBadge();
    
    // Only re-render if we are in the cart view to avoid flickering in other views
    if(window.location.hash === '#/cart') {
        router();
    } else {
        // Optional visual feedback for ADD button
        const badge = document.getElementById('cart-badge');
        badge.style.transform = 'scale(1.2)';
        setTimeout(() => badge.style.transform = 'scale(1)', 200);
    }
};

window.removeFromCart = function(itemId) {
    const index = window.cart.findIndex(i => i.id === itemId);
    if (index !== -1) {
        if (window.cart[index].quantity > 1) {
            window.cart[index].quantity -= 1;
        } else {
            window.cart.splice(index, 1);
        }
    }
    window.updateCartBadge();
    if(window.location.hash === '#/cart') {
        router(); // re-render cart
    }
};

window.updateCartBadge = function() {
    const badge = document.getElementById('cart-badge');
    const totalItems = window.cart.reduce((sum, item) => sum + item.quantity, 0);
    if (totalItems > 0) {
        badge.style.display = 'flex';
        badge.textContent = totalItems;
    } else {
        badge.style.display = 'none';
        badge.textContent = '0';
    }
};

window.processPayment = function(method) {
    if (window.cart.length === 0) return;
    
    // Check for user
    if (!window.auth.isAuthenticated() || window.auth.getRole() !== 'customer') {
        alert("Please login as a customer to place an order.");
        const modal = document.getElementById('payment-modal');
        if (modal) modal.remove();
        window.location.hash = '#/login-customer';
        return;
    }

    const subtotal = window.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = (subtotal + (subtotal * 0.05) + 2.99).toFixed(2);

    const orderData = {
        customer: {
            name: window.auth.currentUser.name,
            phone: window.auth.currentUser.phone,
            email: window.auth.currentUser.email,
            address: window.auth.currentUser.address
        },
        items: [...window.cart],
        total: total,
        paymentMethod: method
    };

    const newOrder = window.auth.addOrder(orderData);
    
    // UI Cleanup
    const modal = document.getElementById('payment-modal');
    if (modal) modal.remove();

    if (typeof window.showOrderSuccess === 'function') {
        window.showOrderSuccess(method, newOrder.id);
    } else {
        alert(`Order Placed! ID: ${newOrder.id}`);
        window.cart = [];
        window.updateCartBadge();
        window.location.hash = `#/track-order?id=${newOrder.id}`;
    }
};

window.showNotifications = function() {
    alert("You have 1 new offer: 50% OFF on Madurai Biriyani Cafe! Use code LOCAL50.");
};
