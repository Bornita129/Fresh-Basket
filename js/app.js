
var DELIVERY_FEE = 60;
var FREE_ABOVE = 1000;
var MAX_QTY = 20;



function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
}

function money(n) {
    return '৳ ' + Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 });
}

function load(key, fallback) {
    try {
        var v = localStorage.getItem(key);
        return v ? JSON.parse(v) : fallback;
    } catch (e) {
        return fallback;
    }
}

function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

function param(name) {
    return new URLSearchParams(window.location.search).get(name);
}

function findProduct(id) {
    return PRODUCTS.find(function (p) { return p.id === Number(id); });
}

function goTo(url) {
    window.location.href = url;
}


function safeNext(url, fallback) {
    return /^[a-z]+\.html(\?[a-zA-Z0-9=&_%.\-]*)?$/.test(url || '') ? url : fallback;
}

function currentPage() {
    var file = window.location.pathname.split('/').pop() || 'index.html';
    return file + window.location.search;
}



function flash(text, type) {
    var list = [];
    try { list = JSON.parse(sessionStorage.getItem('fb_flash') || '[]'); } catch (e) {}
    list.push({ text: text, type: type || 'success' });
    try { sessionStorage.setItem('fb_flash', JSON.stringify(list)); } catch (e) {}
}

function flashHtml() {
    var list = [];
    try {
        list = JSON.parse(sessionStorage.getItem('fb_flash') || '[]');
        sessionStorage.removeItem('fb_flash');
    } catch (e) {}
    return list.map(function (f) {
        return '<div class="alert ' + esc(f.type) + '">' + esc(f.text) + '</div>';
    }).join('');
}



function getUsers() { return load('fb_users', []); }

function currentUser() {
    var email = load('fb_session', null);
    if (!email) return null;
    return getUsers().find(function (u) { return u.email === email; }) || null;
}


function hashPassword(pw) {
    if (window.crypto && window.crypto.subtle) {
        var data = new TextEncoder().encode('freshbasket:' + pw);
        return window.crypto.subtle.digest('SHA-256', data).then(function (buf) {
            return Array.prototype.map.call(new Uint8Array(buf), function (b) {
                return ('0' + b.toString(16)).slice(-2);
            }).join('');
        });
    }
    var h = 5381;
    for (var i = 0; i < pw.length; i++) h = ((h << 5) + h + pw.charCodeAt(i)) | 0;
    return Promise.resolve('x' + h);
}

function logout() {
    localStorage.removeItem('fb_session');
    flash('You have been logged out.');
    goTo('index.html');
}

function requireLogin() {
    if (!currentUser()) {
        flash('Please log in first.', 'error');
        goTo('login.html?next=' + encodeURIComponent(currentPage()));
        return false;
    }
    return true;
}



function cartKey() {
    var u = currentUser();
    return u ? 'fb_cart_' + u.email : null;
}

function getCart() {
    var key = cartKey();
    return key ? load(key, {}) : {};
}

function saveCart(cart) {
    var key = cartKey();
    if (key) save(key, cart);
}

function cartCount() {
    var cart = getCart(), n = 0;
    Object.keys(cart).forEach(function (id) { n += cart[id]; });
    return n;
}

function addToCart(productId, qty) {
    if (!currentUser()) {
        flash('Please log in to use the cart.', 'error');
        goTo('login.html?next=' + encodeURIComponent(currentPage()));
        return false;
    }
    var p = findProduct(productId);
    if (!p) return false;
    var cart = getCart();
    qty = Math.max(1, Math.min(MAX_QTY, parseInt(qty, 10) || 1));
    cart[p.id] = Math.min((cart[p.id] || 0) + qty, MAX_QTY);
    saveCart(cart);
    return true;
}

function deliveryFor(subtotal) {
    if (subtotal <= 0) return 0;
    return subtotal >= FREE_ABOVE ? 0 : DELIVERY_FEE;
}
function cartDetails() {
    var cart = getCart();
    var lines = [], subtotal = 0;
    Object.keys(cart).forEach(function (id) {
        var p = findProduct(id);
        if (p) {
            lines.push({ product: p, qty: cart[id] });
            subtotal += p.price * cart[id];
        }
    });
    var delivery = deliveryFor(subtotal);
    return { lines: lines, subtotal: subtotal, delivery: delivery, total: subtotal + delivery };
}

function renderHeader() {
    var page = document.body.dataset.page;
    var user = currentUser();
    var active = function (names) { return names.indexOf(page) !== -1 ? 'active' : ''; };

    var right;
    if (user) {
        right = '<a href="orders.html" class="' + active(['orders']) + '">' + esc(user.name.split(' ')[0]) + '</a>' +
                '<button type="button" class="link-btn" id="logoutBtn">Logout</button>';
    } else {
        right = '<a href="login.html" class="' + active(['login']) + '">Login</a>' +
                '<a href="register.html" class="btn btn-small">Sign up</a>';
    }

    document.getElementById('site-header').innerHTML =
        '<header class="site-header"><div class="container header-inner">' +
        '<a href="index.html" class="logo">Fresh<span>Basket</span></a>' +
        '<button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">Menu</button>' +
        '<nav id="mainNav" class="main-nav">' +
        '<a href="index.html" class="' + active(['index']) + '">Home</a>' +
        '<a href="products.html" class="' + active(['products']) + '">Groceries</a>' +
        '<a href="recipes.html" class="' + active(['recipes', 'recipe']) + '">Meal Prep</a>' +
        '<a href="index.html#how">How it works</a>' +
        '<a href="index.html#contact">Contact</a>' +
        '</nav>' +
        '<div class="header-right">' +
        '<a href="cart.html" class="cart-link ' + active(['cart']) + '">Cart <span class="badge">' + cartCount() + '</span></a>' +
        right +
        '</div></div></header>';

    var menuBtn = document.getElementById('menuBtn');
    var nav = document.getElementById('mainNav');
    menuBtn.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', logout);
}

function renderFooter() {
    document.getElementById('site-footer').innerHTML =
        '<footer class="site-footer" id="contact"><div class="container footer-grid">' +
        '<div><h3>FreshBasket</h3><p>Groceries and simple meal kits in one place. Course project for CSE 3210, Varendra University.</p></div>' +
        '<div><h3>Pages</h3><p><a href="products.html">Groceries</a></p><p><a href="recipes.html">Meal Prep</a></p><p><a href="cart.html">Cart</a></p></div>' +
        '<div><h3>Note</h3><p>This is the online demo version. Accounts, cart and orders are saved only in your own browser. Prices are sample values and no real payment or delivery happens.</p></div>' +
        '</div><div class="copyright">&copy; ' + new Date().getFullYear() + ' FreshBasket. Department of CSE, Varendra University.</div></footer>';
}


function productCard(p) {
    return '<div class="card product-card">' +
        '<img src="images/products/' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" onerror="this.onerror=null;this.src=\'images/placeholder.svg\'">' +
        '<div class="card-body"><h3>' + esc(p.name) + '</h3>' +
        '<p class="muted">' + esc(p.unit) + '</p>' +
        '<p class="price">' + money(p.price) + '</p>' +
        '<div class="add-form">' +
        '<input type="number" value="1" min="1" max="' + MAX_QTY + '" aria-label="Quantity of ' + esc(p.name) + '">' +
        '<button type="button" class="btn btn-small" data-add="' + p.id + '">Add to cart</button>' +
        '</div></div></div>';
}

function recipeTotal(r) {
    var total = 0;
    r.ings.forEach(function (i) { total += findProduct(i.pid).price * i.qty; });
    return total;
}

function recipeCard(r, full) {
    return '<a class="card recipe-card" href="recipe.html?id=' + r.id + '">' +
        '<img src="images/recipes/' + esc(r.image) + '" alt="' + esc(r.title) + '" loading="lazy" onerror="this.onerror=null;this.src=\'images/placeholder.svg\'">' +
        '<div class="card-body"><h3>' + esc(r.title) + '</h3>' +
        (full ? '<p class="muted">' + esc(r.desc) + '</p><p class="meta">' + r.time + ' min &nbsp;|&nbsp; serves ' + r.servings + ' &nbsp;|&nbsp; ' + esc(r.level) + '</p>' +
                '<p class="price">' + r.ings.length + ' items, ' + money(recipeTotal(r)) + '</p>'
              : '<p class="muted">' + r.time + ' min, serves ' + r.servings + '</p><p class="price">All ingredients: ' + money(recipeTotal(r)) + '</p>') +
        '</div></a>';
}

var pages = {};

pages.index = function (app) {
    var cats = CATEGORIES.map(function (c) {
        var n = PRODUCTS.filter(function (p) { return p.cat === c.id; }).length;
        return '<a class="cat-card" href="products.html?cat=' + c.id + '"><img class="cat-icon" src="images/products/' + esc(c.icon) + '" alt="' + esc(c.name) + '">' +
               '<strong>' + esc(c.name) + '</strong><small>' + n + ' products</small></a>';
    }).join('');

    app.innerHTML += '' +
    '<section class="hero"><div class="hero-text">' +
    '<h1>Get every grocery item in one place.</h1>' +
    '<p>Choose everyday groceries or choose a recipe and see each ingredient with its picture and price before you buy.</p>' +
    '<form action="products.html" method="get" class="search-form">' +
    '<input type="text" name="q" placeholder="Search for rice, egg, chicken..." aria-label="Search products">' +
    '<button type="submit" class="btn">Search</button></form>' +
    '<p class="hero-links"><a href="recipes.html">See all meal prep recipes</a></p></div>' +
   <span><img src="images/products/miniket-rice.jpg" alt=""></span><span><img src="images/products/banana.jpg" alt=""></span><span><img src="images/products/onion.jpg" alt=""></span></div></section>' +
   '<div class="hero-pics" aria-hidden="true"><span><img src="images/products/Tomato.jpg" alt=""></span><span><img src="images/products/Egg.jpg" alt=""></span><span><img src="images/products/Carrot.jpg" alt=""></span><span><img src="images/products/Miniket-Rice.jpg" alt=""></span><span><img src="images/products/Banana.jpg" alt=""></span><span><img src="images/products/Onion.jpg" alt=""></span></div></section>' +
    '<section id="categories"><h2>Shop by category</h2><div class="cat-grid">' + cats + '</div></section>' +

    '<section id="recipes"><div class="section-head"><h2>Meal prep</h2><a href="recipes.html">View all recipes</a></div>' +
    '<div class="card-grid">' + RECIPES.slice(0, 4).map(function (r) { return recipeCard(r, false); }).join('') + '</div></section>' +

    '<section id="popular"><div class="section-head"><h2>Popular groceries</h2><a href="products.html">View all</a></div>' +
    '<div class="card-grid">' + PRODUCTS.slice(0, 8).map(productCard).join('') + '</div></section>' +

    '<section id="how" class="how"><h2>How it works</h2><div class="how-grid">' +
    '<div><h3>1. Choose</h3><p>Select the grocery item or pick a recipe from Meal Prep.</p></div>' +
    '<div><h3>2. Check the price</h3><p>Every ingredient shows its picture, amount and price. Check the price before buying..</p></div>' +
    '<div><h3>3. Order</h3><p>Add to cart, enter your address and place the order. Payment is cash on delivery only. (You must have an account to purchase from FreshBasket.).</p></div>' +
    '</div></section>';
};

pages.products = function (app) {
    var cat = parseInt(param('cat'), 10) || 0;
    var q = (param('q') || '').trim();
    var sort = param('sort') || 'name';

    var list = PRODUCTS.filter(function (p) {
        if (cat && p.cat !== cat) return false;
        if (q && p.name.toLowerCase().indexOf(q.toLowerCase()) === -1) return false;
        return true;
    });
    list.sort(function (a, b) {
        if (sort === 'low') return a.price - b.price;
        if (sort === 'high') return b.price - a.price;
        return a.name.localeCompare(b.name);
    });

    var options = '<option value="0">All categories</option>' + CATEGORIES.map(function (c) {
        return '<option value="' + c.id + '"' + (c.id === cat ? ' selected' : '') + '>' + esc(c.name) + '</option>';
    }).join('');
    var chips = '<a href="products.html" class="chip ' + (cat === 0 ? 'on' : '') + '">All</a>' + CATEGORIES.map(function (c) {
        return '<a href="products.html?cat=' + c.id + '" class="chip ' + (cat === c.id ? 'on' : '') + '">' + esc(c.name) + '</a>';
    }).join('');

    app.innerHTML += '<h1>Groceries</h1>' +
    '<form method="get" class="filter-bar">' +
    '<input type="text" name="q" value="' + esc(q) + '" placeholder="Search products" aria-label="Search products">' +
    '<select name="cat" aria-label="Category">' + options + '</select>' +
    '<select name="sort" aria-label="Sort by">' +
    '<option value="name"' + (sort === 'name' ? ' selected' : '') + '>Name</option>' +
    '<option value="low"' + (sort === 'low' ? ' selected' : '') + '>Price: low to high</option>' +
    '<option value="high"' + (sort === 'high' ? ' selected' : '') + '>Price: high to low</option></select>' +
    '<button type="submit" class="btn">Apply</button></form>' +
    '<div class="chips">' + chips + '</div>' +
    (list.length === 0
        ? '<p class="empty">No products found. Try a different word or <a href="products.html">see all groceries</a>.</p>'
        : '<p class="muted">' + list.length + ' products</p><div class="card-grid">' + list.map(productCard).join('') + '</div>');
};

pages.recipes = function (app) {
    var sorted = RECIPES.slice().sort(function (a, b) { return a.title.localeCompare(b.title); });
    app.innerHTML += '<h1>Meal prep</h1>' +
        '<p class="muted">Choose a meal to see every ingredient with its price. You can add all of them to your cart in one click.</p>' +
        '<div class="card-grid">' + sorted.map(function (r) { return recipeCard(r, true); }).join('') + '</div>';
};

pages.recipe = function (app) {
    var r = RECIPES.find(function (x) { return x.id === parseInt(param('id'), 10); });
    if (!r) {
        app.innerHTML += '<p class="empty">This recipe was not found. <a href="recipes.html">Back to all recipes</a></p>';
        return;
    }

    var rows = r.ings.map(function (i) {
        var p = findProduct(i.pid);
        var line = p.price * i.qty;
        return '<tr><td><input type="checkbox" value="' + p.id + '" data-line="' + line + '" checked aria-label="Add ' + esc(p.name) + '"></td>' +
            '<td class="ing-name"><img src="images/products/' + esc(p.image) + '" alt="' + esc(p.name) + '" onerror="this.onerror=null;this.src=\'images/placeholder.svg\'">' + esc(p.name) + '</td>' +
            '<td>' + esc(i.amount) + '</td><td>' + esc(p.unit) + '</td><td>' + money(p.price) + '</td><td>' + i.qty + '</td><td>' + money(line) + '</td></tr>';
    }).join('');

    var total = recipeTotal(r);
    document.title = r.title + ' | FreshBasket';

    app.innerHTML += '<p class="crumbs"><a href="recipes.html">Meal prep</a> / ' + esc(r.title) + '</p>' +
    '<div class="recipe-top"><img src="images/recipes/' + esc(r.image) + '" alt="' + esc(r.title) + '" onerror="this.onerror=null;this.src=\'images/placeholder.svg\'"><div>' +
    '<h1>' + esc(r.title) + '</h1><p>' + esc(r.desc) + '</p>' +
    '<p class="meta">' + r.time + ' minutes &nbsp;|&nbsp; serves ' + r.servings + ' &nbsp;|&nbsp; ' + esc(r.level) + '</p>' +
    '<p class="big-price">Full ingredient cost: ' + money(total) + '</p></div></div>' +
    '<h2>Ingredients</h2><p class="muted">Untick anything you already have at home. The total below updates as you tick.</p>' +
    '<div class="table-wrap"><table class="table"><thead><tr><th></th><th>Ingredient</th><th>Needed in recipe</th><th>Pack</th><th>Price</th><th>Qty</th><th>Subtotal</th></tr></thead>' +
    '<tbody id="ingRows">' + rows + '</tbody>' +
    '<tfoot><tr><td colspan="6" class="right"><strong>Selected total</strong></td><td><strong id="selectedTotal">' + money(total) + '</strong></td></tr></tfoot></table></div>' +
    '<button type="button" class="btn" id="addSelected">Add selected to cart</button>' +
    '<h2>Method</h2><ol class="steps">' + r.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>';

    var boxes = document.querySelectorAll('#ingRows input[type="checkbox"]');
    function updateTotal() {
        var sum = 0;
        boxes.forEach(function (b) { if (b.checked) sum += parseFloat(b.dataset.line); });
        document.getElementById('selectedTotal').textContent = money(sum);
    }
    boxes.forEach(function (b) { b.addEventListener('change', updateTotal); });

    document.getElementById('addSelected').addEventListener('click', function () {
        var chosen = [];
        boxes.forEach(function (b) { if (b.checked) chosen.push(parseInt(b.value, 10)); });
        if (chosen.length === 0) {
            flash('Tick at least one ingredient to add.', 'error');
            goTo(currentPage());
            return;
        }
        if (!currentUser()) {
            flash('Please log in to use the cart.', 'error');
            goTo('login.html?next=' + encodeURIComponent(currentPage()));
            return;
        }
        
        r.ings.forEach(function (i) {
            if (chosen.indexOf(i.pid) !== -1) addToCart(i.pid, i.qty);
        });
        flash(chosen.length + ' ingredient(s) added to your cart.');
        goTo(currentPage());
    });
};

pages.cart = function (app) {
    if (!requireLogin()) return;
    var c = cartDetails();

    if (c.lines.length === 0) {
        app.innerHTML += '<h1>Your cart</h1><p class="empty">Your cart is empty. <a href="products.html">Browse groceries</a> or <a href="recipes.html">pick a recipe</a>.</p>';
        return;
    }

    var rows = c.lines.map(function (l) {
        var p = l.product;
        return '<tr><td class="ing-name"><img src="images/products/' + esc(p.image) + '" alt="' + esc(p.name) + '" onerror="this.onerror=null;this.src=\'images/placeholder.svg\'">' + esc(p.name) + '</td>' +
            '<td>' + esc(p.unit) + '</td><td>' + money(p.price) + '</td>' +
            '<td><input type="number" class="qty-input" data-qty="' + p.id + '" value="' + l.qty + '" min="0" max="' + MAX_QTY + '" aria-label="Quantity of ' + esc(p.name) + '"></td>' +
            '<td>' + money(p.price * l.qty) + '</td>' +
            '<td><button type="button" class="link-btn danger" data-remove="' + p.id + '">Remove</button></td></tr>';
    }).join('');

    app.innerHTML += '<h1>Your cart</h1>' +
    '<div class="table-wrap"><table class="table"><thead><tr><th>Product</th><th>Pack</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<button type="button" class="btn btn-outline" id="updateCart">Update quantities</button>' +
    '<div class="summary"><h2>Order summary</h2>' +
    '<p><span>Subtotal</span> <span>' + money(c.subtotal) + '</span></p>' +
    '<p><span>Delivery</span> <span>' + (c.delivery === 0 ? 'Free' : money(c.delivery)) + '</span></p>' +
    (c.delivery > 0 ? '<p class="muted small">Free delivery on orders of ' + money(FREE_ABOVE) + ' or more. Add ' + money(FREE_ABOVE - c.subtotal) + ' more to get it.</p>' : '') +
    '<p class="grand"><span>Total</span> <span>' + money(c.total) + '</span></p>' +
    '<a href="checkout.html" class="btn btn-block">Go to checkout</a></div>';

    document.getElementById('updateCart').addEventListener('click', function () {
        var cart = getCart();
        document.querySelectorAll('[data-qty]').forEach(function (inp) {
            var id = inp.dataset.qty, q = parseInt(inp.value, 10) || 0;
            if (q <= 0) delete cart[id];
            else cart[id] = Math.min(q, MAX_QTY);
        });
        saveCart(cart);
        flash('Cart updated.');
        goTo('cart.html');
    });
    document.querySelectorAll('[data-remove]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var cart = getCart();
            delete cart[btn.dataset.remove];
            saveCart(cart);
            flash('Item removed.');
            goTo('cart.html');
        });
    });
};

pages.register = function (app) {
    if (currentUser()) { goTo('index.html'); return; }
    app.innerHTML += '<div class="form-box"><h1>Create an account</h1><div id="errors"></div>' +
    '<form id="regForm" novalidate>' +
    '<label for="name">Full name</label><input type="text" id="name" required>' +
    '<label for="email">Email</label><input type="email" id="email" required>' +
    '<label for="phone">Mobile number</label><input type="text" id="phone" placeholder="01XXXXXXXXX" required>' +
    '<label for="password">Password</label><input type="password" id="password" required>' +
    '<label for="confirm">Confirm password</label><input type="password" id="confirm" required>' +
    '<button type="submit" class="btn btn-block">Sign up</button></form>' +
    '<p class="muted">Already have an account? <a href="login.html">Log in</a></p></div>';

    document.getElementById('regForm').addEventListener('submit', function (ev) {
        ev.preventDefault();
        var name = document.getElementById('name').value.trim();
        var email = document.getElementById('email').value.trim().toLowerCase();
        var phone = document.getElementById('phone').value.trim();
        var pw = document.getElementById('password').value;
        var confirm = document.getElementById('confirm').value;
        var errors = [];

        if (name.length < 2) errors.push('Enter your full name.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Enter a valid email address.');
        if (!/^01[3-9][0-9]{8}$/.test(phone)) errors.push('Enter a valid Bangladeshi mobile number, like 01712345678.');
        if (pw.length < 6) errors.push('Password must be at least 6 characters.');
        if (pw !== confirm) errors.push('Passwords do not match.');
        if (errors.length === 0 && getUsers().some(function (u) { return u.email === email; })) {
            errors.push('This email is already registered. Try logging in.');
        }

        if (errors.length) {
            document.getElementById('errors').innerHTML = errors.map(function (m) { return '<div class="alert error">' + esc(m) + '</div>'; }).join('');
            return;
        }
        hashPassword(pw).then(function (hash) {
            var users = getUsers();
            users.push({ name: name, email: email, phone: phone, password: hash });
            save('fb_users', users);
            save('fb_session', email);
            flash('Welcome to FreshBasket, ' + name + '!');
            goTo('index.html');
        });
    });
};

pages.login = function (app) {
    if (currentUser()) { goTo('index.html'); return; }
    var next = safeNext(param('next'), 'index.html');
    app.innerHTML += '<div class="form-box"><h1>Log in</h1><div id="errors"></div>' +
    '<form id="loginForm">' +
    '<label for="email">Email</label><input type="email" id="email" required>' +
    '<label for="password">Password</label><input type="password" id="password" required>' +
    '<button type="submit" class="btn btn-block">Log in</button></form>' +
    '<p class="muted">New here? <a href="register.html">Create an account</a></p></div>';

    document.getElementById('loginForm').addEventListener('submit', function (ev) {
        ev.preventDefault();
        var email = document.getElementById('email').value.trim().toLowerCase();
        var pw = document.getElementById('password').value;
        hashPassword(pw).then(function (hash) {
            var user = getUsers().find(function (u) { return u.email === email && u.password === hash; });
            if (user) {
                save('fb_session', user.email);
                goTo(next);
            } else {
                document.getElementById('errors').innerHTML = '<div class="alert error">Email or password is wrong.</div>';
            }
        });
    });
};

pages.checkout = function (app) {
    if (!requireLogin()) return;
    var c = cartDetails();
    if (c.lines.length === 0) {
        flash('Your cart is empty.', 'error');
        goTo('cart.html');
        return;
    }
    var user = currentUser();

    var summary = c.lines.map(function (l) {
        return '<p><span>' + esc(l.product.name) + ' x ' + l.qty + '</span> <span>' + money(l.product.price * l.qty) + '</span></p>';
    }).join('');

    app.innerHTML += '<h1>Checkout</h1><div class="checkout-grid">' +
    '<div class="form-box wide"><h2>Delivery details</h2><div id="errors"></div>' +
    '<form id="orderForm" novalidate>' +
    '<label for="full_name">Full name</label><input type="text" id="full_name" value="' + esc(user.name) + '" required>' +
    '<label for="phone">Mobile number</label><input type="text" id="phone" value="' + esc(user.phone) + '" required>' +
    '<label for="address">Delivery address</label><textarea id="address" rows="3" required></textarea>' +
    '<label for="note">Note for delivery (optional)</label><input type="text" id="note">' +
    '<p class="pay-box"><strong>Payment:</strong> Cash on delivery. This is a prototype, so no real payment is taken.</p>' +
    '<button type="submit" class="btn btn-block">Place order</button></form></div>' +
    '<div class="summary"><h2>Your order</h2>' + summary + '<hr>' +
    '<p><span>Subtotal</span> <span>' + money(c.subtotal) + '</span></p>' +
    '<p><span>Delivery</span> <span>' + (c.delivery === 0 ? 'Free' : money(c.delivery)) + '</span></p>' +
    '<p class="grand"><span>Total</span> <span>' + money(c.total) + '</span></p>' +
    '<p><a href="cart.html">Edit cart</a></p></div></div>';

    document.getElementById('orderForm').addEventListener('submit', function (ev) {
        ev.preventDefault();
        var name = document.getElementById('full_name').value.trim();
        var phone = document.getElementById('phone').value.trim();
        var address = document.getElementById('address').value.trim();
        var note = document.getElementById('note').value.trim();
        var errors = [];

        if (name.length < 2) errors.push('Enter your name.');
        if (!/^01[3-9][0-9]{8}$/.test(phone)) errors.push('Enter a valid mobile number, like 01712345678.');
        if (address.length < 10) errors.push('Enter your full delivery address (at least 10 characters).');
        if (address.length > 255 || note.length > 255) errors.push('Address and note must be under 255 characters.');
        if (errors.length) {
            document.getElementById('errors').innerHTML = errors.map(function (m) { return '<div class="alert error">' + esc(m) + '</div>'; }).join('');
            return;
        }

        
        var cd = cartDetails();
        var seq = load('fb_order_seq', 0) + 1;
        var orders = load('fb_orders', []);
        orders.push({
            id: seq,
            email: user.email,
            name: name, phone: phone, address: address, note: note,
            items: cd.lines.map(function (l) { return { name: l.product.name, price: l.product.price, qty: l.qty }; }),
            subtotal: cd.subtotal, delivery: cd.delivery, total: cd.total,
            status: 'Pending',
            date: new Date().toISOString()
        });
        save('fb_orders', orders);
        save('fb_order_seq', seq);
        saveCart({});
        goTo('orders.html?new=' + seq);
    });
};

pages.orders = function (app) {
    if (!requireLogin()) return;
    var user = currentUser();
    var newId = parseInt(param('new'), 10) || 0;
    var mine = load('fb_orders', []).filter(function (o) { return o.email === user.email; }).reverse();

    var html = '';
    if (newId && mine.some(function (o) { return o.id === newId; })) {
        html += '<div class="alert success"><strong>Thank you, your order #' + newId + ' is placed.</strong> You will pay cash on delivery.</div>';
    }
    html += '<h1>My orders</h1>';

    if (mine.length === 0) {
        html += '<p class="empty">You have not placed any order yet. <a href="products.html">Start shopping</a></p>';
    }

    mine.forEach(function (o) {
        var d = new Date(o.date);
        html += '<div class="order-box"><div class="order-head"><strong>Order #' + o.id + '</strong>' +
            '<span>' + esc(d.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })) + '</span>' +
            '<span class="status">' + esc(o.status) + '</span><strong>' + money(o.total) + '</strong></div><ul>' +
            o.items.map(function (it) {
                return '<li>' + esc(it.name) + ' x ' + it.qty + ' <span class="muted">(' + money(it.price * it.qty) + ')</span></li>';
            }).join('') + '</ul>' +
            '<p class="muted small">Deliver to: ' + esc(o.name) + ', ' + esc(o.phone) + ', ' + esc(o.address) + '</p>' +
            '<p class="muted small">Subtotal ' + money(o.subtotal) + ', delivery ' + (o.delivery === 0 ? 'free' : money(o.delivery)) + '</p>' +
            (o.status === 'Pending' ? '<button type="button" class="link-btn danger" data-cancel="' + o.id + '">Cancel order</button>' : '') +
            '</div>';
    });
    app.innerHTML += html;

    document.querySelectorAll('[data-cancel]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            if (!window.confirm('Cancel this order?')) return;
            var id = parseInt(btn.dataset.cancel, 10);
            var orders = load('fb_orders', []);
            orders.forEach(function (o) {
                if (o.id === id && o.email === user.email && o.status === 'Pending') o.status = 'Cancelled';
            });
            save('fb_orders', orders);
            flash('Order #' + id + ' was cancelled.');
            goTo('orders.html');
        });
    });
};



document.addEventListener('DOMContentLoaded', function () {
    renderHeader();
    renderFooter();
    var app = document.getElementById('app');
    app.innerHTML = flashHtml();
    var page = document.body.dataset.page;
    if (pages[page]) pages[page](app);
});
document.addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-add]');
    if (!btn) return;
    var qtyInput = btn.parentNode.querySelector('input[type="number"]');
    var p = findProduct(btn.dataset.add);
    if (addToCart(btn.dataset.add, qtyInput ? qtyInput.value : 1)) {
        flash(p.name + ' added to cart.');
        goTo(currentPage());
    }
});
