
const whatsappNumber = "218944969802";

// ===== Supabase =====
const SUPABASE_URL = "https://uaxrrfennnmwmvddwvvv.supabase.co";
const SUPABASE_KEY = "sb_publishable_53WV5radGzZF13GxPO4-Sg_1GuFtP4R";

// المنتج المختار
let selectedProduct = "";

// حالة الطلب
let selectedPrice = 0;
let selectedCity = "";
let selectedDelivery = 0;

// المدن وأسعار التوصيل (د.ل)
const CITIES = [
    ["بنغازي", 25], ["اجدابيا", 25], ["توكرة", 35], ["المرج", 35], ["الابيار", 35],
    ["البيضاء", 35], ["قمينس", 35], ["سلوق", 35], ["شحات", 35], ["سوسة", 35],
    ["القبة", 35], ["طبرق", 35], ["درنة", 40], ["اساعد", 50], ["سبها", 30],
    ["مزدة", 30], ["الشويرف", 30], ["القريات", 30], ["براك الشاطئ", 35], ["اوباري", 45],
    ["ام الارانب", 45], ["وادي عتبة", 45], ["مرزق", 45], ["تراغن", 45], ["القطرون", 45],
    ["غات", 50], ["غدامس", 40], ["سيناون", 40], ["الشـواء", 40], ["أوال", 40],
    ["طرابلس", 15], ["مصراتة", 25], ["غريان", 25], ["الأصابعة", 35], ["الرابطة", 35],
    ["القواويش", 35], ["العوينية", 35], ["الناعلة - يفرن", 35], ["الرياينة", 35], ["الرجبان", 35],
    ["الرتـبان", 35], ["الرحيبات", 35], ["جادو", 35], ["كاباو", 35], ["تيجي", 35],
    ["بدر", 35], ["الجوش", 35], ["ترهونة", 25], ["بني وليد", 25], ["وادي بي", 20],
    ["السبيعة", 20], ["سوق الخميس مسيحل", 20], ["الماية", 20],
    ["الزاوية", 20], ["المطرد", 20], ["صرمان", 20], ["صبراتة", 20], ["زوارة", 30],
    ["العجيلات", 30], ["الجميل", 30], ["زلطن", 30], ["رأس جدير", 40],
    ["هراوة", 30], ["بن جواد", 30], ["النوفلية", 30], ["رأس لانوف", 30],
    ["البريقة", 30], ["العقيلة", 30], ["سرت", 30], ["سوكنة", 30], ["ودان", 30],
    ["الجفرة", 30], ["زلة", 40]
];

// مناطق المدن الكبرى (اختيار المنطقة إجباري)
const AREAS = {
    "طرابلس": { price: 15, list: ["طرابلس المركز", "المدينة القديمة", "باب البحر", "ميدان الشهداء", "الظهرة", "بن عاشور", "زاوية الدهماني", "فشلوم", "النوفليين", "الصريم", "المنصورة", "أبو مليانة", "المنشية", "عين الدوارة", "بلخير", "وسعاية أبو ديري", "سوق الجمعة", "تاجوراء", "عين زارة", "الفرناج", "الشوك", "السبعة", "خلة الفرجان", "صلاح الدين", "الهضبة الخضراء", "أبو سليم", "باب بن غشير", "حي دمشق", "طريق المطار", "السراج", "قرقارش", "حي الأندلس", "غوط الشعال", "المدينة السياحية", "قرجي", "الدريبي", "الحي الصناعي", "الحي الإسلامي", "الكرامة", "جنزور", "السواني", "الكريمية", "النجيلة", "قصر بن غشير", "سيدي السايح", "عرادة", "زناتة", "السياحية", "حي المهندسين", "الحي الجامعي", "شارع الشط", "شارع ميزران"] },
    "بنغازي": { price: 25, list: ["بنغازي المركز", "وسط البلاد", "الصابري", "سيدي حسين", "سيدي عبيد", "رأس عبيدة", "الكيش", "البركة", "السلماني", "السلماني الشرقي", "السلماني الغربي", "بنغازي الجديدة", "الحدائق", "الهواري", "الليثي", "حي المختار", "شهداء السلاوي", "العروبة", "الكويفية", "الفويهات", "قاريونس", "القوارشة", "بوعطني", "أبو فاخرة", "بنينا", "سيدي خليفة", "سيدي فرج", "بلعون", "قنفودة", "بوصنيب", "بودريسة", "طابلينو", "فينيسيا", "فينيسيا 2", "حي السلام", "حي قطر", "الحي الجامعي", "تيكة", "الطلحية", "النواقية", "الجردينة", "جسر دينا", "بوهديمة", "الساحل الغربي", "الهويسات", "السلاوي", "المقزحة", "وادي القطارة", "الفعكات", "المساكن", "بوهادي", "أم مبروكة", "السيدة عائشة"] },
    "مصراتة": { price: 25, list: ["مصراتة المركز", "طمينة", "شرق طمينة", "غرب طمينة", "الزروق", "قصر أحمد", "الغيران", "زاوية المحجوب", "المحجوب", "الدافنية", "ذات الرمال", "شهداء الرميلة", "رأس الطوبة", "أبوقرين", "الوشكة", "تاورغاء", "زمزم", "الرحومات", "ابن عبدون", "جرف المقاصبة", "رأس الماجن", "الميدان", "الانطلاقة", "المجد", "شهداء المقاصبة", "الكراريم", "القرضابية", "الغريفة", "كرزاز", "رأس السائح", "شهاب الدين", "شهداء الثقيل", "العروبة", "الشهداء", "المرسي", "القادسية", "النصر", "17 فبراير", "الاستقلال", "شهداء المطار", "شارع 8", "الفراكسة", "فريفر", "شارع سناء", "شارع الماعين", "مصنع الحديد", "نادي السويحلي", "البحاري", "لو"] }
};


// قراءة سعر المنتج من البطاقة (مثال: "140د.ل" => 140)
function getProductPrice(productName) {
    let card = Array.from(document.querySelectorAll(".product-card")).find(function (c) {
        const b = c.querySelector("button");
        return b && (b.getAttribute("onclick") || "").indexOf("'" + productName + "'") !== -1;
    });

    if (!card && window.event && window.event.target && window.event.target.closest) {
        card = window.event.target.closest(".product-card");
    }

    if (!card) return 0;

    const h4 = card.querySelector("h4");
    if (!h4) return 0;

    const text = h4.textContent.replace(/[٠-٩]/g, function (d) {
        return "٠١٢٣٤٥٦٧٨٩".indexOf(d);
    });
    const match = text.match(/\d+(?:\.\d+)?/);

    return match ? Number(match[0]) : 0;
}

// ===== السلة =====
let cart = [];
const CART_KEY = "pixel_cart";

function saveCart() {
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(cart.map(function (i) {
            return { name: i.name, qty: i.qty };
        })));
    } catch (e) {}
    updateCartBadge();
}

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
        cart = saved.map(function (i) {
            return {
                name: i.name,
                price: getProductPrice(i.name),
                qty: Math.min(Math.max(parseInt(i.qty) || 1, 1), 20)
            };
        }).filter(function (i) { return i.price > 0; });
    } catch (e) { cart = []; }
}

function cartSubtotal() {
    return cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
}

function updateCartBadge() {
    const num = document.getElementById("cartCount");
    if (!num) return;
    num.textContent = cart.reduce(function (s, i) { return s + i.qty; }, 0);
}

let toastTimer;
function toast(msg) {
    let t = document.getElementById("toast");
    if (!t) {
        t = document.createElement("div");
        t.id = "toast";
        document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 1800);
}
// عدد القطع في السلة
function cartCount() {
    return cart.reduce(function (s, i) { return s + i.qty; }, 0);
}

// نسبة الخصم: 2-3 قطع = 2% ، 4 قطع فأكثر = 3%
function cartDiscountPct() {
    const n = cartCount();
    if (n >= 4) return 3;
    if (n >= 2) return 2;
    return 0;
}

// الأسعار: قبل الخصم / النسبة / بعد الخصم
function cartTotals() {
    const sub = cartSubtotal();
    const pct = cartDiscountPct();
    const total = pct ? Math.round(sub * (100 - pct) / 100) : sub;
    return { sub: sub, pct: pct, total: total };
}

// يعرض السعر الأصلي مشطوبًا وبجانبه السعر بعد الخصم
function showPrice(el, t) {
    if (!el) return;
    el.textContent = "";
    if (t.pct) {
        const old = document.createElement("s");
        old.className = "old-price";
        old.textContent = t.sub + " د.ل";
        el.appendChild(old);
        el.appendChild(document.createTextNode(" " + t.total + " د.ل"));
    } else {
        el.textContent = t.total + " د.ل";
    }
}

// رسالة الخصم داخل السلة
function discountNote() {
    const n = cartCount();
    if (n === 0) return "";
    if (n === 1) return "🛍️ أضف منتجًا ثانيًا واحصل على خصم 2%";
    if (n < 4) return "🎉 حصلت على خصم 2% — أضف حتى 4 قطع لتحصل على خصم 3%";
    return "🎉 حصلت على أعلى خصم: 3%";
}

// تحديث ملخص السعر داخل بوكس الطلب
function updateOrderSummary() {
    const sp = document.getElementById("sumProduct");
    const sd = document.getElementById("sumDelivery");
    const st = document.getElementById("sumTotal");
    const dr = document.getElementById("sumDiscRow");
    const dv = document.getElementById("sumDisc");

    if (!sp || !sd || !st) return;

    const t = cartTotals();

    showPrice(sp, t);

    if (dr && dv) {
        dr.style.display = t.pct ? "flex" : "none";
        if (t.pct) dv.textContent = t.pct + "% (وفّرت " + (t.sub - t.total) + " د.ل)";
    }

    if (selectedCity) {
        sd.innerText = selectedDelivery + " د.ل";
        sd.classList.remove("muted");
        showPrice(st, { pct: t.pct, sub: t.sub + selectedDelivery, total: t.total + selectedDelivery });
    } else {
        sd.innerText = "اختر المدينة";
        sd.classList.add("muted");
        st.innerText = "—";
    }
}

function mk(tag, cls, txt, fn) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (txt !== undefined) el.textContent = txt;
    if (fn) { el.type = "button"; el.addEventListener("click", fn); }
    return el;
}

// يرسم قائمة المنتجات (اسم + كمية + سعر + حذف) داخل أي عنصر
function renderItems(box) {
    if (!box) return;
    box.innerHTML = "";

    cart.forEach(function (it, idx) {
        const row = mk("div", "ob-item");
        const qty = mk("div", "ob-qty");
        qty.appendChild(mk("button", "", "−", function () { changeQty(idx, -1); }));
        qty.appendChild(mk("span", "", String(it.qty)));
        qty.appendChild(mk("button", "", "+", function () { changeQty(idx, 1); }));

        row.appendChild(mk("span", "ob-name", it.name));
        row.appendChild(qty);
        row.appendChild(mk("span", "ob-price", (it.price * it.qty) + " د.ل"));
        row.appendChild(mk("button", "ob-rm", "✕", function () { removeItem(idx); }));
        box.appendChild(row);
    });
}
function renderCart() {
    renderItems(document.getElementById("cartItems"));
    const empty = !cart.length;
    document.getElementById("cartEmpty").style.display = empty ? "block" : "none";
    document.getElementById("cartFoot").style.display = empty ? "none" : "block";
    showPrice(document.getElementById("cartSubtotal"), cartTotals());
    const note = document.getElementById("cartNote");
    if (note) note.textContent = discountNote();
}
function renderOrderItems() {
    renderItems(document.getElementById("obItems"));
    updateOrderSummary();
}

// بعد أي تغيير في السلة
function refreshCart() {
    saveCart();
    renderCart();

    const ob = document.getElementById("orderBox");
    if (ob && ob.style.display === "block") {
        if (!cart.length) ob.style.display = "none";
        else renderOrderItems();
    }
}

function changeQty(idx, d) {
    const it = cart[idx];
    if (!it) return;
    it.qty = Math.min(Math.max(it.qty + d, 1), 20);
    refreshCart();
}

function removeItem(idx) {
    cart.splice(idx, 1);
    refreshCart();
}

// أضف للسلة
function addToCart(productName) {
    const found = cart.find(function (i) { return i.name === productName; });
    if (found) found.qty = Math.min(found.qty + 1, 20);
    else cart.push({ name: productName, price: getProductPrice(productName), qty: 1 });
    saveCart();
    renderCart();
    toast("تمت الإضافة للسلة 🛒");
}

function openCart() {
    renderCart();
    document.getElementById("cartPanel").classList.add("open");
    document.body.classList.add("cart-open");
}

function closeCart() {
    document.getElementById("cartPanel").classList.remove("open");
    document.body.classList.remove("cart-open");
}

// زر "اطلب الآن" داخل السلة: يرفع المنتجات لبوكس الطلب
function checkoutCart() {
    if (!cart.length) return;
    closeCart();

    const ob = document.getElementById("orderBox");
    ob.style.display = "block";
    renderOrderItems();
    ob.scrollIntoView({ behavior: "smooth" });
}

// البحث + التصنيف
let activeCat = "all";

function searchProducts() {
    let input = document.getElementById('searchInput').value.trim().toLowerCase();
    let cards = document.querySelectorAll('.product-card');

    cards.forEach(card => {
        let title = card.querySelector('h3') ? card.querySelector('h3').innerText.toLowerCase() : '';
        let content = card.innerText.toLowerCase();

        let okText = !input || title.includes(input) || content.includes(input);
        let okCat = activeCat === "all" || card.dataset.cat === activeCat;

        if (okText && okCat) {
            card.style.display = "block";
            card.classList.add("show");
        } else {
            card.style.display = "none";
        }
    });
}

const products = document.querySelectorAll(".product-card");

window.addEventListener("scroll",()=>{

products.forEach(product=>{

let position = product.getBoundingClientRect().top;

let screen = window.innerHeight;

if(position < screen - 100){

product.classList.add("show");

}

else{

product.classList.remove("show");

}

});

});
let orderSending = false;

async function submitOrder(extra) {
    if (orderSending) return;

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const payment = document.getElementById("payment").value;
    const noteEl = document.getElementById("orderNote");
    const note = noteEl ? noteEl.value.trim().slice(0, 300) : "";

    if (name === "" || phone === "" || selectedCity === "" || !cart.length) {
        alert("يرجى تعبئة جميع البيانات");
        return;
    }
    if (!/^\d{10}$/.test(phone)) {
        alert("رقم الهاتف لازم يكون 10 أرقام بالضبط");
        return;
    }
    const allNotes = [extra && extra.notes, note ? "ملاحظة الزبون: " + note : ""].filter(Boolean).join("\n") || null;

    const t = cartTotals();
    const btn = document.querySelector(".ob-submit");
    const oldLabel = btn ? btn.textContent : "";
    orderSending = true;
    if (btn) { btn.disabled = true; btn.textContent = "جاري إرسال الطلب..."; }

    const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
    try {
        const res = await fetch(SUPABASE_URL + "/rest/v1/rpc/place_order", {
            signal: ctl ? ctl.signal : undefined,
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "apikey": SUPABASE_KEY,
                "Authorization": "Bearer " + SUPABASE_KEY
            },
            body: JSON.stringify({
                p_name: name,
                p_phone: phone,
                p_city: selectedCity,
                p_payment: payment,
                p_delivery: selectedDelivery,
                p_discount_pct: t.pct || 0,
                p_notes: allNotes,
                p_items: cart.map(function (i) {
                    return { name: i.name, qty: i.qty, price: i.price };
                })
            })
        });
        if (!res.ok) throw new Error(await res.text());
        clearTimeout(timer);
        if (noteEl) noteEl.value = "";
        const orderId = await res.json();
        try { if (window.pxSaveOrder) window.pxSaveOrder(orderId, phone); } catch (e) {}
        if (typeof window.showOrderThanks === "function") window.showOrderThanks(orderId);
    } catch (e) {
        console.error(e);
        clearTimeout(timer);
        const em = String(e && e.message || "");
        const mm = em.match(/out of stock: ([^"\\]*)/);
        alert(mm ? "عذرًا، نفدت كمية: " + mm[1] + ". يرجى حذفه من السلة." : em.indexOf("bad phone") !== -1 ? "رقم الهاتف لازم يكون 10 أرقام بالضبط" : em.indexOf("unknown product") !== -1 ? "أحد المنتجات لم يعد متوفرًا، حدّث الصفحة وحاول من جديد." : (e && e.name === "AbortError") ? "انتهت مهلة الاتصال، حاول مرة ثانية." : "تعذّر إرسال الطلب. تأكد من الاتصال وحاول مرة ثانية.");
    } finally {
        orderSending = false;
        if (btn) { btn.disabled = false; btn.textContent = oldLabel; }
    }
}
// القائمة في الهاتف

function openMenu(){

    let menu = document.querySelector(".menu");

    if(menu.style.display === "flex"){

        menu.style.display = "none";

    }else{

        menu.style.display = "flex";

    }
// مراقب التمرير لإظهار وإخفاء البطاقات
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // تظهر البطاقة عندما تنزل للأسفل
            entry.target.classList.add('show');
        } else {
            // تختفي البطاقة عندما تصعد للأعلى
            entry.target.classList.remove('show');
        }
    });
}, {
    threshold: 0.15 
});

// تطبيق المراقبة على جميع بطاقات المنتجات
document.querySelectorAll('.product-card').forEach(card => {
    observer.observe(card);
});

}
window.addEventListener("load", function () {

    const title = document.querySelector(".products h2");

    if (title) {
        setTimeout(function () {
            title.classList.add("title-intro");
        }, 2800);
    }

});


// ==========================================================
// منتقي المدن: قائمة + بحث فوري + سعر التوصيل بجانب كل مدينة
// ==========================================================
(function initCityPicker() {

    const picker  = document.getElementById("cityPicker");
    const trigger = document.getElementById("cityTrigger");
    const label   = document.getElementById("cityLabel");
    const search  = document.getElementById("citySearch");
    const list    = document.getElementById("cityList");
    const hidden  = document.getElementById("location");

    if (!picker || !trigger || !search || !list) return;
    const DEFAULT_PH = search.placeholder;
    let areaCity = null;

    // توحيد الحروف العربية لتسهيل البحث
    function norm(s) {
        return String(s)
            .toLowerCase()
            .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
            .replace(/[أإآٱ]/g, "ا")
            .replace(/ى/g, "ي")
            .replace(/ة/g, "ه")
            .replace(/\s+/g, " ")
            .trim();
    }

    function stripAl(s) {
        return (s.length > 2 && s.indexOf("ال") === 0) ? s.slice(2) : s;
    }

    function mk(c) {
        const key = norm(c[0]);
        return {
            name: c[0],
            price: c[1],
            key: key,
            sk: stripAl(key),
            words: key.split(/[\s\-]+/).filter(Boolean).map(stripAl)
        };
    }
    const data = CITIES.map(mk);
    const areaMap = {};
    Object.keys(AREAS).forEach(function (k) {
        areaMap[k] = AREAS[k].list.map(function (a) { return mk([a, AREAS[k].price]); });
    });
    function source() { return areaCity ? areaMap[areaCity] : data; }

    function score(c, q) {
        if (c.key.indexOf(q) === 0 || c.sk.indexOf(q) === 0) return 0;
        for (let i = 0; i < c.words.length; i++) {
            if (c.words[i].indexOf(q) === 0) return 1;
        }
        if (c.key.indexOf(q) !== -1) return 2;
        return -1;
    }

    function byAlpha(a, b) {
        return a.sk.localeCompare(b.sk, "ar");
    }

    function getResults(query) {
        const q = norm(query);

        if (!q) return source().slice().sort(byAlpha);

        return source()
            .map(function (c) { return { c: c, s: score(c, q) }; })
            .filter(function (x) { return x.s >= 0; })
            .sort(function (x, y) { return (x.s - y.s) || byAlpha(x.c, y.c); })
            .map(function (x) { return x.c; });
    }

    function render(query) {
        const results = getResults(query);
        list.innerHTML = "";

        if (areaCity) {
            const bk = document.createElement("li");
            bk.className = "back";
            bk.textContent = "→ رجوع لاختيار المدينة (" + areaCity + ")";
            list.appendChild(bk);
        }

        if (!results.length) {
            const li = document.createElement("li");
            li.className = "no-res";
            li.textContent = "لا توجد نتائج";
            list.appendChild(li);
            return;
        }

        results.forEach(function (c) {
            const li = document.createElement("li");
            li.setAttribute("role", "option");
            li.dataset.name = c.name;
            if (c.name === selectedCity) li.className = "selected";
            if (!areaCity && AREAS[c.name]) li.classList.add("has-areas");

            const n = document.createElement("span");
            n.className = "c-name";
            n.textContent = c.name;

            const p = document.createElement("span");
            p.className = "c-price";
            p.textContent = c.price + " د.ل" + ((!areaCity && AREAS[c.name]) ? "  ‹ اختر المنطقة" : "");

            li.appendChild(n);
            li.appendChild(p);
            list.appendChild(li);
        });

        list.scrollTop = 0;
    }

    function openPanel() {
        areaCity = null;
        search.placeholder = DEFAULT_PH;
        search.value = "";
        render("");
        picker.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
        picker.scrollIntoView({ behavior: "smooth", block: "start" });
        try { search.focus({ preventScroll: true }); } catch (e) { search.focus(); }
    }

    function closePanel() {
        picker.classList.remove("open");
        trigger.setAttribute("aria-expanded", "false");
    }

    function choose(name) {
        if (areaCity) {
            const a = areaMap[areaCity].find(function (x) { return x.name === name; });
            if (!a) return;
            selectedCity = areaCity + " - " + a.name;
            selectedDelivery = a.price;
            hidden.value = selectedCity;
            label.textContent = selectedCity + " — " + a.price + " د.ل";
            label.classList.remove("placeholder");
            areaCity = null;
            updateOrderSummary();
            closePanel();
            return;
        }
        const c = data.find(function (x) { return x.name === name; });
        if (!c) return;
        if (AREAS[c.name]) {
            areaCity = c.name;
            search.value = "";
            search.placeholder = "🔍 ابحث عن منطقتك في " + c.name + "...";
            render("");
            try { search.focus({ preventScroll: true }); } catch (e) { search.focus(); }
            return;
        }

        // حفظ المدينة + سعر التوصيل في الطلب
        selectedCity = c.name;
        selectedDelivery = c.price;
        hidden.value = c.name;

        label.textContent = c.name + " — " + c.price + " د.ل";
        label.classList.remove("placeholder");

        updateOrderSummary();
        closePanel();
    }

    trigger.addEventListener("click", function () {
        if (picker.classList.contains("open")) closePanel();
        else openPanel();
    });

    search.addEventListener("input", function () {
        render(search.value);
    });

    search.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
            const first = list.querySelector("li[data-name]");
            if (first) choose(first.dataset.name);
        }
    });

    list.addEventListener("click", function (e) {
        if (e.target.closest("li.back")) {
            areaCity = null;
            search.placeholder = DEFAULT_PH;
            search.value = "";
            render("");
            return;
        }
        const li = e.target.closest("li[data-name]");
        if (li) choose(li.dataset.name);
    });

    document.addEventListener("click", function (e) {
        // composedPath يحفظ مسار الضغطة حتى لو أُعيد رسم القائمة (مثل اختيار مدينة لها مناطق)
        const path = e.composedPath ? e.composedPath() : [];
        const inside = path.length ? path.indexOf(picker) !== -1 : picker.contains(e.target);
        if (!inside) closePanel();
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closePanel();
    });

})();


// ==========================================================
// خلفية النجوم: نقاط صغيرة تتحرك ببطء للأعلى (خلف المحتوى)
// ==========================================================
(function initStars() {

    const canvas = document.createElement("canvas");
    canvas.id = "bgStars";
    canvas.setAttribute("aria-hidden", "true");
    document.body.insertBefore(canvas, document.body.firstChild);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, stars = [], last = 0, raf = 0;

    function rnd(a, b) { return a + Math.random() * (b - a); }

    function makeStar(initial) {
        return {
            x: rnd(0, w),
            y: initial ? rnd(0, h) : h + rnd(2, 20),
            r: rnd(0.8, 2.3),
            v: rnd(14, 38),                 // السرعة (بكسل/ثانية) - بطيئة وواضحة
            a: rnd(0.45, 0.95),              // الشفافية
            t: rnd(0, 6.28),                // طور التلألؤ
            ts: rnd(0.5, 1.6),              // سرعة التلألؤ
            c: Math.random() < 0.3 ? "233,216,255" : "255,255,255"
        };
    }

    function draw(dt) {
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < stars.length; i++) {
            const s = stars[i];

            s.y -= s.v * dt;
            s.t += s.ts * dt;

            if (s.y < -4) {
                stars[i] = makeStar(false);
                continue;
            }

            const alpha = s.a * (0.65 + 0.35 * Math.sin(s.t));

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, 6.2832);
            ctx.fillStyle = "rgba(" + s.c + "," + alpha.toFixed(3) + ")";
            ctx.fill();

            // هالة خفيفة للنجوم الأكبر
            if (s.r > 1.6) {
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r * 2.6, 0, 6.2832);
                ctx.fillStyle = "rgba(" + s.c + "," + (alpha * 0.14).toFixed(3) + ")";
                ctx.fill();
            }
        }
    }

    function resize() {
        const nw = window.innerWidth;
        const nh = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const widthChanged = nw !== w;

        w = nw;
        h = nh;

        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = w + "px";
        canvas.style.height = h + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (widthChanged || !stars.length) {
            const count = Math.min(160, Math.round((w * h) / 4000));
            stars = [];
            for (let i = 0; i < count; i++) stars.push(makeStar(true));
        }

        draw(0);
    }

    function loop(now) {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        draw(dt);
        raf = requestAnimationFrame(loop);
    }

    function start() {
        if (raf) return;
        last = performance.now();
        raf = requestAnimationFrame(loop);
    }

    function stop() {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
    }

    let resizeTimer;
    window.addEventListener("resize", function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 150);
    });

    // إيقاف الحركة عند إخفاء الصفحة لتوفير البطارية
    document.addEventListener("visibilitychange", function () {
        if (document.hidden) stop(); else start();
    });

    resize();
    start();

})();


// ==========================================================
// المتجر: تصنيفات + زر أضف للسلة + أزرار عائمة
// ==========================================================
(function initStore() {

    document.querySelectorAll(".product-card").forEach(function (card) {
        const h3 = card.querySelector("h3");

        // التصنيف تلقائيًا من اسم المنتج (أو أضف data-cat="light|tripod|audio|acc" على البطاقة)
        if (!card.dataset.cat) {
            const t = (h3 ? h3.textContent : "").toLowerCase();
            let cat = "light";
            if (/mic|Airbods|مايك/.test(t)) cat = "audio";
            else if (/power bank|حاملة|ستاند رقبة/.test(t)) cat = "acc";
            else if (/tripod|ترايبود|live-k7|pk-?99|pk10/.test(t)) cat = "tripod";
            card.dataset.cat = cat;
        }
    });

    // شريط التصنيفات
    const cats = [["all", "الكل"], ["light", "💡 إضاءة"], ["tripod", "📸 ترايبود"], ["audio", "🎤 صوتيات"], ["acc", "🔌 ملحقات"]];
    if (document.querySelector('.product-card[data-cat="offers"]')) cats.splice(1, 0, ["offers", "🔥 العروض"]);
    const bar = document.createElement("div");
    bar.className = "cat-bar";

    cats.forEach(function (c) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "cat" + (c[0] === "all" ? " active" : "");
        b.textContent = c[1];
        b.dataset.cat = c[0];
        bar.appendChild(b);
    });

    bar.addEventListener("click", function (e) {
        const b = e.target.closest(".cat");
        if (!b) return;
        activeCat = b.dataset.cat;
        bar.querySelectorAll(".cat").forEach(function (x) { x.classList.toggle("active", x === b); });
        searchProducts();
    });

    const h2 = document.querySelector(".products h2");
    if (h2) h2.insertAdjacentElement("afterend", bar);

    // زر واتساب عائم + زر السلة
    const wa = document.createElement("a");
    wa.id = "waFab";
    wa.className = "fab";
    wa.target = "_blank";
    wa.rel = "noopener";
    wa.setAttribute("aria-label", "واتساب");
    wa.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent("مرحبًا، عندي استفسار عن منتج من الموقع 💜");
    wa.textContent = "💬";

    const cf = document.createElement("button");
    cf.id = "cartFab";
    cf.type = "button";
    cf.className = "fab";
    cf.innerHTML = '🛒 السلة (<span id="cartCount">0</span>)';
    cf.addEventListener("click", openCart);

    document.body.appendChild(wa);
    document.body.appendChild(cf);

    // إخفاء الأزرار العائمة عندما يظهر بوكس الطلب
    const ob = document.getElementById("orderBox");
    if (ob && "IntersectionObserver" in window) {
        new IntersectionObserver(function (es) {
            const v = es[0].isIntersecting;
            wa.classList.toggle("hide", v);
            cf.classList.toggle("hide", v);
        }).observe(ob);
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeCart();
    });

    loadCart();
    updateCartBadge();
    renderCart();

})();

// ==========================================================
// المفضلة ❤️ + شريط التنقل السفلي + قسم "لماذا PIXEL؟" + شاشة الترحيب
// ==========================================================

const FAV_KEY = "pixel_favs";
let favOnly = false;
let favIds = new Set();

try { favIds = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || "[]")); } catch (e) { favIds = new Set(); }

function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(Array.from(favIds))); } catch (e) {}
}

function updateFavBadge() {
    const el = document.getElementById("navFavCount");
    if (!el) return;
    el.textContent = favIds.size;
    el.style.display = favIds.size ? "flex" : "none";
}

// عدّاد السلة (نسخة تدعم شريط التنقل السفلي)
function updateCartBadge() {
    const n = cartCount();
    const a = document.getElementById("cartCount");
    if (a) a.textContent = n;
    const b = document.getElementById("navCartCount");
    if (b) {
        b.textContent = n;
        b.style.display = n ? "flex" : "none";
    }
}

// البحث + التصنيف + المفضلة (نسخة جديدة)
function searchProducts() {
    const input = (document.getElementById("searchInput").value || "").trim().toLowerCase();
    let shown = 0;

    document.querySelectorAll(".product-card").forEach(function (card) {
        const h3 = card.querySelector("h3");
        const title = h3 ? h3.innerText.toLowerCase() : "";
        const content = card.innerText.toLowerCase();

        const okText = !input || title.includes(input) || content.includes(input);
        const okCat = activeCat === "all" || card.dataset.cat === activeCat;
        const okFav = !favOnly || favIds.has(card.id);

        if (okText && okCat && okFav) {
            card.style.display = "block";
            card.classList.add("show");
            shown++;
        } else {
            card.style.display = "none";
        }
    });

    const nr = document.getElementById("noResults");
    if (nr) {
        nr.style.display = shown ? "none" : "block";
        nr.textContent = (favOnly && !favIds.size)
            ? "لا توجد منتجات في المفضلة بعد ❤️ اضغط على القلب في أي منتج لإضافته"
            : "لا توجد منتجات مطابقة";
    }
}

function setFavOnly(on) {
    favOnly = on;
    const bar = document.getElementById("favBar");
    if (bar) bar.style.display = on ? "flex" : "none";
    const nb = document.querySelector('#bottomNav [data-act="fav"]');
    if (nb) nb.classList.toggle("active", on);
    searchProducts();
}

(function initApp() {

    const section = document.querySelector(".products");

    // ---------- شريط المفضلة + رسالة "لا توجد نتائج" ----------
    const anchor = document.querySelector(".sort-row") || document.querySelector(".cat-bar");
    if (anchor) {
        const fb = document.createElement("div");
        fb.id = "favBar";
        fb.className = "fav-bar";
        fb.style.display = "none";

        const sp = document.createElement("span");
        sp.textContent = "❤️ تعرض المفضلة فقط";
        const bt = document.createElement("button");
        bt.type = "button";
        bt.textContent = "عرض كل المنتجات";
        bt.addEventListener("click", function () { setFavOnly(false); });
        fb.appendChild(sp);
        fb.appendChild(bt);

        const nr = document.createElement("div");
        nr.id = "noResults";
        nr.className = "no-results";
        nr.style.display = "none";

        anchor.insertAdjacentElement("afterend", nr);
        anchor.insertAdjacentElement("afterend", fb);
    }

    // ---------- أزرار القلب على المنتجات ----------
    function syncHearts() {
        document.querySelectorAll(".product-card").forEach(function (card) {
            const b = card.querySelector(".fav-btn");
            if (!b) return;
            const on = favIds.has(card.id);
            b.textContent = on ? "❤️" : "🤍";
            b.classList.toggle("on", on);
            b.setAttribute("aria-pressed", on ? "true" : "false");
        });
    }

    document.querySelectorAll(".product-card").forEach(function (card) {
        const wrap = card.querySelector(".p-actions");
        if (!wrap) return;

        const b = document.createElement("button");
        b.type = "button";
        b.className = "fav-btn";
        b.setAttribute("aria-label", "المفضلة");
        b.addEventListener("click", function () {
            if (favIds.has(card.id)) {
                favIds.delete(card.id);
                toast("تمت الإزالة من المفضلة");
            } else {
                favIds.add(card.id);
                toast("تمت الإضافة للمفضلة ❤️");
            }
            saveFavs();
            syncHearts();
            updateFavBadge();
            if (favOnly) searchProducts();
        });

        wrap.insertBefore(b, wrap.querySelector(".share-btn"));
    });
    syncHearts();

    // ---------- قسم لماذا PIXEL؟ ----------
    const why = [
        ["🚚", "توصيل لجميع المدن", "وسعر التوصيل يظهر لك قبل تأكيد الطلب"],
        ["🛡️", "منتجات مضمونة", "جودة عالية ومنتجات مختارة بعناية"],
        ["🎁", "خصم على الكمية", "2% لـ2-3 قطع • 3% لـ4 قطع فأكثر"],
        ["💬", "دعم عبر الواتساب", "تواصل معنا لأي استفسار قبل الطلب"]
    ];

    const sec = document.createElement("section");
    sec.id = "why";
    sec.className = "why";

    const h2 = document.createElement("h2");
    h2.textContent = "لماذا PIXEL؟ 💜";
    sec.appendChild(h2);

    const grid = document.createElement("div");
    grid.className = "why-grid";

    why.forEach(function (w) {
        const card = document.createElement("div");
        card.className = "why-card";

        const ico = document.createElement("span");
        ico.className = "why-ico";
        ico.textContent = w[0];
        const t = document.createElement("b");
        t.textContent = w[1];
        const p = document.createElement("p");
        p.textContent = w[2];

        card.appendChild(ico);
        card.appendChild(t);
        card.appendChild(p);
        grid.appendChild(card);
    });
    sec.appendChild(grid);

    const place = document.getElementById("reviews") || document.getElementById("faq") || document.getElementById("about");
    if (place) place.parentNode.insertBefore(sec, place);

    // ---------- شريط التنقل السفلي ----------
    const nav = document.createElement("div");
    nav.id = "bottomNav";
    nav.setAttribute("role", "navigation");

    [["home", "🏠", "الرئيسية"], ["products", "🛍️", "المنتجات"], ["fav", "❤️", "المفضلة"], ["cart", "🛒", "السلة"], ["contact", "💬", "تواصل"]].forEach(function (it) {
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.act = it[0];

        const ico = document.createElement("span");
        ico.className = "bn-ico";
        ico.textContent = it[1];
        const lbl = document.createElement("span");
        lbl.className = "bn-lbl";
        lbl.textContent = it[2];
        b.appendChild(ico);
        b.appendChild(lbl);

        if (it[0] === "fav" || it[0] === "cart") {
            const bd = document.createElement("span");
            bd.className = "bn-badge";
            bd.id = it[0] === "fav" ? "navFavCount" : "navCartCount";
            bd.textContent = "0";
            bd.style.display = "none";
            b.appendChild(bd);
        }
        nav.appendChild(b);
    });

    nav.addEventListener("click", function (e) {
        const b = e.target.closest("button[data-act]");
        if (!b) return;
        const act = b.dataset.act;

        if (act === "home") {
            setFavOnly(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (act === "products") {
            if (window.showShop) window.showShop(null, true);
            setFavOnly(false);
            if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (act === "fav") {
            if (window.showShop) window.showShop(null, true);
            setFavOnly(!favOnly);
            if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (act === "cart") {
            openCart();
        } else if (act === "contact") {
            const c = document.getElementById("contact");
            if (c) c.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });

    document.body.appendChild(nav);
    document.body.classList.add("has-nav");
    updateCartBadge();
    updateFavBadge();

    // إخفاء الشريط أثناء إتمام الطلب وأثناء الكتابة (لا يغطي لوحة المفاتيح)
    const ob = document.getElementById("orderBox");
    if (ob && "IntersectionObserver" in window) {
        new IntersectionObserver(function (es) {
            nav.classList.toggle("hide", es[0].isIntersecting);
        }).observe(ob);
    }

    document.addEventListener("focusin", function (e) {
        if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) nav.classList.add("kb");
    });
    document.addEventListener("focusout", function () { nav.classList.remove("kb"); });

    // ---------- شاشة الترحيب ----------
    const splash = document.getElementById("splash");
    if (splash) {
        splash.addEventListener("click", function () { splash.classList.add("hide"); });
        setTimeout(function () { splash.classList.add("hide"); }, 3300);
    }

})();

// ==========================================================
// الواجهة الجديدة: بانر + ترحيب + عروض + لماذا PIXEL + شريط سفلي بسلة بارزة + قلب المفضلة
// (كتلة واحدة مستقلة: الصقها في آخر script.js)
// ==========================================================
(function pxLanding() {

    // ⚙️ شرائح البانر في أول الصفحة (عدّل النصوص كما تريد، أو أضف شريحة)
    const BANNERS = [
        { icon: "🚚", title: "توصيل لجميع المدن", text: "اختر مدينتك وسعر التوصيل يظهر لك قبل التأكيد", cls: "b1" },
        { icon: "🎁", title: "خصم على طلبك", text: "2% لـ2-3 قطع • 3% لـ4 قطع فأكثر", cls: "b2" },
        { icon: "📸", title: "كل ما تحتاجه لصناعة المحتوى", text: "إضاءة • ترايبود • مايكات • جيمبال", cls: "b3" }
        // مثال لعرض "أول طلب" (فعّله فقط لو ستلتزم به):
        // { icon: "🎉", title: "أول طلب لك توصيل مجاني", text: "اطلب الآن واستفد من العرض", cls: "b1" }
    ];

    const ICON_GRID = '<svg class="px-ic" viewBox="0 0 12 10" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="0" width="10" height="1" fill="#4a1fb0"/><rect x="0" y="1" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="1" width="10" height="1" fill="#d9c2ff"/><rect x="11" y="1" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="2" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="2" width="1" height="1" fill="#d9c2ff"/><rect x="2" y="2" width="2" height="1" fill="#ffffff"/><rect x="4" y="2" width="1" height="1" fill="#d9c2ff"/><rect x="5" y="2" width="1" height="1" fill="#4a1fb0"/><rect x="6" y="2" width="1" height="1" fill="#d9c2ff"/><rect x="7" y="2" width="2" height="1" fill="#ffffff"/><rect x="9" y="2" width="2" height="1" fill="#d9c2ff"/><rect x="11" y="2" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="3" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="3" width="1" height="1" fill="#d9c2ff"/><rect x="2" y="3" width="2" height="1" fill="#ffffff"/><rect x="4" y="3" width="1" height="1" fill="#d9c2ff"/><rect x="5" y="3" width="1" height="1" fill="#4a1fb0"/><rect x="6" y="3" width="1" height="1" fill="#d9c2ff"/><rect x="7" y="3" width="2" height="1" fill="#ffffff"/><rect x="9" y="3" width="2" height="1" fill="#d9c2ff"/><rect x="11" y="3" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="4" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="4" width="4" height="1" fill="#d9c2ff"/><rect x="5" y="4" width="1" height="1" fill="#4a1fb0"/><rect x="6" y="4" width="5" height="1" fill="#d9c2ff"/><rect x="11" y="4" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="5" width="12" height="1" fill="#4a1fb0"/><rect x="0" y="6" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="6" width="4" height="1" fill="#d9c2ff"/><rect x="5" y="6" width="1" height="1" fill="#4a1fb0"/><rect x="6" y="6" width="5" height="1" fill="#d9c2ff"/><rect x="11" y="6" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="7" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="7" width="1" height="1" fill="#d9c2ff"/><rect x="2" y="7" width="2" height="1" fill="#ffffff"/><rect x="4" y="7" width="1" height="1" fill="#d9c2ff"/><rect x="5" y="7" width="1" height="1" fill="#4a1fb0"/><rect x="6" y="7" width="1" height="1" fill="#d9c2ff"/><rect x="7" y="7" width="2" height="1" fill="#ffffff"/><rect x="9" y="7" width="2" height="1" fill="#d9c2ff"/><rect x="11" y="7" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="8" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="8" width="4" height="1" fill="#d9c2ff"/><rect x="5" y="8" width="1" height="1" fill="#4a1fb0"/><rect x="6" y="8" width="5" height="1" fill="#d9c2ff"/><rect x="11" y="8" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="9" width="10" height="1" fill="#4a1fb0"/></svg>';
    const ICON_CART = '<svg class="px-ic" viewBox="0 0 12 9" shape-rendering="crispEdges" aria-hidden="true"><rect x="0" y="0" width="2" height="1" fill="#2a0f6b"/><rect x="1" y="1" width="2" height="1" fill="#2a0f6b"/><rect x="2" y="2" width="9" height="1" fill="#2a0f6b"/><rect x="2" y="3" width="1" height="1" fill="#2a0f6b"/><rect x="3" y="3" width="7" height="1" fill="#ffffff"/><rect x="10" y="3" width="1" height="1" fill="#2a0f6b"/><rect x="3" y="4" width="1" height="1" fill="#2a0f6b"/><rect x="4" y="4" width="6" height="1" fill="#ffffff"/><rect x="10" y="4" width="1" height="1" fill="#2a0f6b"/><rect x="3" y="5" width="1" height="1" fill="#2a0f6b"/><rect x="4" y="5" width="6" height="1" fill="#ffffff"/><rect x="10" y="5" width="1" height="1" fill="#2a0f6b"/><rect x="4" y="6" width="7" height="1" fill="#2a0f6b"/><rect x="4" y="7" width="1" height="1" fill="#2a0f6b"/><rect x="8" y="7" width="1" height="1" fill="#2a0f6b"/><rect x="3" y="8" width="2" height="1" fill="#2a0f6b"/><rect x="7" y="8" width="2" height="1" fill="#2a0f6b"/></svg>';
    const ICON_HEART = '<svg class="px-ic" viewBox="0 0 12 9" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="0" width="3" height="1" fill="#4a1fb0"/><rect x="7" y="0" width="3" height="1" fill="#4a1fb0"/><rect x="1" y="1" width="1" height="1" fill="#4a1fb0"/><rect x="2" y="1" width="3" height="1" fill="#ff5a8a"/><rect x="5" y="1" width="2" height="1" fill="#4a1fb0"/><rect x="7" y="1" width="3" height="1" fill="#ff5a8a"/><rect x="10" y="1" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="2" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="2" width="2" height="1" fill="#ff5a8a"/><rect x="3" y="2" width="1" height="1" fill="#ffffff"/><rect x="4" y="2" width="7" height="1" fill="#ff5a8a"/><rect x="11" y="2" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="3" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="3" width="10" height="1" fill="#ff5a8a"/><rect x="11" y="3" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="4" width="1" height="1" fill="#4a1fb0"/><rect x="2" y="4" width="8" height="1" fill="#ff5a8a"/><rect x="10" y="4" width="1" height="1" fill="#4a1fb0"/><rect x="2" y="5" width="1" height="1" fill="#4a1fb0"/><rect x="3" y="5" width="6" height="1" fill="#ff5a8a"/><rect x="9" y="5" width="1" height="1" fill="#4a1fb0"/><rect x="3" y="6" width="1" height="1" fill="#4a1fb0"/><rect x="4" y="6" width="4" height="1" fill="#ff5a8a"/><rect x="8" y="6" width="1" height="1" fill="#4a1fb0"/><rect x="4" y="7" width="1" height="1" fill="#4a1fb0"/><rect x="5" y="7" width="2" height="1" fill="#ff5a8a"/><rect x="7" y="7" width="1" height="1" fill="#4a1fb0"/><rect x="5" y="8" width="2" height="1" fill="#4a1fb0"/></svg>';
    const ICON_HEAD = '<svg class="px-ic" viewBox="0 0 12 7" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="0" width="10" height="1" fill="#4a1fb0"/><rect x="0" y="1" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="1" width="10" height="1" fill="#7b2cff"/><rect x="11" y="1" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="2" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="2" width="1" height="1" fill="#7b2cff"/><rect x="2" y="2" width="1" height="1" fill="#ffffff"/><rect x="3" y="2" width="1" height="1" fill="#7b2cff"/><rect x="4" y="2" width="1" height="1" fill="#ffffff"/><rect x="5" y="2" width="1" height="1" fill="#7b2cff"/><rect x="6" y="2" width="1" height="1" fill="#ffffff"/><rect x="7" y="2" width="4" height="1" fill="#7b2cff"/><rect x="11" y="2" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="3" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="3" width="10" height="1" fill="#7b2cff"/><rect x="11" y="3" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="4" width="10" height="1" fill="#4a1fb0"/><rect x="2" y="5" width="2" height="1" fill="#4a1fb0"/><rect x="2" y="6" width="1" height="1" fill="#4a1fb0"/></svg>';
    const ICON_BOX = '<svg class="px-ic" viewBox="0 0 12 8" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="0" width="10" height="1" fill="#4a1fb0"/><rect x="0" y="1" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="1" width="10" height="1" fill="#7b2cff"/><rect x="11" y="1" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="2" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="2" width="4" height="1" fill="#d9c2ff"/><rect x="5" y="2" width="2" height="1" fill="#4a1fb0"/><rect x="7" y="2" width="4" height="1" fill="#d9c2ff"/><rect x="11" y="2" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="3" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="3" width="4" height="1" fill="#d9c2ff"/><rect x="5" y="3" width="2" height="1" fill="#4a1fb0"/><rect x="7" y="3" width="4" height="1" fill="#d9c2ff"/><rect x="11" y="3" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="4" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="4" width="10" height="1" fill="#d9c2ff"/><rect x="11" y="4" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="5" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="5" width="10" height="1" fill="#d9c2ff"/><rect x="11" y="5" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="6" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="6" width="10" height="1" fill="#d9c2ff"/><rect x="11" y="6" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="7" width="10" height="1" fill="#4a1fb0"/></svg>';
    const ICON_HOME = '<svg class="px-ic" viewBox="0 0 12 10" shape-rendering="crispEdges" aria-hidden="true"><rect x="5" y="0" width="2" height="1" fill="#4a1fb0"/><rect x="3" y="1" width="2" height="1" fill="#4a1fb0"/><rect x="5" y="1" width="2" height="1" fill="#7b2cff"/><rect x="7" y="1" width="2" height="1" fill="#4a1fb0"/><rect x="2" y="2" width="1" height="1" fill="#4a1fb0"/><rect x="3" y="2" width="6" height="1" fill="#7b2cff"/><rect x="9" y="2" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="3" width="1" height="1" fill="#4a1fb0"/><rect x="2" y="3" width="8" height="1" fill="#7b2cff"/><rect x="10" y="3" width="1" height="1" fill="#4a1fb0"/><rect x="0" y="4" width="12" height="1" fill="#4a1fb0"/><rect x="1" y="5" width="1" height="1" fill="#4a1fb0"/><rect x="2" y="5" width="8" height="1" fill="#d9c2ff"/><rect x="10" y="5" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="6" width="1" height="1" fill="#4a1fb0"/><rect x="2" y="6" width="2" height="1" fill="#d9c2ff"/><rect x="4" y="6" width="4" height="1" fill="#4a1fb0"/><rect x="8" y="6" width="2" height="1" fill="#d9c2ff"/><rect x="10" y="6" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="7" width="1" height="1" fill="#4a1fb0"/><rect x="2" y="7" width="2" height="1" fill="#d9c2ff"/><rect x="4" y="7" width="1" height="1" fill="#4a1fb0"/><rect x="5" y="7" width="2" height="1" fill="#fff"/><rect x="7" y="7" width="1" height="1" fill="#4a1fb0"/><rect x="8" y="7" width="2" height="1" fill="#d9c2ff"/><rect x="10" y="7" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="8" width="1" height="1" fill="#4a1fb0"/><rect x="2" y="8" width="2" height="1" fill="#d9c2ff"/><rect x="4" y="8" width="1" height="1" fill="#4a1fb0"/><rect x="5" y="8" width="2" height="1" fill="#fff"/><rect x="7" y="8" width="1" height="1" fill="#4a1fb0"/><rect x="8" y="8" width="2" height="1" fill="#d9c2ff"/><rect x="10" y="8" width="1" height="1" fill="#4a1fb0"/><rect x="1" y="9" width="10" height="1" fill="#4a1fb0"/></svg>';

    function $(s, r) { return (r || document).querySelector(s); }
    function $$(s, r) { return Array.from((r || document).querySelectorAll(s)); }

    function el(tag, cls, txt) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (txt !== undefined) e.textContent = txt;
        return e;
    }

    function btn(cls, txt, fn) {
        const b = el("button", cls, txt);
        b.type = "button";
        if (fn) b.addEventListener("click", fn);
        return b;
    }

    function normName(s) { return String(s).toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]/g, ""); }

    function hashStr(s) {
        let h = 0;
        for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
        return h.toString(36);
    }

    function priceOf(card) {
        const h4 = $("h4", card);
        const t = h4 ? h4.textContent.replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }) : "";
        const m = t.match(/\d+(?:\.\d+)?/);
        return m ? Number(m[0]) : 0;
    }

    const section = $(".products");
    if (!section) return;

    document.body.classList.add("landing");

    function go(node) {
        if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // ---------- تجهيز البطاقات ----------
    const cards = $$(".product-card");
    cards.forEach(function (c, i) {
        if (c.dataset.idx === undefined) c.dataset.idx = i;
        const h3 = $("h3", c);
        if (!c.id) c.id = "p-" + hashStr(normName(h3 ? h3.textContent : String(i)));
    });

    // ---------- المفضلة ----------
    let favs = new Set();
    try { favs = new Set(JSON.parse(localStorage.getItem("pixel_favs") || "[]")); } catch (e) { favs = new Set(); }
    let favOnly = false;

    function saveFavs() {
        try { localStorage.setItem("pixel_favs", JSON.stringify(Array.from(favs))); } catch (e) {}
    }

    function updateFavBadge() {
        const b = document.getElementById("navFavCount");
        if (!b) return;
        b.textContent = favs.size;
        b.style.display = favs.size ? "flex" : "none";
    }

    function syncHearts() {
        $$(".product-card").forEach(function (c) {
            const b = $(".fav-btn", c);
            if (!b) return;
            const on = favs.has(c.id);
            b.classList.toggle("on", on);
            b.setAttribute("aria-pressed", on ? "true" : "false");
        });
    }

    function toggleFav(card) {
        if (favs.has(card.id)) {
            favs.delete(card.id);
            toast("تمت الإزالة من المفضلة");
        } else {
            favs.add(card.id);
            toast("تمت الإضافة للمفضلة ❤️");
        }
        saveFavs();
        syncHearts();
        updateFavBadge();
        if (favOnly) window.searchProducts();
    }

    // زر القلب بجانب زر الإضافة للسلة (يشتغل حتى لو ما كان فيه زر مشاركة)
    cards.forEach(function (card) {
        const addBtn = $(".add-cart", card);
        let wrap = $(".p-actions", card);
        if (!wrap && addBtn) {
            wrap = el("div", "p-actions");
            addBtn.parentNode.insertBefore(wrap, addBtn);
            wrap.appendChild(addBtn);
        }
        if (!wrap) return;

        $$(".fav-btn", wrap).forEach(function (b) { b.remove(); });

        const hb = btn("fav-btn", "", function () { toggleFav(card); });
        hb.innerHTML = ICON_HEART;
        hb.setAttribute("aria-label", "المفضلة");
        wrap.insertBefore(hb, $(".share-btn", wrap));
    });

    // ---------- شريط البحث والسلة في الأعلى ----------
    const topNav = $("body > nav");
    const search = $(".search-box");
    if (topNav && search) {
        const input = $("input", search);
        if (input) input.placeholder = "ابحث عن منتج...";

        const logo = $(".logo-text", topNav);
        if (logo) {
            logo.style.cursor = "pointer";
            logo.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
            logo.insertAdjacentElement("afterend", search);
        } else {
            topNav.insertBefore(search, topNav.firstChild);
        }

        // عند الكتابة في البحث انزل للمنتجات تلقائيًا
        let jumped = false;
        if (input) {
            input.addEventListener("input", function () {
                if (!jumped && input.value.trim()) { jumped = true; go(section); }
            });
            input.addEventListener("blur", function () { jumped = false; });
        }

        const pill = btn("top-cart", "", function () { openCart(); });
        pill.id = "topCart";
        pill.innerHTML = '<span>السلة</span><b id="topCartCount">0</b>';
        topNav.appendChild(pill);
    }

    // ---------- بانر العروض ----------
    function buildBanner() {
        if (!BANNERS.length) return null;

        const sec = el("section", "promo reveal");
        sec.id = "promo";
        const stage = el("div", "promo-stage");
        const slides = [];
        const dots = [];
        const dotBox = el("div", "promo-dots");
        let cur = 0;
        let startX = null;

        function show(i) {
            cur = (i + slides.length) % slides.length;
            slides.forEach(function (s, k) { s.classList.toggle("on", k === cur); });
            dots.forEach(function (d, k) { d.classList.toggle("on", k === cur); });
        }

        BANNERS.forEach(function (b, i) {
            const s = el("div", "promo-slide " + (b.cls || "b1") + (i === 0 ? " on" : ""));
            const t = el("div", "ps-txt");
            t.appendChild(el("h3", "", b.title));
            t.appendChild(el("p", "", b.text));
            t.appendChild(btn("ps-btn", "تسوّق الآن", function () { go(section); }));
            s.appendChild(t);
            s.appendChild(el("div", "ps-ico", b.icon));
            stage.appendChild(s);
            slides.push(s);

            const d = btn("pd" + (i === 0 ? " on" : ""), "", function () { show(i); });
            d.setAttribute("aria-label", "شريحة " + (i + 1));
            dotBox.appendChild(d);
            dots.push(d);
        });

        if (slides.length > 1) {
            stage.appendChild(btn("promo-arrow prev", "›", function () { show(cur - 1); }));
            stage.appendChild(btn("promo-arrow next", "‹", function () { show(cur + 1); }));
            stage.appendChild(dotBox);

            stage.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
            stage.addEventListener("touchend", function (e) {
                if (startX === null) return;
                const dx = e.changedTouches[0].clientX - startX;
                startX = null;
                if (Math.abs(dx) > 40) show(dx < 0 ? cur + 1 : cur - 1);
            });

            setInterval(function () {
                const r = stage.getBoundingClientRect();
                const inView = r.bottom > 0 && r.top < window.innerHeight;
                if (inView && !document.hidden) show(cur + 1);
            }, 4500);
        }

        sec.appendChild(stage);
        return sec;
    }

    // ---------- بطاقة الترحيب ----------
    function buildHero() {
        const hdr = $("header");
        const h1 = hdr ? $("h1", hdr) : null;
        const p = hdr ? $("p", hdr) : null;
        const img = hdr ? $("img", hdr) : null;

        const sec = el("section", "hero reveal");
        sec.id = "hero";

        if (img && img.getAttribute("src")) {
            const logo = el("img", "hero-logo");
            logo.src = img.getAttribute("src");
            logo.alt = "";
            logo.addEventListener("error", function () { logo.style.display = "none"; });
            sec.appendChild(logo);
        }

        sec.appendChild(el("div", "hero-kicker", h1 ? h1.textContent.trim() : "مرحبًا بك في متجرنا 💜"));
        sec.appendChild(el("div", "hero-title", "PIXEL STORE"));
        sec.appendChild(el("p", "", p ? p.textContent.trim() : "وجهتك الأولى في صناعة المحتوى"));

        const row = el("div", "hero-btns");
        row.appendChild(btn("hero-btn primary", "تصفح المنتجات", function () { go(section); }));
        row.appendChild(btn("hero-btn ghost", "اكتشف العروض", function () { go(document.getElementById("offers")); }));
        sec.appendChild(row);
        return sec;
    }

    // ---------- العروض ----------
    function updateOffersStatus() {
        const s = document.getElementById("offersStatus");
        if (!s) return;
        const n = typeof cartCount === "function" ? cartCount() : 0;
        const pct = typeof cartDiscountPct === "function" ? cartDiscountPct() : 0;
        s.textContent = n === 0 ? "🛍️ أضف منتجات لسلتك وشاهد خصمك يتحدث مباشرة"
            : pct ? "✅ في سلتك " + n + " قطعة — خصمك الحالي " + pct + "%"
            : "🛍️ في سلتك قطعة واحدة — أضف قطعة ثانية لتحصل على خصم 2%";
    }

    function buildOffers() {
        const sec = el("section", "offers reveal");
        sec.id = "offers";
        sec.appendChild(el("h2", "", "العروض 🎁"));

        const grid = el("div", "offer-grid");
        [["2", "عند شراء 2-3 قطع"], ["3", "عند شراء 4 قطع فأكثر"]].forEach(function (o) {
            const t = el("div", "offer-tile");
            const pct = el("div", "offer-pct", o[0]);
            pct.appendChild(el("small", "", "%"));
            t.appendChild(pct);
            t.appendChild(el("div", "offer-lbl", "خصم"));
            t.appendChild(el("p", "", o[1]));
            grid.appendChild(t);
        });
        sec.appendChild(grid);

        const st = el("div", "offer-status");
        st.id = "offersStatus";
        sec.appendChild(st);
        return sec;
    }

    // ---------- لماذا PIXEL ----------
    function buildWhy() {
        const sec = el("section", "why reveal");
        sec.id = "why";
        sec.appendChild(el("h2", "", "لماذا PIXEL؟ 💜"));

        const grid = el("div", "why-grid");
        [
            ["🚚", "توصيل لجميع المدن", "وسعر التوصيل يظهر لك قبل تأكيد الطلب"],
            ["🛡️", "منتجات مضمونة", "جودة عالية ومنتجات مختارة بعناية"],
            ["🎁", "خصم على الكمية", "2% لـ2-3 قطع • 3% لـ4 قطع فأكثر"],
            ["💬", "دعم عبر الواتساب", "تواصل معنا لأي استفسار قبل الطلب"]
        ].forEach(function (w) {
            const c = el("div", "why-card");
            c.appendChild(el("span", "why-ico", w[0]));
            c.appendChild(el("b", "", w[1]));
            c.appendChild(el("p", "", w[2]));
            grid.appendChild(c);
        });
        sec.appendChild(grid);
        return sec;
    }

    // ---------- تجميع الصفحة الرئيسية ----------
    const old = document.getElementById("why");
    if (old) old.remove();

    const landing = el("div");
    landing.id = "landing";
    [].forEach(function (s) {
        if (s) landing.appendChild(s);
    });
    section.parentNode.insertBefore(landing, section);

    // ---------- المنتجات: عنوان + فلاتر ----------
    const h2 = $("h2", section);
    if (h2) h2.textContent = "المنتجات";

    $$(".sort-row").forEach(function (x) { x.remove(); });
    ["favBar", "noResults"].forEach(function (id) {
        const x = document.getElementById(id);
        if (x) x.remove();
    });

    const filters = el("div", "filters");
    const sel = el("select");
    sel.id = "sortSel";
    [["def", "الافتراضي"], ["new", "الأحدث أولًا"], ["asc", "السعر: الأقل"], ["desc", "السعر: الأعلى"]].forEach(function (o) {
        const op = el("option", "", o[1]);
        op.value = o[0];
        sel.appendChild(op);
    });
    const mp = el("input");
    mp.id = "maxPrice";
    mp.type = "text";
    mp.inputMode = "numeric";
    mp.placeholder = "أعلى سعر (د.ل)";
    mp.setAttribute("autocomplete", "off");
    filters.appendChild(sel);
    filters.appendChild(mp);

    const favBar = el("div", "fav-bar");
    favBar.id = "favBar";
    favBar.style.display = "none";
    favBar.appendChild(el("span", "", "❤️ تعرض المفضلة فقط"));
    favBar.appendChild(btn("", "عرض كل المنتجات", function () { setFavOnly(false); }));

    const noRes = el("div", "no-results");
    noRes.id = "noResults";
    noRes.style.display = "none";

    const catBar = $(".cat-bar", section);
    const after = catBar || h2;
    if (after) {
        after.insertAdjacentElement("afterend", noRes);
        after.insertAdjacentElement("afterend", favBar);
        after.insertAdjacentElement("afterend", filters);
    }

    function applySort(v) {
        $$(".product-card").sort(function (a, b) {
            if (v === "asc") return priceOf(a) - priceOf(b);
            if (v === "desc") return priceOf(b) - priceOf(a);
            if (v === "new") return b.dataset.idx - a.dataset.idx;
            return a.dataset.idx - b.dataset.idx;
        }).forEach(function (c) { section.appendChild(c); });
    }

    sel.addEventListener("change", function () { applySort(sel.value); });
    mp.addEventListener("input", function () { window.searchProducts(); });

    // البحث + التصنيف + المفضلة + أعلى سعر
    window.searchProducts = function () {
        const si = document.getElementById("searchInput");
        const q = (si ? si.value : "").trim().toLowerCase();
        const cat = (typeof activeCat !== "undefined") ? activeCat : "all";
        const maxRaw = String(mp.value || "").replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); });
        const max = parseFloat(maxRaw);
        let shown = 0;

        $$(".product-card").forEach(function (c) {
            const h3 = $("h3", c);
            const title = h3 ? h3.innerText.toLowerCase() : "";
            const content = c.innerText.toLowerCase();

            const okText = !q || title.includes(q) || content.includes(q);
            const okCat = cat === "all" || c.dataset.cat === cat;
            const okFav = !favOnly || favs.has(c.id);
            const okPrice = !(max > 0) || priceOf(c) <= max;

            if (okText && okCat && okFav && okPrice) {
                c.style.display = "block";
                c.classList.add("show");
                shown++;
            } else {
                c.style.display = "none";
            }
        });

        noRes.style.display = shown ? "none" : "block";
        noRes.textContent = (favOnly && !favs.size)
            ? "لا توجد منتجات في المفضلة بعد ❤️ اضغط على القلب في أي منتج لإضافته"
            : "لا توجد منتجات مطابقة";
    };

    function setFavOnly(on) {
        favOnly = on;
        favBar.style.display = on ? "flex" : "none";
        const b = $('#appNav [data-act="fav"]');
        if (b) b.classList.toggle("active", on);
        window.searchProducts();
    }

    // ---------- عدّاد السلة ----------
    window.updateCartBadge = function () {
        const n = typeof cartCount === "function" ? cartCount() : 0;
        ["cartCount", "topCartCount"].forEach(function (id) {
            const e = document.getElementById(id);
            if (e) e.textContent = n;
        });
        const nb = document.getElementById("navCartCount");
        if (nb) {
            nb.textContent = n;
            nb.style.display = n ? "flex" : "none";
        }
        updateOffersStatus();
    };

    // ---------- واجهة التواصل (تقرأ روابطك من قسم "تواصل معنا" في الصفحة) ----------
    const contactSheet = el("div", "px-sheet");
    contactSheet.id = "contactSheet";

    function openContact() {
        contactSheet.classList.add("open");
        document.body.classList.add("cart-open");
    }

    function closeContact() {
        contactSheet.classList.remove("open");
        document.body.classList.remove("cart-open");
    }

    (function buildContact() {
        const back = el("div", "px-backdrop");
        back.addEventListener("click", closeContact);

        const box = el("div", "px-box");
        box.appendChild(el("div", "px-handle"));

        const head = el("div", "px-head");
        head.appendChild(el("h3", "", "تواصل معنا 💬"));
        head.appendChild(btn("px-close", "✕", closeContact));
        box.appendChild(head);
        box.appendChild(el("p", "px-sub", "اختر الطريقة الأنسب لك، ويسعدنا خدمتك"));

        const SUB = { wa: "راسلنا مباشرة على واتساب", ig: "تابعنا على إنستغرام", fb: "صفحتنا على فيسبوك", tk: "تابعنا على تيك توك" };
        const ORDER = ["wa", "ig", "fb", "tk"];
        const list = el("div", "px-list");

        const found = $$("#contact a.social").map(function (a) {
            const m = a.className.match(/\b(ig|fb|tk|wa)\b/);
            const nm = $(".s-name", a);
            const svg = $("svg", a);
            return { k: m ? m[1] : "wa", href: a.getAttribute("href"), name: nm ? nm.textContent : "", svg: svg ? svg.outerHTML : "" };
        });

        if (!found.length && typeof whatsappNumber !== "undefined") {
            found.push({ k: "wa", href: "https://wa.me/" + whatsappNumber, name: "واتساب", svg: "" });
        }

        found.sort(function (a, b) { return ORDER.indexOf(a.k) - ORDER.indexOf(b.k); }).forEach(function (f) {
            const row = el("a", "px-row " + f.k);
            row.href = f.href;
            row.target = "_blank";
            row.rel = "noopener";

            const ico = el("span", "px-ico");
            ico.innerHTML = f.svg;
            row.appendChild(ico);

            const tx = el("span", "px-tx");
            tx.appendChild(el("b", "", f.name));
            tx.appendChild(el("small", "", SUB[f.k] || ""));
            row.appendChild(tx);

            row.appendChild(el("span", "px-go", "‹"));
            list.appendChild(row);
        });

        box.appendChild(list);
        contactSheet.appendChild(back);
        contactSheet.appendChild(box);
        document.body.appendChild(contactSheet);
    })();

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeContact();
    });

    // زر "متابعة التسوق" داخل السلة
    const cartFoot = $(".cart-foot");
    if (cartFoot && !$(".cart-continue", cartFoot)) {
        cartFoot.appendChild(btn("cart-continue", "متابعة التسوق", function () { closeCart(); }));
    }

    // ---------- الشريط السفلي (4 أزرار + سلة بارزة) ----------
    const oldNav = document.getElementById("bottomNav");
    if (oldNav) oldNav.remove();

    const nav = el("div");
    nav.id = "appNav";
    nav.setAttribute("role", "navigation");

    [["home", "الرئيسية", ICON_HOME], ["orders", "طلبياتي", ICON_BOX], ["cart", "السلة", ICON_CART], ["fav", "المفضلة", ICON_HEART], ["contact", "تواصل", ICON_HEAD]].forEach(function (it) {
        const b = el("button", it[0] === "cart" ? "bn-cart" : "");
        b.type = "button";
        b.dataset.act = it[0];

        if (it[0] === "cart") {
            const wrap = el("span", "bn-hexwrap");
            const hex = el("span", "bn-hex");
            hex.innerHTML = it[2];
            wrap.appendChild(hex);
            b.appendChild(wrap);
        } else {
            const ico = el("span", "bn-ico");
            ico.innerHTML = it[2];
            b.appendChild(ico);
        }
        b.appendChild(el("span", "bn-lbl", it[1]));

        if (it[0] === "cart" || it[0] === "fav") {
            const bd = el("span", "bn-badge" + (it[0] === "fav" ? " fav" : ""), "0");
            bd.id = it[0] === "fav" ? "navFavCount" : "navCartCount";
            bd.style.display = "none";
            b.appendChild(bd);
        }
        nav.appendChild(b);
    });

    nav.addEventListener("click", function (e) {
        const b = e.target.closest("button[data-act]");
        if (!b) return;
        const act = b.dataset.act;

        if (act === "home") {
            if (window.showHome) window.showHome();
        } else if (act === "products") {
            if (window.showShop) window.showShop(null, true);
            setFavOnly(false);
            go(section);
        } else if (act === "cart") {
            openCart();
        } else if (act === "fav") {
            if (window.showFav) window.showFav();
        } else if (act === "orders") {
            if (window.openMyOrders) window.openMyOrders();
        } else if (act === "contact") {
            openContact();
        }
    });

    document.body.appendChild(nav);
    document.body.classList.add("has-nav");

    // يختفي أثناء إتمام الطلب وأثناء الكتابة (حتى لا يغطي لوحة المفاتيح)
    const ob = document.getElementById("orderBox");
    if (ob && "IntersectionObserver" in window) {
        new IntersectionObserver(function (es) { nav.classList.toggle("hide", es[0].isIntersecting); }).observe(ob);
    }
    document.addEventListener("focusin", function (e) {
        if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) nav.classList.add("kb");
    });
    document.addEventListener("focusout", function () { nav.classList.remove("kb"); });

    // ---------- ظهور تدريجي للأقسام ----------
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(function (es) {
            es.forEach(function (en) {
                if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
            });
        }, { threshold: 0.12 });
        $$(".reveal").forEach(function (r) { io.observe(r); });
    } else {
        $$(".reveal").forEach(function (r) { r.classList.add("in"); });
    }

    syncHearts();
    updateFavBadge();
    window.updateCartBadge();

})();

// ==========================================================
// لمسات احترافية: تحميل الصور بسلاسة + نافذة تفاصيل المنتج + شاشة تأكيد الطلب + زر للأعلى
// (كتلة مستقلة: الصقها في آخر script.js)
// ==========================================================
(function pxPro() {

    function $(s, r) { return (r || document).querySelector(s); }
    function $$(s, r) { return Array.from((r || document).querySelectorAll(s)); }

    function el(tag, cls, txt) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (txt !== undefined) e.textContent = txt;
        return e;
    }

    function btn(cls, txt, fn) {
        const b = el("button", cls, txt);
        b.type = "button";
        if (fn) b.addEventListener("click", fn);
        return b;
    }

    const PLACEHOLDER = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 190"><rect width="300" height="190" fill="#f3eefc"/>' +
        '<g fill="none" stroke="#b9a6dc" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">' +
        '<rect x="105" y="62" width="90" height="66" rx="12"/><circle cx="150" cy="95" r="17"/><path d="M128 62l7-12h30l7 12"/></g></svg>'
    );

    // ---------- أداء + لون شريط المتصفح ----------
    try {
        if (!$('link[rel="preconnect"][href*="ibb.co"]')) {
            const l = document.createElement("link");
            l.rel = "preconnect";
            l.href = "https://i.ibb.co";
            l.crossOrigin = "";
            document.head.appendChild(l);
        }
        if (!$('meta[name="theme-color"]')) {
            const m = document.createElement("meta");
            m.name = "theme-color";
            m.content = "#7b2cff";
            document.head.appendChild(m);
        }
    } catch (e) {}

    // ---------- الصور: هيكل تحميل + ظهور تدريجي + صورة بديلة ----------
    $$(".product-card img").forEach(function (img, i) {
        function ok() { img.classList.add("img-ok"); }
        function bad() {
            if (!img.dataset.fb) { img.dataset.fb = "1"; img.src = PLACEHOLDER; }
            else ok();
        }
        if (img.complete && img.naturalWidth > 0) ok();
        else if (img.complete) bad();
        img.addEventListener("load", ok);
        img.addEventListener("error", bad);
        if (i > 1 && !img.hasAttribute("loading")) img.loading = "lazy";
    });

    // ---------- نافذة تفاصيل المنتج ----------
    function specsOf(card) { return $("ul", card) || $("pre", card); }

    const dsheet = el("div", "px-sheet");
    dsheet.id = "detailSheet";
    document.body.appendChild(dsheet);

    function closeDetail() {
        dsheet.classList.remove("open");
        document.body.classList.remove("cart-open");
    }

    function openDetail(card) {
        const h3 = $("h3", card);
        const h4 = $("h4", card);
        const im = $("img", card);
        const specs = specsOf(card);

        dsheet.innerHTML = "";
        const back = el("div", "px-backdrop");
        back.addEventListener("click", closeDetail);

        const box = el("div", "px-box ds-box");
        box.appendChild(el("div", "px-handle"));

        const head = el("div", "px-head");
        head.appendChild(el("h3", "", h3 ? h3.textContent.trim() : ""));
        head.appendChild(btn("px-close", "✕", closeDetail));
        box.appendChild(head);

        const imgWrap = el("div", "ds-img");
        const big = el("img");
        big.alt = "";
        big.src = im ? (im.currentSrc || im.src) : "";
        imgWrap.appendChild(big);
        box.appendChild(imgWrap);

        box.appendChild(el("div", "ds-price", h4 ? h4.textContent.trim() : ""));

        if (specs) {
            const c = specs.cloneNode(true);
            c.className = "ds-specs";
            c.removeAttribute("style");
            box.appendChild(c);
        }

        const row = el("div", "ds-actions");
        const addB = $(".add-cart", card);
        const sold = !addB || addB.disabled;
        const add = btn("ds-add", sold ? "نفدت الكمية" : "🛒 أضف للسلة", function () {
            if (sold) return;
            addB.click();
            add.textContent = "✓ تمت الإضافة";
            setTimeout(function () { add.textContent = "🛒 أضف للسلة"; }, 1200);
        });
        if (sold) add.disabled = true;
        row.appendChild(add);

        const ch = $(".fav-btn", card);
        if (ch) {
            const hb = btn("ds-icon fav" + (ch.classList.contains("on") ? " on" : ""), "", function () {
                ch.click();
                hb.classList.toggle("on", ch.classList.contains("on"));
            });
            hb.innerHTML = ch.innerHTML;
            row.appendChild(hb);
        }

        const sh = $(".share-btn", card);
        if (sh) row.appendChild(btn("ds-icon", "🔗", function () { sh.click(); }));

        box.appendChild(row);
        dsheet.appendChild(back);
        dsheet.appendChild(box);
        dsheet.classList.add("open");
        document.body.classList.add("cart-open");
    }

    // المواصفات مختصرة على البطاقة + زر "عرض كل المواصفات"
    $$(".product-card").forEach(function (card) {
        const specs = specsOf(card);
        const h3 = $("h3", card);

        if (specs && !$(".more-btn", card)) {
            specs.insertAdjacentElement("afterend", btn("more-btn", "عرض كل المواصفات ‹", function () { openDetail(card); }));
        }
        if (h3) {
            h3.style.cursor = "pointer";
            h3.addEventListener("click", function () { openDetail(card); });
        }
        const img = $("img", card);
        if (img && !document.getElementById("lightbox")) {
            img.style.cursor = "pointer";
            img.addEventListener("click", function () { openDetail(card); });
        }
    });

    // إذا المواصفات قصيرة وتظهر كاملة، لا حاجة للتقصير ولا للزر
    function fitSpecs() {
        $$(".product-card").forEach(function (card) {
            const specs = specsOf(card);
            const more = $(".more-btn", card);
            if (!specs || !more || card.style.display === "none") return;
            const fits = specs.scrollHeight <= 68;
            specs.classList.toggle("fits", fits);
            more.style.display = fits ? "none" : "";
        });
    }
    window.addEventListener("load", function () { setTimeout(fitSpecs, 300); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(fitSpecs, 100); });

    // ---------- تفاعل زر "أضف للسلة" ----------
    const origAdd = window.addToCart;
    if (typeof origAdd === "function") {
        window.addToCart = function (name) {
            origAdd(name);

            let b = null;
            try {
                const t = window.event && window.event.target;
                b = t && t.closest ? t.closest(".add-cart") : null;
            } catch (e) {}

            if (b && !b.dataset.busy) {
                b.dataset.busy = "1";
                const oldTxt = b.textContent;
                b.textContent = "✓ تمت الإضافة";
                b.classList.add("added");
                setTimeout(function () {
                    b.textContent = oldTxt;
                    b.classList.remove("added");
                    delete b.dataset.busy;
                }, 1200);
            }

            $$(".top-cart, .bn-hexwrap").forEach(function (x) {
                x.classList.remove("bump");
                void x.offsetWidth;
                x.classList.add("bump");
            });
            try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {}
        };
    }

    // ---------- شاشة تأكيد بعد الطلب ----------
    const tsheet = el("div", "px-sheet");
    tsheet.id = "thanksSheet";
    document.body.appendChild(tsheet);

    function closeThanks() {
        tsheet.classList.remove("open");
        document.body.classList.remove("cart-open");
    }

    function finishOrder() {
        try { cart.length = 0; saveCart(); renderCart(); } catch (e) {}
        const ob = document.getElementById("orderBox");
        if (ob) ob.style.display = "none";
        closeThanks();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    let thanksTimer = 0;
    function showThanks(link, orderId) {
        const n = typeof cartCount === "function" ? cartCount() : 0;
        const t = typeof cartTotals === "function" ? cartTotals() : null;
        const delivery = typeof selectedDelivery !== "undefined" ? selectedDelivery : 0;
        const total = t ? t.total + delivery : 0;
        const phoneVal = (document.getElementById("phone") || {}).value || "";

        tsheet.innerHTML = "";
        const back = el("div", "px-backdrop");
        back.addEventListener("click", closeThanks);

        const box = el("div", "px-box th-box");
        box.appendChild(el("div", "px-handle"));
        box.appendChild(el("h3", "th-title", "تم استلام طلبك 🎉"));
        box.appendChild(el("div", "th-code", String(orderId)));

        const stage = el("div", "th-stage");
        const bubbles = el("div", "th-bubbles");
        const b1 = el("div", "th-bubble b1 tail", "شكراً لاختيارك متجرنا، وإن شاء الله نكونوا عند حسن ظنك ❤️");
        bubbles.appendChild(b1);
        stage.appendChild(bubbles);
        const charWrap = el("div", "th-char");
        const srcChar = document.querySelector("#chStage svg.ch");
        if (srcChar) charWrap.innerHTML = srcChar.outerHTML;
        stage.appendChild(charWrap);
        stage.appendChild(el("div", "th-ground"));
        box.appendChild(stage);

        const sum = el("div", "th-sum");
        const a = el("div");
        a.appendChild(el("span", "", "عدد القطع"));
        a.appendChild(el("b", "", String(n)));
        const b = el("div");
        b.appendChild(el("span", "", "الإجمالي شامل التوصيل"));
        const totalEl = el("b", "", total + " د.ل");
        b.appendChild(totalEl);
        sum.appendChild(a);
        sum.appendChild(b);
        box.appendChild(sum);
        box.appendChild(el("p", "th-text", "وسنتواصل معك لتأكيد الطلب. تقدر تتابعه أو تعدّله من «طلبياتي»."));
        box.appendChild(btn("th-main", "حسنًا", finishOrder));
        box.appendChild(btn("cart-continue", "رجوع للتسوق", closeThanks));

        tsheet.appendChild(back);
        tsheet.appendChild(box);
        tsheet.classList.add("open");
        document.body.classList.add("cart-open");

        clearTimeout(thanksTimer);
        thanksTimer = setTimeout(function () {
            if (!tsheet.contains(bubbles)) return;
            b1.classList.remove("tail");
            bubbles.appendChild(el("div", "th-bubble b2 tail", "وعشان ما تهربش منا، عملنالك خصم 10% على طلبيتك القادمة! 😂"));
            charWrap.classList.add("laugh");
            if (window.pxConfetti) window.pxConfetti();
            setTimeout(function () { charWrap.classList.remove("laugh"); }, 2200);
        }, 2600);

        if (typeof SUPABASE_URL !== "undefined" && phoneVal) {
            fetch(SUPABASE_URL + "/rest/v1/rpc/find_orders", {
                method: "POST",
                headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY },
                body: JSON.stringify({ p_code: String(orderId), p_phone: phoneVal })
            }).then(function (r) { return r.ok ? r.json() : null; }).then(function (list) {
                if (list && list[0] && list[0].total != null) totalEl.textContent = list[0].total + " د.ل";
            }).catch(function () {});
        }
    }

    window.showOrderThanks = function (orderId) {
        // نحسب الإجمالي قبل تفريغ السلة
        showThanks(null, orderId);
    };

    // ---------- سلة فارغة بشكل أجمل ----------
    const ce = document.getElementById("cartEmpty");
    if (ce) {
        ce.innerHTML = "";
        ce.appendChild(el("div", "ce-ico", "🛒"));
        ce.appendChild(el("b", "", "سلتك فارغة"));
        ce.appendChild(el("p", "", "أضف منتجاتك المفضلة وابدأ التسوق"));
        ce.appendChild(btn("ce-btn", "تصفح المنتجات", function () {
            if (window.showShop) { window.showShop(); return; }
            const s = $(".products");
            if (s) s.scrollIntoView({ behavior: "smooth", block: "start" });
        }));
    }

    // ---------- زر للأعلى ----------
    const top = btn("to-top", "", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    top.id = "toTop";
    top.setAttribute("aria-label", "للأعلى");
    top.innerHTML = '<svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>';
    document.body.appendChild(top);
    window.addEventListener("scroll", function () {
        top.classList.toggle("show", window.scrollY > 700);
    }, { passive: true });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { closeDetail(); closeThanks(); }
    });

})();

// ==========================================================
// نفدت الكمية: يعطّل زر الإضافة للمنتجات اللي عليها الكلاس sold-out
// ويحذفها من سلة أي زبون كان أضافها قبل ما تنفد
// ==========================================================
(function pxSoldOut() {

    const soldNames = new Set();

    document.querySelectorAll(".product-card.sold-out").forEach(function (card) {
        const b = card.querySelector(".add-cart");
        if (!b) return;

        b.disabled = true;
        b.textContent = "نفدت الكمية";

        const m = (b.getAttribute("onclick") || "").match(/addToCart\('(.*)'\)/);
        if (m) soldNames.add(m[1]);
    });

    if (soldNames.size && typeof cart !== "undefined") {
        const before = cart.length;
        for (let i = cart.length - 1; i >= 0; i--) {
            if (soldNames.has(cart[i].name)) cart.splice(i, 1);
        }
        if (cart.length !== before) {
            saveCart();
            renderCart();
            toast("تم حذف منتج نفدت كميته من سلتك");
        }
    }

})();
// ==========================================================
// الحوالة المصرفية: بيانات الحساب + رفع صورة الإيصال (اختياري)
// (كتلة مستقلة: الصقها في آخر script.js، بعد كل الكتل السابقة)
// ==========================================================
(function pxBank() {

    // ⚙️ حساباتك المصرفية: اترك الحقل فاضيًا ("") وما يظهر، وتقدر تضيف حساب ثالث بنفس الشكل
    const BANKS = [
        { name: "المصرف التجاري الوطني", holder: "", account: "091011872440014", iban: "LY84004091091011872440014" },
        { name: "مصرف النوران", holder: "", account: "", iban: "LY59024005010089051020501" }
    ];

    // ⚙️ مفتاح imgbb لرفع صور الإيصالات (مجاني من api.imgbb.com)
    // لو تركته فاضيًا: يُطلب من الزبون إرفاق الإيصال داخل محادثة واتساب بدل رفعه من الموقع
    const IMGBB_KEY = "supabase"; // لم يعد مستخدمًا: الإيصالات تُرفع إلى Supabase

    const select = document.getElementById("payment");
    if (!select) return;

    function $(s, r) { return (r || document).querySelector(s); }

    function el(tag, cls, txt) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (txt !== undefined) e.textContent = txt;
        return e;
    }

    function btn(cls, txt, fn) {
        const b = el("button", cls, txt);
        b.type = "button";
        if (fn) b.addEventListener("click", fn);
        return b;
    }

    function isBank() { return /حوال|تحويل|bank/i.test(select.value); }

    function copyText(text, msg) {
        function done() { if (typeof toast === "function") toast(msg); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done, fallback);
        } else {
            fallback();
        }
        function fallback() {
            const t = document.createElement("textarea");
            t.value = text;
            t.style.position = "fixed";
            t.style.opacity = "0";
            document.body.appendChild(t);
            t.select();
            try { document.execCommand("copy"); done(); } catch (e) {}
            t.remove();
        }
    }

    // ---------- الصندوق ----------
    const box = el("div", "bank-box");
    box.id = "bankBox";
    box.style.display = "none";

    box.appendChild(el("div", "bk-title", "🏦 بيانات الحوالة المصرفية"));
    if (BANKS.length > 1) box.appendChild(el("div", "bk-pick", "اضغط على المصرف اللي بتحوّل له (اختياري)"));

    let chosen = -1;
    const cards = [];

    BANKS.forEach(function (bk, i) {
        const card = el("div", "bk-card");
        card.appendChild(el("div", "bk-name", bk.name));

        function addRow(label, value, copyMsg) {
            if (!value) return;
            const r = el("div", "bk-row");
            r.appendChild(el("span", "bk-lbl", label));
            r.appendChild(el("span", "bk-val", value));
            if (copyMsg) r.appendChild(btn("bk-copy", "نسخ", function () { copyText(value, copyMsg); }));
            card.appendChild(r);
        }
        addRow("اسم صاحب الحساب:", bk.holder);
        addRow("رقم الحساب:", bk.account, "تم نسخ رقم الحساب ✓");
        addRow("الآيبان:", bk.iban, "تم نسخ الآيبان ✓");

        if (BANKS.length > 1) {
            card.addEventListener("click", function (e) {
                if (e.target.closest(".bk-copy")) return;
                chosen = (chosen === i) ? -1 : i;
                cards.forEach(function (c, k) { c.classList.toggle("on", k === chosen); });
            });
        }

        cards.push(card);
        box.appendChild(card);
    });

    box.appendChild(el("div", "bk-note", "ℹ️ التحويل الآن اختياري: تقدر تحوّل وترفع صورة الإيصال هنا، أو تحوّل عند الاستلام."));

    let file = null;
    let thumbUrl = "";
    let input = null;
    let prev = null;
    let msgEl = null;

    function setMsg(text, cls) {
        if (!msgEl) return;
        msgEl.textContent = text;
        msgEl.className = "bk-msg" + (cls ? " " + cls : "");
    }

    function clearFile() {
        file = null;
        if (thumbUrl) { URL.revokeObjectURL(thumbUrl); thumbUrl = ""; }
        if (input) input.value = "";
        if (prev) prev.style.display = "none";
        setMsg("");
    }

    if (IMGBB_KEY) {
        input = el("input", "bk-file");
        input.type = "file";
        input.accept = "image/*";
        input.id = "rcptInput";

        const lab = el("label", "bk-up");
        lab.htmlFor = "rcptInput";
        lab.appendChild(el("span", "bk-up-ico", "📎"));
        lab.appendChild(el("span", "", "أرفق صورة إيصال التحويل (اختياري)"));

        prev = el("div", "bk-prev");
        prev.style.display = "none";
        const thumb = el("img", "bk-thumb");
        thumb.alt = "";
        const fname = el("span", "bk-fname");
        prev.appendChild(thumb);
        prev.appendChild(fname);
        prev.appendChild(btn("bk-x", "✕", clearFile));

        msgEl = el("div", "bk-msg");

        input.addEventListener("change", function () {
            const f = input.files && input.files[0];
            if (!f) return;
            if (f.type && f.type.indexOf("image/") !== 0) {
                clearFile();
                setMsg("اختر صورة فقط (JPG أو PNG)", "err");
                return;
            }
            clearFile();
            file = f;
            thumbUrl = URL.createObjectURL(f);
            thumb.src = thumbUrl;
            fname.textContent = f.name;
            prev.style.display = "flex";
            setMsg("✅ تم اختيار الصورة، وستُرسل مع طلبك", "ok");
        });

        box.appendChild(input);
        box.appendChild(lab);
        box.appendChild(prev);
        box.appendChild(msgEl);
    } else {
        box.appendChild(el("div", "bk-hint", "📎 بعد فتح واتساب، أرفق صورة إيصال التحويل في المحادثة (اختياري)."));
    }

    select.insertAdjacentElement("afterend", box);

    function sync() { box.style.display = isBank() ? "block" : "none"; }
    select.addEventListener("change", sync);
    sync();

    // ---------- رفع الإيصال (ضغط الصورة ثم رفعها إلى Supabase) ----------
    function compress(f) {
        return new Promise(function (resolve, reject) {
            const img = new Image();
            const url = URL.createObjectURL(f);
            img.onload = function () {
                const max = 1200;
                const sc = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
                const c = document.createElement("canvas");
                c.width = Math.max(1, Math.round(img.naturalWidth * sc));
                c.height = Math.max(1, Math.round(img.naturalHeight * sc));
                c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
                URL.revokeObjectURL(url);
                c.toBlob(function (b) { b ? resolve(b) : reject(new Error("img")); }, "image/jpeg", 0.75);
            };
            img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("img")); };
            img.src = url;
        });
    }

    function uploadReceipt(f) {
        return compress(f).then(function (blob) {
            const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
            const timer = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
            const name = Date.now() + "-" + Math.random().toString(36).slice(2, 10) + ".jpg";
            return fetch(SUPABASE_URL + "/storage/v1/object/receipts/" + name, {
                method: "POST",
                headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY, "Content-Type": "image/jpeg" },
                body: blob,
                signal: ctl ? ctl.signal : undefined
            }).then(function (r) {
                clearTimeout(timer);
                if (!r.ok) throw new Error("upload");
                return SUPABASE_URL + "/storage/v1/object/public/receipts/" + name;
            });
        });
    }

    // ---------- ملاحظات الحوالة المصرفية (المصرف + رابط الإيصال) ----------
    const prevSend = window.submitOrder;
    if (typeof prevSend !== "function") return;

    function val(id) { const e = document.getElementById(id); return e ? e.value.trim() : ""; }

    function notesFor(receiptUrl) {
        let n = "";
        if (chosen >= 0) n += "المصرف: " + BANKS[chosen].name;
        n += receiptUrl
            ? "\nإيصال التحويل: " + receiptUrl
            : "\nالتحويل: عند الاستلام (أو سيرسل الإيصال لاحقًا)";
        return n.trim();
    }

    window.submitOrder = function () {
        if (!isBank()) { prevSend(); return; }

        const valid = val("name") && /^\d{10}$/.test(val("phone")) && typeof selectedCity !== "undefined" && selectedCity && typeof cart !== "undefined" && cart.length;
        if (!valid) { prevSend(); return; }
        if (!file || !IMGBB_KEY) { prevSend({ notes: notesFor(null) }); return; }

        const submit = $(".ob-submit");
        const oldTxt = submit ? submit.textContent : "";
        if (submit) { submit.disabled = true; submit.textContent = "جاري رفع الإيصال..."; }
        setMsg("⏳ جاري رفع الإيصال، لحظات...", "");

        function finish() { if (submit) { submit.disabled = false; submit.textContent = oldTxt; } }

        uploadReceipt(file).then(function (url) {
            finish();
            prevSend({ notes: notesFor(url) });
            clearFile();
        }).catch(function () {
            finish();
            setMsg("تعذّر رفع الإيصال، أكملنا طلبك بدونه، وتقدر ترسله لنا لاحقًا.", "err");
            prevSend({ notes: notesFor(null) });
        });
    };

})();

// ==========================================================
// مع كل طلب + رؤيتنا ورسالتنا وقيمنا وشخصية العلامة
// (كتلة مستقلة: الصقها في آخر script.js)
// ==========================================================
(function pxBrand() {

    // ⚙️ مع كل طلب (عدّل النصوص كما تريد، ويمكنك إضافة تفاصيل مثل مدة الضمان)
    const PERKS = [
        { icon: "📘", title: "شرح استخدام وتشغيل", text: "شرح واضح لاستخدام المنتج وتشغيله يرافق طلبك." },
        { icon: "🛡️", title: "ضمان عيوب مصنعية", text: "نضمن لك منتجك ضد العيوب المصنعية." },
        { icon: "🤝", title: "متابعة بعد البيع", text: "نتابع معك بعد الاستلام ونساعدك في أي استفسار." }
    ];

    // ⚙️ هوية العلامة
    const VISION = "أن تصبح PIXEL وجهة موثوقة لصناع المحتوى في ليبيا للحصول على معدات تساعدهم على تطوير أعمالهم.";
    const MISSION = "توفير معدات مختارة بعناية، وتجربة شراء احترافية، ومساعدة صناع المحتوى في اختيار الأدوات المناسبة لهم.";
    const VALUES = [
        ["💎", "الجودة", "لا نبيع منتجاً لا نثق به."],
        ["🤝", "الثقة", "الوضوح والصدق في كل تعامل."],
        ["🔍", "الاحترافية", "نهتم بالتفاصيل الصغيرة."],
        ["🚀", "التطور", "نواكب أدوات صناعة المحتوى."],
        ["💬", "خدمة العميل", "علاقتنا بالعميل لا تنتهي عند البيع."]
    ];
    const PERSONALITY = ["احترافية", "عصرية", "تقنية", "موثوقة", "قريبة من صانع المحتوى"];

    function $(s, r) { return (r || document).querySelector(s); }

    function el(tag, cls, txt) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (txt !== undefined) e.textContent = txt;
        return e;
    }

    function go(node) {
        if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // ---------- مع كل طلب ----------
    const perks = el("section", "perks reveal");
    perks.id = "perks";
    perks.appendChild(el("h2", "", "مع كل طلب 🎁"));

    const list = el("div", "perk-list");
    PERKS.forEach(function (p, i) {
        const c = el("div", "perk");
        c.appendChild(el("span", "perk-ico", p.icon));
        const t = el("div", "perk-tx");
        t.appendChild(el("b", "", p.title));
        t.appendChild(el("p", "", p.text));
        c.appendChild(t);
        c.appendChild(el("span", "perk-n", String(i + 1)));
        list.appendChild(c);
    });
    perks.appendChild(list);

    const more = el("button", "perk-more", "تعرّف على PIXEL ‹");
    more.type = "button";
    more.addEventListener("click", function () { go(document.getElementById("brand") || document.getElementById("about")); });
    perks.appendChild(more);

    const why = document.getElementById("why");
    const products = $(".products");
    // (الأقسام صارت جزءًا من واجهة الترحيب الجديدة، فلا تُدرج هنا)

    // ---------- شريط صغير داخل بوكس الطلب ----------
    const note = $("#orderBox .ob-note");
    if (note) {
        const strip = el("div", "perk-strip");
        strip.appendChild(el("div", "ps-head", "🎁 مع طلبك"));
        const chips = el("div", "ps-chips");
        PERKS.forEach(function (p) { chips.appendChild(el("span", "ps-chip", p.icon + " " + p.title)); });
        strip.appendChild(chips);
        note.insertAdjacentElement("beforebegin", strip);
    }

    // ---------- رؤيتنا ورسالتنا وقيمنا ----------
    const brand = el("section", "brand reveal");
    brand.id = "brand";
    brand.appendChild(el("h2", "", "هوية PIXEL"));

    function bigCard(icon, title, tag, text) {
        const c = el("div", "bv-card");
        const head = el("div", "bv-head");
        head.appendChild(el("span", "bv-ico", icon));
        const t = el("div", "bv-t");
        t.appendChild(el("b", "", title));
        t.appendChild(el("small", "", tag));
        head.appendChild(t);
        c.appendChild(head);
        c.appendChild(el("p", "", text));
        return c;
    }
    brand.appendChild(bigCard("🔭", "رؤيتنا", "VISION", VISION));
    brand.appendChild(bigCard("🎯", "رسالتنا", "MISSION", MISSION));

    const vh = el("div", "bv-sub");
    vh.appendChild(el("b", "", "قيمنا"));
    vh.appendChild(el("small", "", "VALUES"));
    brand.appendChild(vh);

    const grid = el("div", "val-grid");
    VALUES.forEach(function (v) {
        const c = el("div", "val-card");
        c.appendChild(el("span", "val-ico", v[0]));
        c.appendChild(el("b", "", v[1]));
        c.appendChild(el("p", "", v[2]));
        grid.appendChild(c);
    });
    brand.appendChild(grid);

    const ph = el("div", "bv-sub");
    ph.appendChild(el("b", "", "شخصية العلامة"));
    ph.appendChild(el("small", "", "BRAND PERSONALITY"));
    brand.appendChild(ph);

    const chips = el("div", "pers-chips");
    PERSONALITY.forEach(function (w) { chips.appendChild(el("span", "pers-chip", w)); });
    brand.appendChild(chips);

    const about = document.getElementById("about");
    const contact = document.getElementById("contact");
    // (قسم الهوية صار في واجهة الترحيب)

    // ---------- ظهور تدريجي ----------
    const items = [perks, brand];
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(function (es) {
            es.forEach(function (en) {
                if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
            });
        }, { threshold: 0.08 });
        items.forEach(function (s) { io.observe(s); });
    } else {
        items.forEach(function (s) { s.classList.add("in"); });
    }
})();


// ==========================================================
// طلبياتي: عرض الطلب بالرقم أو الهاتف أو الاثنين.
// التعديل والإلغاء فقط لمن يملك رقم الطلب ورقم الهاتف معًا.
// ==========================================================
(function pxMyOrders() {
    const KEY = "pixel_orders";
    const LBL = { new: "جديد", preparing: "قيد التجهيز", shipping: "قيد التوصيل", delivered: "تم التوصيل", cancelled: "ملغي" };

    function h(tag, cls, text) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text != null) e.textContent = text;
        return e;
    }
    function digits(s) {
        return String(s || "")
            .replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); })
            .replace(/[۰-۹]/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹".indexOf(d); })
            .replace(/\D/g, "");
    }
    function saved() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
    function store(l) { try { localStorage.setItem(KEY, JSON.stringify(l.slice(0, 20))); } catch (e) {} }
    function sig(x) { return (x.code || "") + "|" + digits(x.phone || ""); }
    function remember(item) {
        const k = sig(item);
        const l = saved().filter(function (x) { return sig(x) !== k; });
        l.unshift(item);
        store(l);
    }
    window.pxSaveOrder = function (code, phone) { remember({ code: code, phone: phone }); setTimeout(function () { refresh(); }, 400); };

    async function rpc(fn, body) {
        const r = await fetch(SUPABASE_URL + "/rest/v1/rpc/" + fn, {
            method: "POST",
            headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY },
            body: JSON.stringify(body)
        });
        const t = await r.text();
        if (!r.ok) throw new Error(t);
        return t ? JSON.parse(t) : null;
    }

    let products = null;
    async function loadProducts() {
        if (products) return products;
        try {
            const r = await fetch(SUPABASE_URL + "/rest/v1/products?select=name,price&active=eq.true&or=(stock.is.null,stock.gt.0)&order=name.asc",
                { headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY } });
            products = r.ok ? await r.json() : [];
        } catch (e) { products = []; }
        return products;
    }

    const sheet = h("div", "px-sheet");
    sheet.id = "myOrdersSheet";
    document.body.appendChild(sheet);

    function close() { sheet.classList.remove("open"); document.body.classList.remove("cart-open"); }

    function errText(e) {
        const m = String(e && e.message || "");
        if (m.indexOf("locked") !== -1) return "لم يعد هذا الإجراء ممكنًا على طلبك بحالته الحالية.";
        if (m.indexOf("out of stock") !== -1) return "نفدت كمية أحد المنتجات المطلوبة.";
        if (m.indexOf("unknown product") !== -1) return "أحد المنتجات غير متوفر حاليًا.";
        return "تعذّر تنفيذ العملية، حاول مرة ثانية.";
    }

    function card(entry) {
        const wrap = h("div", "mo-card");
        let editing = false, items = [];

        function draw() {
            const o = entry.data;
            wrap.textContent = "";
            const head = h("div", "mo-head");
            head.append(h("span", "", "طلب " + o.code), h("span", "mo-badge " + o.status, LBL[o.status] || o.status));
            wrap.appendChild(head);
            const meta = h("div", "mo-meta");
            [new Date(o.created_at).toLocaleDateString("ar-LY"), o.city, o.payment].forEach(function (t) { if (t) meta.appendChild(h("span", "", t)); });
            wrap.appendChild(meta);
            if (o.status !== "cancelled") {
                const order = ["new", "preparing", "shipping", "delivered"], cur = order.indexOf(o.status);
                const bars = h("div", "mo-steps"), labs = h("div", "mo-stl");
                order.forEach(function (k, i) {
                    bars.appendChild(h("i", (i <= cur ? "on " : "") + (i === cur ? "cur" : "")));
                    labs.appendChild(h("span", i === cur ? "cur" : "", LBL[k]));
                });
                wrap.appendChild(bars); wrap.appendChild(labs);
            }

            if (!editing) {
                o.items.forEach(function (i) { wrap.appendChild(h("div", "", "• " + i.name + " × " + i.qty)); });
                wrap.appendChild(h("div", "", "الإجمالي: " + o.total + " د.ل (شامل التوصيل)"));

                const canEdit = o.status === "new" || o.status === "preparing";
                const canCancel = canEdit || o.status === "shipping";
                if (!entry.full) {
                    if (canCancel) wrap.appendChild(h("div", "mo-note", "للتعديل أو الإلغاء، ابحث برقم هاتفك."));
                    return;
                }
                if (canCancel) {
                    const a = h("div", "mo-acts");
                    if (canEdit) {
                        const eb = h("button", "mo-btn", "تعديل الطلب");
                        eb.onclick = async function () { items = o.items.map(function (i) { return { name: i.name, qty: i.qty }; }); editing = true; await loadProducts(); draw(); };
                        a.appendChild(eb);
                    }
                    const cb = h("button", "mo-btn red", "إلغاء الطلب");
                    cb.onclick = async function () {
                        if (!confirm("هل تريد إلغاء الطلب " + o.code + "؟")) return;
                        try { entry.data = await rpc("cancel_my_order", { p_id: o.id, p_phone: digits(entry.phone) }); draw(); }
                        catch (e) { alert(errText(e)); refresh(); }
                    };
                    a.appendChild(cb);
                    wrap.appendChild(a);
                    if (o.status === "shipping") wrap.appendChild(h("div", "mo-note", "طلبك قيد التوصيل، يمكنك إلغاؤه فقط ولا يمكن تعديله."));
                }
                return;
            }

            items.forEach(function (it, idx) {
                const r = h("div", "mo-row");
                const minus = h("button", "mo-q", "−"), plus = h("button", "mo-q", "+"), del = h("button", "mo-q", "✕");
                minus.onclick = function () { if (it.qty > 1) { it.qty--; draw(); } };
                plus.onclick = function () { if (it.qty < 50) { it.qty++; draw(); } };
                del.onclick = function () { items.splice(idx, 1); draw(); };
                r.append(h("span", "", it.name), minus, h("b", "", String(it.qty)), plus, del);
                wrap.appendChild(r);
            });

            const sel = h("select");
            const ph = h("option", "", "➕ إضافة منتج..."); ph.value = ""; sel.appendChild(ph);
            (products || []).forEach(function (p) {
                if (items.some(function (i) { return i.name === p.name; })) return;
                const op = h("option", "", p.name + " — " + p.price + " د.ل"); op.value = p.name; sel.appendChild(op);
            });
            sel.onchange = function () { if (sel.value) { items.push({ name: sel.value, qty: 1 }); draw(); } };
            wrap.appendChild(h("div", "mo-form")).appendChild(sel);

            const msg = h("div", "mo-msg"); wrap.appendChild(msg);
            const a = h("div", "mo-acts");
            const sv = h("button", "mo-btn", "حفظ التعديلات");
            sv.onclick = async function () {
                if (!items.length) { msg.textContent = "الطلب لازم يحتوي على منتج واحد على الأقل، أو اضغط «إلغاء الطلب»."; return; }
                sv.disabled = true; sv.textContent = "جاري الحفظ...";
                try { entry.data = await rpc("update_my_order", { p_id: o.id, p_phone: digits(entry.phone), p_items: items }); editing = false; draw(); }
                catch (e) { msg.textContent = errText(e); sv.disabled = false; sv.textContent = "حفظ التعديلات"; if (String(e.message).indexOf("locked") !== -1) refresh(); }
            };
            const bk = h("button", "mo-btn light", "رجوع");
            bk.onclick = function () { editing = false; draw(); };
            a.append(sv, bk); wrap.appendChild(a);
        }
        draw();
        return wrap;
    }

    let listBox = null, entries = [], failed = 0;

    async function refresh() {
        const map = {};
        failed = 0;
        await Promise.all(saved().map(async function (s) {
            try {
                const list = await rpc("find_orders", { p_code: s.code ? String(s.code) : null, p_phone: s.phone ? digits(s.phone) : null });
                (list || []).forEach(function (d) {
                    const prev = map[d.id];
                    if (prev && prev.full && !d.full) return;
                    map[d.id] = { phone: s.phone, full: !!d.full, data: d };
                });
            } catch (e) { failed++; console.error("find_orders failed", e); }
        }));
        entries = Object.keys(map).map(function (k) { return map[k]; })
            .sort(function (a, b) { return b.data.id - a.data.id; });
        paint();
    }

    const mounts = [];
    function paintInto(box) {
        box.textContent = "";
        if (failed) {
            const n = h("div", "mo-note", "تعذّر تحميل بعض طلباتك المحفوظة. تأكد من الاتصال ثم اضغط إعادة المحاولة.");
            const rb = h("button", "mo-btn light", "إعادة المحاولة"); rb.style.marginTop = "8px"; rb.style.width = "100%";
            rb.onclick = function () { box.textContent = ""; box.appendChild(h("p", "th-text", "جاري التحميل...")); refresh(); };
            n.appendChild(rb); box.appendChild(n);
        }
        if (!entries.length && !failed) box.appendChild(h("p", "th-text", "لا توجد طلبات محفوظة على هذا الجهاز. ابحث عن طلبك برقم هاتفك."));
        entries.forEach(function (e) { box.appendChild(card(e)); });
    }
    function paint() {
        if (listBox) paintInto(listBox);
        mounts.forEach(paintInto);
    }
    window.pxMountOrders = {
        add: function (c) { if (c && mounts.indexOf(c) === -1) mounts.push(c); },
        refresh: function () { refresh(); }
    };

    async function open() {
        sheet.textContent = "";
        const back = h("div", "px-backdrop"); back.addEventListener("click", close);
        const box = h("div", "px-box mo-box");
        const top = h("div", "mo-top");
        const bk = h("button", "mo-back", "→ رجوع"); bk.type = "button"; bk.onclick = close;
        top.appendChild(bk); top.appendChild(h("h3", "mo-title", "طلبياتي"));
        box.appendChild(top);
        const wrapPage = h("div", "mo-wrap"); box.appendChild(wrapPage);
        listBox = h("div"); wrapPage.appendChild(listBox);
        listBox.appendChild(h("p", "th-text", "جاري التحميل..."));

        const f = h("div", "mo-form");
        f.appendChild(h("b", "", "ابحث عن طلب"));
        f.appendChild(h("div", "th-text", "اكتب رقم هاتفك لتشاهد طلباتك وتعدّلها، أو رقم الطلب (مثل pixel678) لمتابعة الحالة فقط."));
        const ph = h("input"); ph.type = "tel"; ph.placeholder = "رقم الهاتف";
        const no = h("input"); no.type = "tel"; no.placeholder = "رقم الطلب (مثال: pixel678)";
        const msg = h("div", "mo-msg");
        const go = h("button", "mo-btn", "عرض الطلب"); go.style.marginTop = "8px"; go.style.width = "100%";
        go.onclick = async function () {
            msg.textContent = "";
            let phone = digits(ph.value), code = digits(no.value);
            if (code.length >= 7 && phone.length < 7) { const t = phone; phone = code; code = t; }
            if (code && code.length < 3) { msg.textContent = "رقم الطلب غير مكتمل (مثال: pixel678)."; return; }
            code = code ? code.slice(-3) : null;
            if (phone && phone.length < 7) { msg.textContent = "رقم الهاتف قصير، تأكد منه."; return; }
            if (!code && !phone) { msg.textContent = "اكتب رقم الهاتف أو رقم الطلب."; return; }
            try {
                const list = await rpc("find_orders", { p_code: code, p_phone: phone || null });
                if (!list || !list.length) { msg.textContent = "لم نجد طلبًا بهذه البيانات."; return; }
                remember({ code: code, phone: phone || null });
                no.value = ""; ph.value = "";
                await refresh();
            } catch (e) { console.error(e); msg.textContent = "تعذّر الاتصال، حاول مرة ثانية."; }
        };
        f.append(ph, no, go, msg);
        wrapPage.appendChild(f);

        sheet.append(back, box);
        sheet.classList.add("open");
        document.body.classList.add("cart-open");
        refresh();
    }
    window.openMyOrders = open;

    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();


// ==========================================================
// رقم الهاتف: 10 أرقام فقط (يحوّل الأرقام العربية ويمنع الحروف)
// ==========================================================
(function pxPhoneInput() {
    const el = document.getElementById("phone");
    if (!el) return;
    el.setAttribute("inputmode", "numeric");
    el.setAttribute("maxlength", "10");
    el.setAttribute("placeholder", "رقم الهاتف (10 أرقام)");
    el.addEventListener("input", function () {
        const v = el.value
            .replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); })
            .replace(/[۰-۹]/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹".indexOf(d); })
            .replace(/\D/g, "")
            .slice(0, 10);
        if (v !== el.value) el.value = v;
    });
})();


// ==========================================================
// الصفحة الرئيسية: أقسام + "تسوق المنتجات" + عروض
// ==========================================================
(function pxHome() {
    const body = document.body;
    const shop = document.getElementById("view-shop");
    const home = document.getElementById("view-home");

    function anim(e) { if (!e) return; e.classList.remove("view-in"); void e.offsetWidth; e.classList.add("view-in"); }
    function push(hash) { try { history.pushState(hash ? { shop: 1 } : null, "", hash || (location.pathname + location.search)); } catch (e) {} }

    function reduced() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
    function stagger() {
        let i = 0;
        document.querySelectorAll("#view-shop .shop-band, #view-shop .cat-bar, #view-shop .product-card").forEach(function (e) {
            if (e.offsetHeight === 0) return;
            e.classList.remove("px-pop"); void e.offsetWidth;
            e.style.animationDelay = Math.min(i * 40, 700) + "ms";
            e.classList.add("px-pop"); i++;
        });
    }
    function swap(cb) { if (reduced() || !window.pxTransition) cb(); else window.pxTransition(cb); }

    // واجهة الترحيب واجهة مستقلة، والتسوق واجهة ثانية (مع انتقال بكسلي ناعم)
    window.showShop = function (cat, keepScroll) {
        const was = body.classList.contains("shop-mode");
        function apply() {
            body.classList.add("shop-mode");
            const target = cat || "all";
            if (typeof activeCat !== "undefined" && activeCat !== target) {
                const b = document.querySelector('.cat-bar .cat[data-cat="' + target + '"]');
                if (b) b.click();
            }
        }
        if (was) { apply(); return; }
        if (keepScroll) { apply(); push("#shop"); anim(shop); stagger(); return; }   // من الشريط السفلي: فوري
        swap(function () { apply(); push("#shop"); window.scrollTo(0, 0); anim(shop); stagger(); });
    };
    window.showHome = function () {
        if (!body.classList.contains("shop-mode")) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
        swap(function () {
            body.classList.remove("shop-mode");
            push("");
            window.scrollTo(0, 0);
            anim(home);
            if (window.pxReplayWelcome) window.pxReplayWelcome();
        });
    };
    window.goHome = function (id) {
        const was = body.classList.contains("shop-mode");
        body.classList.remove("shop-mode");
        if (was) push("");
        anim(home);
        setTimeout(function () {
            const t = document.getElementById(id);
            if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
    };
    window.addEventListener("popstate", function () {
        body.classList.toggle("shop-mode", location.hash === "#shop" || /^#p-/.test(location.hash));
        window.scrollTo(0, 0);
    });
    if (/^#(p-|shop)/.test(location.hash)) body.classList.add("shop-mode");

    // شريط عنوان واجهة التسوق (الرئيسية / جميع المنتجات)
    if (shop && !shop.querySelector(".shop-band")) {
        const band = document.createElement("div");
        band.className = "shop-band";
        const bc = document.createElement("div");
        bc.className = "shop-bc";
        const a = document.createElement("a");
        a.href = "#"; a.textContent = "الرئيسية";
        a.onclick = function (e) { e.preventDefault(); window.showHome(); };
        bc.appendChild(a);
        bc.appendChild(document.createTextNode("  /  جميع المنتجات"));
        const t = document.createElement("h1");
        t.className = "shop-title"; t.textContent = "جميع المنتجات";
        band.appendChild(t);
        shop.insertBefore(band, shop.firstChild);
    }

    // البحث من الشريط العلوي يفتح واجهة التسوق
    const si = document.getElementById("searchInput");
    if (si) si.addEventListener("input", function () { if (si.value.trim()) window.showShop(); });

    // العروض: بطاقات من المنتجات المصنفة "عروض" أو التي عليها خصم
    (function offers() {
        const box = document.getElementById("homeOffersBody");
        if (!box) return;
        const deal = document.createElement("div");
        deal.className = "hm-deal";
        deal.textContent = "🎁 وفّر أكثر: خصم 2% عند شراء 2-3 قطع، و3% عند شراء 4 قطع فأكثر.";
        box.appendChild(deal);

        const seen = [];
        document.querySelectorAll('.product-card[data-cat="offers"], .product-card.px-deal').forEach(function (c) {
            if (seen.indexOf(c) === -1) seen.push(c);
        });
        if (!seen.length) return;
        const rail = document.createElement("div");
        rail.className = "hm-offers";
        seen.slice(0, 10).forEach(function (c) {
            const im = c.querySelector("img"), n = c.querySelector("h3"), p = c.querySelector("h4"), o = c.querySelector(".px-old del");
            const card = document.createElement("div");
            card.className = "hm-offer";
            if (im && im.getAttribute("src")) { const i2 = document.createElement("img"); i2.src = im.getAttribute("src"); i2.alt = n ? n.textContent : ""; i2.loading = "lazy"; card.appendChild(i2); }
            const t = document.createElement("h4"); t.textContent = n ? n.textContent : ""; card.appendChild(t);
            if (o) { const od = document.createElement("div"); od.className = "px-old"; const dl = document.createElement("del"); dl.textContent = o.textContent; od.appendChild(dl); card.appendChild(od); }
            const pr = document.createElement("div"); pr.className = "hm-new"; pr.textContent = p ? p.textContent : ""; card.appendChild(pr);
            const b = document.createElement("button");
            b.type = "button"; b.className = "hm-btn y"; b.textContent = "تسوق الآن";
            b.onclick = function () { window.showShop(c.dataset.cat === "offers" ? "offers" : null); };
            card.appendChild(b);
            rail.appendChild(card);
        });
        box.appendChild(rail);
    })();

    // قائمة اللغات 🌐
    window.pxLangMenu = function (e) {
        if (e) e.stopPropagation();
        const m = document.getElementById("langMenu");
        if (m) m.classList.toggle("open");
    };
    document.addEventListener("click", function () {
        const m = document.getElementById("langMenu");
        if (m) m.classList.remove("open");
    });
})();

// ==========================================================
// اللغات: ترجمة الموقع كاملًا (تُحمَّل أداة الترجمة فقط عند اختيار لغة غير العربية)
// ==========================================================
(function pxLang() {
    function current() {
        const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^\/]*\/([^;]+)/);
        return m ? decodeURIComponent(m[1]) : "ar";
    }
    const sel = document.getElementById("langSel");
    const lang = current();
    document.querySelectorAll("#langMenu button").forEach(function (b) { b.classList.toggle("on", b.dataset.l === lang); });

    window.pxSetLang = function (l) {
        if (l === "ar") {
            ["", "; domain=" + location.hostname, "; domain=." + location.hostname].forEach(function (d) {
                document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
            });
        } else {
            document.cookie = "googtrans=/ar/" + l + "; path=/";
        }
        location.reload();
    };

    if (lang === "ar") return;

    // لا نترجم أسماء المنتجات والأسعار (تعتمد عليها السلة)
    document.querySelectorAll(".product-card h3, .product-card h4, .logo-text").forEach(function (e) {
        e.setAttribute("translate", "no");
        e.classList.add("notranslate");
    });
    document.documentElement.setAttribute("lang", lang);

    const holder = document.createElement("div");
    holder.id = "google_translate_element";
    holder.style.display = "none";
    document.body.appendChild(holder);
    window.googleTranslateElementInit = function () {
        new google.translate.TranslateElement({
            pageLanguage: "ar",
            includedLanguages: "ar,en,tr,fr,es,de,it,ru,zh-CN,ur",
            autoDisplay: false
        }, "google_translate_element");
    };
    const sc = document.createElement("script");
    sc.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.body.appendChild(sc);
})();


// ظهور أقسام واجهة الترحيب تدريجيًا
(function pxReveal() {
    const secs = document.querySelectorAll(".px-sec");
    if (!("IntersectionObserver" in window)) { secs.forEach(function (x) { x.classList.add("in"); }); return; }
    const io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    secs.forEach(function (x) { io.observe(x); });
    setTimeout(function () { secs.forEach(function (x) { x.classList.add("in"); }); }, 4000);
})();


// انتقال بكسلي بين الواجهتين
(function pxTransitionFx() {
    let wipe = null;
    function build() {
        if (wipe) return wipe;
        wipe = document.createElement("div");
        wipe.className = "px-wipe";
        for (let i = 0; i < 66; i++) {
            const c = document.createElement("i");
            c.style.setProperty("--d", (Math.random() * 0.26).toFixed(2) + "s");
            wipe.appendChild(c);
        }
        document.body.appendChild(wipe);
        return wipe;
    }
    let busy = false;
    window.pxTransition = function (mid) {
        if (busy) return;
        busy = true;
        const w = build();
        w.classList.remove("out"); w.classList.add("in");
        setTimeout(function () {
            try { mid(); } catch (e) { console.error(e); }
            w.classList.remove("in"); void w.offsetWidth; w.classList.add("out");
            setTimeout(function () { w.classList.remove("out"); busy = false; }, 650);
        }, 520);
    };
})();

// شخصية الترحيب: تدخل وتلوّح بعد انتهاء شاشة البداية
(function pxWelcome() {
    const stage = document.getElementById("chStage");
    if (!stage) return;
    function play() { stage.classList.remove("enter"); void stage.offsetWidth; stage.classList.add("enter"); }
    window.pxReplayWelcome = play;
    function splashGone() {
        const sp = document.getElementById("splash");
        if (!sp) return true;
        const cs = getComputedStyle(sp);
        return cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0;
    }
    let tries = 0;
    (function wait() { if (splashGone() || tries++ > 60) play(); else setTimeout(wait, 100); })();
})();

// ترتيب ظهور عناصر الأقسام واحدًا تلو الآخر
document.querySelectorAll(".px-sec").forEach(function (sec) {
    sec.querySelectorAll(".om-row,.vt,.pk,.dl,.bq").forEach(function (e, i) { e.style.setProperty("--i", i); });
});


// ==========================================================
// بوكس الطلب: توضيح فوري لما ينقص قبل التأكيد
// ==========================================================
(function pxOrderUX() {
    const name = document.getElementById("name"), phone = document.getElementById("phone");
    const label = document.getElementById("cityLabel"), hint = document.getElementById("phoneHint");
    const miss = document.getElementById("obMissing"), btn = document.querySelector(".ob-submit");
    if (!name || !phone || !btn || !hint || !miss) return;
    function paint() {
        const n = name.value.trim().length >= 2, p = /^\d{10}$/.test(phone.value);
        const c = !!(typeof selectedCity !== "undefined" && selectedCity);
        const items = typeof cart !== "undefined" && cart.length > 0;
        hint.textContent = phone.value.length + "/10";
        hint.className = "ob-hint " + (p ? "ok" : (phone.value.length ? "bad" : ""));
        phone.classList.toggle("ok", p); phone.classList.toggle("bad", !!phone.value && !p);
        name.classList.toggle("ok", n);
        const m = [];
        if (!n) m.push("الاسم"); if (!p) m.push("رقم الهاتف (10 أرقام)"); if (!c) m.push("المدينة / المنطقة");
        const ready = !m.length && items;
        btn.classList.toggle("not-ready", !ready);
        miss.className = "ob-missing" + (ready ? " ok" : "");
        miss.textContent = !items ? "" : (ready ? "كل شيء جاهز ✓ اضغط تأكيد الطلب" : "ناقص: " + m.join(" • "));
    }
    ["input", "change"].forEach(function (ev) { name.addEventListener(ev, paint); phone.addEventListener(ev, paint); });
    if (label) new MutationObserver(paint).observe(label, { childList: true, characterData: true, subtree: true, attributes: true });
    setInterval(paint, 700);
    paint();
})();

// ==========================================================
// مؤثرات: طيران للسلة، انفجار بكسلي، قصاصات، ميل ثلاثي الأبعاد، بارالاكس
// ==========================================================
(function pxFx() {
    const reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const COLORS = ["#ffffff", "#d9c2ff", "#7b2cff", "#a56bff", "#f5b93a"];

    // 1) المنتج "يطير" إلى السلة
    document.addEventListener("click", function (e) {
        const b = e.target.closest(".add-cart");
        if (!b || b.disabled) return;
        const target = document.querySelector("#appNav .bn-hexwrap") || document.querySelector('#appNav button[data-act="cart"]');
        if (!target || !target.offsetParent) return;
        const r = b.getBoundingClientRect(), c = target.getBoundingClientRect();
        const f = document.createElement("div");
        f.className = "px-fly";
        f.style.left = (r.left + r.width / 2 - 13) + "px"; f.style.top = (r.top + r.height / 2 - 13) + "px";
        document.body.appendChild(f);
        const dx = c.left + c.width / 2 - (r.left + r.width / 2), dy = c.top + c.height / 2 - (r.top + r.height / 2);
        f.animate([
            { transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1 },
            { transform: "translate(" + dx * 0.5 + "px," + (dy * 0.5 - 90) + "px) scale(0.85) rotate(100deg)", opacity: 1, offset: 0.5 },
            { transform: "translate(" + dx + "px," + dy + "px) scale(0.3) rotate(200deg)", opacity: 0.9 }
        ], { duration: 650, easing: "cubic-bezier(.45,0,.75,.35)" }).onfinish = function () {
            f.remove(); target.classList.remove("bump"); void target.offsetWidth; target.classList.add("bump");
        };
    }, true);

    // 2) انفجار مربعات صغيرة عند الضغط على الأزرار الأساسية
    document.addEventListener("pointerdown", function (e) {
        const b = e.target.closest(".hm-btn,.cta-btn,.add-cart,.cart-order,.ob-submit,.end-top,.mo-btn");
        if (!b || b.disabled) return;
        for (let i = 0; i < 9; i++) {
            const p = document.createElement("div");
            p.className = "px-burst";
            p.style.left = e.clientX + "px"; p.style.top = e.clientY + "px";
            p.style.background = COLORS[i % COLORS.length];
            document.body.appendChild(p);
            const a = (Math.PI * 2 * i) / 9 + Math.random() * 0.5, d = 34 + Math.random() * 30;
            p.animate([{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: "translate(" + Math.cos(a) * d + "px," + Math.sin(a) * d + "px) scale(0.2)", opacity: 0 }], { duration: 520, easing: "ease-out" }).onfinish = function () { p.remove(); };
        }
    }, { passive: true });

    // 3) قصاصات احتفال عند نجاح الطلب
    window.pxConfetti = function () {
        for (let i = 0; i < 46; i++) {
            const p = document.createElement("div");
            p.className = "px-conf";
            p.style.left = Math.random() * 100 + "vw";
            p.style.background = COLORS[i % COLORS.length];
            document.body.appendChild(p);
            const dur = 1300 + Math.random() * 1200, sway = (Math.random() - 0.5) * 120;
            p.animate([
                { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
                { transform: "translate(" + sway + "px," + (window.innerHeight + 30) + "px) rotate(" + (360 + Math.random() * 360) + "deg)", opacity: 0.9 }
            ], { duration: dur, delay: Math.random() * 300, easing: "cubic-bezier(.3,.6,.5,1)", fill: "forwards" }).onfinish = function () { p.remove(); };
        }
    };
    const origThanks = window.showOrderThanks;
    if (typeof origThanks === "function") window.showOrderThanks = function (id) { origThanks(id); setTimeout(window.pxConfetti, 180); };

    // 4) ميل ثلاثي الأبعاد للبطاقات (ماوس: عند التحريك، لمس: عند الضغط)
    const SEL = ".product-card,.vt,.om-row,.dl,.hm-offer,.fv-card";
    let cur = null;
    function setT(el, e) {
        const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transition = "transform 0.08s linear";
        el.style.transform = "perspective(700px) rotateX(" + (-py * 10).toFixed(2) + "deg) rotateY(" + (px * 12).toFixed(2) + "deg) translateZ(6px)";
    }
    function reset(el) { if (!el) return; el.style.transition = "transform 0.35s cubic-bezier(.2,.8,.3,1)"; el.style.transform = ""; }
    document.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch") return;
        const el = e.target.closest ? e.target.closest(SEL) : null;
        if (el !== cur) { reset(cur); cur = el; }
        if (el) setT(el, e);
    }, { passive: true });
    document.addEventListener("pointerdown", function (e) {
        if (e.pointerType !== "touch") return;
        const el = e.target.closest ? e.target.closest(SEL) : null;
        if (el) { cur = el; setT(el, e); }
    }, { passive: true });
    ["pointerup", "pointercancel"].forEach(function (t) { document.addEventListener(t, function () { reset(cur); cur = null; }, { passive: true }); });

    // 5) بارالاكس: المكعبات تتحرك أبطأ من التمرير
    const cubes = document.querySelector(".pxh-cubes");
    let tick = false;
    window.addEventListener("scroll", function () {
        if (!cubes || tick) return;
        tick = true;
        requestAnimationFrame(function () { cubes.style.transform = "translateY(" + (window.scrollY * 0.25).toFixed(1) + "px)"; tick = false; });
    }, { passive: true });
})();


// ==========================================================
// صفحات مستقلة: الرئيسية / التسوق / السلة+الطلب / المفضلة
// ==========================================================
(function pxPages() {
    const body = document.body;
    const IDS = { home: "view-home", shop: "view-shop", cart: "view-cart", fav: "view-fav" };
    let lastMain = "home";

    function cur() { return body.classList.contains("shop-mode") ? "shop" : body.classList.contains("cart-mode") ? "cart" : body.classList.contains("fav-mode") ? "fav" : "home"; }
    function setMode(m) { body.classList.remove("shop-mode", "cart-mode", "fav-mode"); if (m !== "home") body.classList.add(m + "-mode"); }
    function reduced() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
    function anim(m, kind) {
        const e = document.getElementById(IDS[m]); if (!e) return;
        ["view-in", "view-in-r", "view-in-l"].forEach(function (c) { e.classList.remove(c); });
        void e.offsetWidth; e.classList.add(kind || "view-in");
    }
    function push(m) { try { history.pushState(m === "home" ? null : { m: m }, "", m === "home" ? location.pathname + location.search : "#" + m); } catch (e) {} }
    function mark() {
        const m = cur();
        document.querySelectorAll("#appNav button[data-act]").forEach(function (b) {
            b.classList.toggle("active", (m === "cart" && b.dataset.act === "cart") || (m === "fav" && b.dataset.act === "fav"));
        });
    }
    function staggerShop() {
        let i = 0;
        document.querySelectorAll("#view-shop .shop-band, #view-shop .cat-bar, #view-shop .product-card").forEach(function (e) {
            if (e.offsetHeight === 0) return;
            e.classList.remove("px-pop"); void e.offsetWidth;
            e.style.animationDelay = Math.min(i * 40, 700) + "ms"; e.classList.add("px-pop"); i++;
        });
    }

    // ---- السلة ----
    function renderCartPage() {
        try { renderCart(); } catch (e) {}
        const items = document.getElementById("cartItems");
        if (items) { items.classList.remove("cart-enter"); void items.offsetWidth; items.classList.add("cart-enter"); setTimeout(function () { items.classList.remove("cart-enter"); }, 900); }
        const ob = document.getElementById("orderBox");
        if (ob && typeof cart !== "undefined" && !cart.length) ob.style.display = "none";
        if (window.pxMountOrders) window.pxMountOrders.refresh();
    }
    window.checkoutCart = function () {
        if (typeof cart === "undefined" || !cart.length) return;
        const ob = document.getElementById("orderBox");
        ob.style.display = "block";
        if (typeof renderOrderItems === "function") renderOrderItems();
        ob.classList.remove("view-in"); void ob.offsetWidth; ob.classList.add("view-in");
        setTimeout(function () { ob.scrollIntoView({ behavior: "smooth", block: "start" }); }, 80);
    };

    // ---- المفضلة ----
    function favIds() { try { return JSON.parse(localStorage.getItem("pixel_favs") || "[]"); } catch (e) { return []; } }
    function renderFav() {
        const grid = document.getElementById("favGrid"), empty = document.getElementById("favEmpty");
        if (!grid) return;
        grid.textContent = "";
        const ids = favIds().filter(function (id) { return document.getElementById(id); });
        empty.hidden = ids.length > 0;
        ids.forEach(function (id, i) {
            const c = document.getElementById(id);
            const im = c.querySelector("img"), nameEl = c.querySelector("h3"), priceEl = c.querySelector("h4");
            const name = nameEl ? nameEl.textContent.trim() : "";
            const sold = c.classList.contains("sold-out");
            const card = document.createElement("div");
            card.className = "fv-card px-pop";
            card.style.animationDelay = Math.min(i * 70, 560) + "ms";
            const img = document.createElement("img");
            img.alt = name; img.src = (im && (im.currentSrc || im.getAttribute("src") || im.getAttribute("data-src"))) || "";
            const info = document.createElement("div"); info.className = "fv-info";
            const t = document.createElement("b"); t.textContent = name;
            const p = document.createElement("span"); p.textContent = priceEl ? priceEl.textContent.trim() : "";
            const acts = document.createElement("div"); acts.className = "fv-acts";
            const add = document.createElement("button"); add.type = "button"; add.className = "fv-add";
            add.textContent = sold ? "نفدت الكمية" : "🛒 أضف للسلة"; add.disabled = sold;
            add.onclick = function () { if (typeof addToCart === "function") addToCart(name); };
            add.classList.add("add-cart");
            const rm = document.createElement("button"); rm.type = "button"; rm.className = "fv-rm"; rm.setAttribute("aria-label", "إزالة من المفضلة"); rm.textContent = "♥";
            rm.onclick = function () {
                const hb = c.querySelector(".fav-btn"); if (hb) hb.click();
                card.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateX(70px) rotate(4deg)" }], { duration: 260, easing: "ease-in" }).onfinish = renderFav;
            };
            acts.append(add, rm); info.append(t, p, acts); card.append(img, info); grid.appendChild(card);
        });
    }

    // ---- التنقل ----
    function enter(m) {
        window.scrollTo(0, 0);
        if (m === "home") { anim("home"); if (window.pxReplayWelcome) window.pxReplayWelcome(); }
        if (m === "shop") { anim("shop"); staggerShop(); }
        if (m === "cart") { anim("cart", "view-in-r"); renderCartPage(); }
        if (m === "fav") { anim("fav", "view-in-l"); renderFav(); }
        mark();
    }
    function go(m, o) {
        o = o || {};
        const from = cur();
        if (from === m) { if (o.after) o.after(); return; }
        if (from !== "cart" && from !== "fav") lastMain = from;
        const run = function () { setMode(m); if (!o.noPush) push(m); enter(m); if (o.after) o.after(); };
        if (o.instant || reduced() || !window.pxTransition) run(); else window.pxTransition(run);
    }
    window.showShop = function (cat, keep) {
        const after = function () {
            const t = cat || "all";
            if (typeof activeCat !== "undefined" && activeCat !== t) {
                const b = document.querySelector('.cat-bar .cat[data-cat="' + t + '"]'); if (b) b.click();
            }
        };
        go("shop", { instant: !!keep, after: after });
    };
    window.showHome = function () { go("home"); };
    window.goHome = function (id) {
        go("home", { instant: true, after: function () { setTimeout(function () { const t = document.getElementById(id); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60); } });
    };
    window.showCart = function () { go("cart"); };
    window.showFav = function () { go("fav"); };
    window.openCart = window.showCart;
    window.closeCart = function () { go(lastMain || "home"); };

    window.addEventListener("popstate", function () {
        const m = /^#(cart|fav|shop)$/.test(location.hash) ? location.hash.slice(1) : /^#p-/.test(location.hash) ? "shop" : "home";
        if (m === cur()) return;
        setMode(m); enter(m);
    });

    if (window.pxMountOrders) window.pxMountOrders.add(document.getElementById("cartOrders"));
    const start = cur();
    if (start === "cart") renderCartPage();
    if (start === "fav") renderFav();
    mark();
})();

// هدية الطلبية القادمة: تظهر تنبيه لو الرقم مستحق للخصم
(function pxGift() {
    const phone = document.getElementById("phone"), box = document.getElementById("obGift");
    if (!phone || !box || typeof SUPABASE_URL === "undefined") return;
    let last = "";
    phone.addEventListener("input", function () {
        const p = phone.value;
        if (!/^\d{10}$/.test(p)) { box.hidden = true; last = ""; return; }
        if (p === last) return;
        last = p;
        fetch(SUPABASE_URL + "/rest/v1/rpc/loyalty_check", {
            method: "POST",
            headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY },
            body: JSON.stringify({ p_phone: p })
        }).then(function (r) { return r.ok ? r.json() : false; }).then(function (v) { box.hidden = !v; }).catch(function () { box.hidden = true; });
    });
})();



// ==========================================================
// v41: أزرار رجوع موحّدة + مشهد احتفال بعد الطلب + تحسينات
// (كود إضافي في آخر الملف، لا يغيّر شيئاً مما قبله)
// ==========================================================

// ---- 1) أزرار الرجوع: شكل واحد فخم في كل الصفحات ----
(function pxBackButtons() {
    function mk(label, fn) {
        const b = document.createElement("button");
        b.type = "button"; b.className = "px-back";
        b.innerHTML = '<span class="pb-ar"></span><span>' + label + "</span>";
        b.onclick = fn;
        return b;
    }
    function addTo(selector, label, fn) {
        const band = document.querySelector(selector);
        if (!band || band.querySelector(".band-top")) return;
        const bc = band.querySelector(".shop-bc");
        const top = document.createElement("div");
        top.className = "band-top";
        top.appendChild(mk(label, fn));
        band.insertBefore(top, bc || band.firstChild);
        if (bc) top.appendChild(bc);
    }
    // الرجوع من السلة والمفضلة يعيد الزبون لصفحة المنتجات (بنفس التصنيف المفتوح)
    window.pxBackShop = function () {
        if (window.showShop) window.showShop(typeof activeCat !== "undefined" ? activeCat : null);
    };
    window.closeCart = window.pxBackShop;
    addTo("#view-shop .shop-band", "الرئيسية", function () { if (window.showHome) window.showHome(); });
    addTo("#view-cart .shop-band", "المنتجات", window.pxBackShop);
    addTo("#view-fav .shop-band", "المنتجات", window.pxBackShop);

    // صفحة طلبياتي
    const openOrders = window.openMyOrders;
    if (typeof openOrders === "function") {
        window.openMyOrders = function () {
            openOrders.apply(this, arguments);
            const b = document.querySelector("#myOrdersSheet .mo-back");
            if (b) { b.className = "px-back solid"; b.innerHTML = '<span class="pb-ar"></span><span>رجوع</span>'; }
        };
    }
})();

// ---- 2) مشهد الاحتفال بعد إتمام الطلب ----
(function pxScene() {
    const orig = window.showOrderThanks;
    if (typeof orig !== "function") return;
    const CUBE = '<div class="cube" style="--s:{s}px;--t:{t}s;left:{l}%;top:{tp}%"><i></i><i></i><i></i><i></i><i></i><i></i></div>';
    function div(cls) { const d = document.createElement("div"); d.className = cls; return d; }
    window.showOrderThanks = function () {
        orig.apply(this, arguments);
        try { upgrade(); } catch (e) { console.error(e); }
    };
    function upgrade() {
        const box = document.querySelector(".px-sheet.open .th-box") || document.querySelector(".th-box");
        if (!box || box.dataset.scene) return;
        box.dataset.scene = "1";
        box.closest(".px-sheet").classList.add("th-scene");

        // خلفية الاحتفال
        const cubes = div("th-cubes");
        cubes.innerHTML = CUBE.replace("{s}", 30).replace("{t}", 13).replace("{l}", 8).replace("{tp}", 12)
            + CUBE.replace("{s}", 20).replace("{t}", 9).replace("{l}", 88).replace("{tp}", 8)
            + CUBE.replace("{s}", 26).replace("{t}", 15).replace("{l}", 90).replace("{tp}", 52)
            + CUBE.replace("{s}", 18).replace("{t}", 10).replace("{l}", 6).replace("{tp}", 58);
        [div("th-rays"), div("th-stars"), div("th-spot"), cubes].reverse().forEach(function (e) { box.insertBefore(e, box.firstChild); });

        // علامة ✓ + العنوان
        const title = box.querySelector(".th-title");
        if (title) {
            title.textContent = "تم استلام طلبك";
            const top = div("th-top"), badge = div("th-badge");
            badge.innerHTML = "<span>✓</span>";
            title.parentNode.insertBefore(top, title);
            top.appendChild(badge); top.appendChild(title);
        }
        // رقم الطلب كتذكرة
        const code = box.querySelector(".th-code");
        if (code) {
            const t = div("th-ticket");
            t.innerHTML = "<small>رقم طلبك</small><b></b>";
            t.querySelector("b").textContent = code.textContent;
            code.parentNode.replaceChild(t, code);
        }
        // الأزرار
        const main = box.querySelector(".th-main"), back = box.querySelector(".cart-continue");
        if (main) {
            const wrap = div("th-actions");
            main.parentNode.insertBefore(wrap, main);
            wrap.appendChild(main);
            if (back) { back.classList.add("th-ghost"); wrap.appendChild(back); }
        }
    }
})();

// ---- 3) تحسينات الاستخدام ----
(function pxPolish() {
    // شريط تقدّم التمرير
    const bar = document.createElement("div");
    bar.id = "pxProgress";
    document.body.appendChild(bar);
    let tick = false;
    function upd() {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0) + "%";
        tick = false;
    }
    window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });

    // تنبيه انقطاع الإنترنت
    const off = document.createElement("div");
    off.id = "pxOffline";
    off.textContent = "📡 لا يوجد اتصال بالإنترنت — تأكد من الشبكة";
    document.body.appendChild(off);
    function net() { off.classList.toggle("show", !navigator.onLine); }
    window.addEventListener("offline", net); window.addEventListener("online", net); net();

    // اهتزاز خفيف عند إضافة منتج للسلة
    document.addEventListener("click", function (e) {
        const b = e.target.closest(".add-cart");
        if (b && !b.disabled) { try { if (navigator.vibrate) navigator.vibrate(12); } catch (x) {} }
    }, true);

    // تذكّر بيانات الزبون للطلب القادم
    const origSave = window.pxSaveOrder;
    if (typeof origSave === "function") {
        window.pxSaveOrder = function (code, phone) {
            origSave.apply(this, arguments);
            try {
                localStorage.setItem("pixel_profile", JSON.stringify({
                    name: (document.getElementById("name") || {}).value || "", phone: phone,
                    city: typeof selectedCity !== "undefined" ? selectedCity : "", fee: typeof selectedDelivery !== "undefined" ? selectedDelivery : 0
                }));
            } catch (e) {}
            try { if (navigator.vibrate) navigator.vibrate([18, 40, 18]); } catch (e) {}
        };
    }
    let prof = null;
    try { prof = JSON.parse(localStorage.getItem("pixel_profile") || "null"); } catch (e) {}
    const name = document.getElementById("name"), phone = document.getElementById("phone"), label = document.getElementById("cityLabel");
    const firstStep = document.querySelector("#orderBox .ob-step");
    if (!prof || !name || !phone || !firstStep) return;
    name.value = prof.name || ""; phone.value = prof.phone || "";
    if (prof.city && label && typeof selectedCity !== "undefined") {
        selectedCity = prof.city; selectedDelivery = +prof.fee || 0;
        label.textContent = prof.city + " — " + selectedDelivery + " د.ل";
        label.classList.remove("placeholder");
        if (typeof updateOrderSummary === "function") { try { updateOrderSummary(); } catch (e) {} }
    }
    ["input", "change"].forEach(function (ev) { name.dispatchEvent(new Event(ev, { bubbles: true })); phone.dispatchEvent(new Event(ev, { bubbles: true })); });
    const note = document.createElement("div");
    note.className = "ob-saved";
    note.innerHTML = '✓ عبّأنا بياناتك المحفوظة من طلبك السابق. <a href="#">مسحها</a>';
    note.querySelector("a").onclick = function (e) {
        e.preventDefault();
        try { localStorage.removeItem("pixel_profile"); } catch (x) {}
        name.value = ""; phone.value = ""; note.remove();
        name.dispatchEvent(new Event("input", { bubbles: true })); phone.dispatchEvent(new Event("input", { bubbles: true }));
    };
    firstStep.parentNode.insertBefore(note, firstStep);
})();


// ==========================================================
// v42: طبقة الحركة السينمائية (إضافة فقط، لا تغيّر أي وظيفة)
// تستخدم translate / scale / clip-path حتى لا تتعارض مع الحركات السابقة
// ==========================================================
(function pxMotionLayer() {
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const EASE = "cubic-bezier(.16,1,.3,1)", SPRING = "cubic-bezier(.34,1.56,.64,1)";
    const $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    function play(el, frames, ms, delay, ease) {
        if (el) el.animate(frames, { duration: ms, delay: delay || 0, easing: ease || EASE, fill: "backwards" });
    }
    function rise(el, delay, dist) { play(el, [{ opacity: 0, translate: "0 " + (dist || 26) + "px" }, { opacity: 1, translate: "0 0" }], 800, delay); }
    function onSeen(els, fn) {
        const io = new IntersectionObserver(function (entries) {
            let i = 0;
            entries.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target, i++); } });
        }, { rootMargin: "0px 0px -6% 0px", threshold: 0.01 });
        els.forEach(function (el) { io.observe(el); });
    }

    // 1) المنتجات: الصورة تنكشف بقناع وتكبير خفيف، ثم الاسم والسعر
    const cards = $$(".product-card");
    cards.forEach(function (c) { c.classList.add("mo-wait"); });
    onSeen(cards, function (c, i) {
        const d = Math.min(i, 5) * 90;
        c.classList.remove("mo-wait");
        play(c.querySelector("img"), [{ clipPath: "inset(100% 0 0 0)", scale: "1.18" }, { clipPath: "inset(0 0 0 0)", scale: "1" }], 1000, d);
        $$("h3, ul, .px-old, h4", c).forEach(function (el, k) { rise(el, d + 180 + k * 70, 16); });
    });

    // على اللمس: المنتج الذي في منتصف الشاشة يقترب قليلاً
    const focus = new IntersectionObserver(function (es) {
        es.forEach(function (e) { e.target.classList.toggle("mo-focus", e.isIntersecting); });
    }, { rootMargin: "-38% 0px -38% 0px" });
    cards.forEach(function (c) { focus.observe(c); });

    // 2) العناوين: كلمة بعد كلمة
    $$(".px-h, .px-wbody h2, .contact h2").forEach(function (h) {
        if (h.children.length) return;
        const words = h.textContent.trim().split(/\s+/);
        h.textContent = "";
        words.forEach(function (w, i) {
            const s = document.createElement("span");
            s.className = "mo-word"; s.textContent = w;
            h.appendChild(s);
            if (i < words.length - 1) h.appendChild(document.createTextNode(" "));
        });
        onSeen([h], function () {
            $$(".mo-word", h).forEach(function (s, i) {
                play(s, [{ opacity: 0, translate: "0 110%", filter: "blur(6px)" }, { opacity: 1, translate: "0 0", filter: "blur(0px)" }], 900, i * 110);
            });
        });
    });

    // 3) نصوص من نحن، التواصل، والنهاية
    onSeen($$(".px-wbody p, .px-quote, .contact-sub, .end-tag, .dl-note"), function (el, i) { rise(el, i * 120, 22); });
    onSeen($$(".social"), function (el, i) { play(el, [{ opacity: 0, scale: "0.4" }, { opacity: 1, scale: "1" }], 700, i * 90, SPRING); });
    onSeen($$(".end-logo"), function (el) { play(el, [{ clipPath: "inset(0 50% 0 50%)", scale: "1.25" }, { clipPath: "inset(0 0 0 0)", scale: "1" }], 1100); });
    onSeen($$(".px-div"), function (el) { play(el, [{ opacity: 0, scale: "0.2 1" }, { opacity: 1, scale: "1 1" }], 1100); });

    // 4) حركة مربوطة بالتمرير (عمق وبارالاكس)
    const logo = document.querySelector(".pxh-logo"), title = document.querySelector(".pxh-title"),
        stage = document.getElementById("chStage"), win = document.querySelector(".px-window"),
        cta = document.querySelector(".cta-wrap"), ticker = document.querySelector(".ticker");
    let busy = false;
    function clamp(v) { return Math.max(0, Math.min(1, v)); }
    function frame() {
        busy = false;
        if (/(shop|cart|fav)-mode/.test(document.body.className)) return;
        const y = window.scrollY, h = window.innerHeight, k = clamp(y / 420);
        if (logo) { logo.style.translate = "0 " + (k * 55) + "px"; logo.style.scale = String(1 - k * 0.16); logo.style.opacity = String(1 - k * 0.55); }
        if (title) title.style.translate = "0 " + (k * 26) + "px";
        if (stage) stage.style.translate = "0 " + (k * 14) + "px";
        if (win) {
            const p = clamp((h - win.getBoundingClientRect().top) / (h * 0.7));
            win.style.scale = String(0.92 + p * 0.08);
            win.style.transform = "perspective(1000px) rotateX(" + ((1 - p) * 10).toFixed(2) + "deg)";
        }
        if (cta) {
            const r = cta.getBoundingClientRect(), d = clamp(1 - Math.abs(r.top + r.height / 2 - h / 2) / (h * 0.6));
            cta.style.scale = String(0.93 + d * 0.07);
        }
        if (ticker) ticker.style.translate = ((ticker.getBoundingClientRect().top / h - 0.5) * 14).toFixed(1) + "px 0";
    }
    window.addEventListener("scroll", function () { if (!busy) { busy = true; requestAnimationFrame(frame); } }, { passive: true });
    frame();

    // 5) انتقال الصفحات: الموجة البكسلية تنطلق من مكان الضغطة
    let px = window.innerWidth / 2, py = window.innerHeight / 2;
    document.addEventListener("pointerdown", function (e) { px = e.clientX; py = e.clientY; }, { passive: true, capture: true });
    const wipe = window.pxTransition;
    if (wipe) window.pxTransition = function (mid) {
        wipe(mid);
        const cells = $$(".px-wipe i"), w = window.innerWidth / 6, hh = window.innerHeight / 11;
        const max = Math.hypot(window.innerWidth, window.innerHeight);
        cells.forEach(function (c, i) {
            const col = i % 6, x = (document.dir === "rtl" || document.documentElement.dir === "rtl" ? 5 - col : col) * w + w / 2;
            c.style.setProperty("--d", (Math.hypot(x - px, Math.floor(i / 6) * hh + hh / 2 - py) / max * 0.26).toFixed(3) + "s");
        });
    };

    // 6) استجابة لمسية: ضغط وارتداد بنابض
    const BTN = "button, .social, .cat, .menu a";
    let down = null;
    document.addEventListener("pointerdown", function (e) {
        const b = e.target.closest(BTN);
        if (!b || b.disabled) return;
        down = { el: b, a: b.animate([{ scale: "1" }, { scale: "0.93" }], { duration: 110, fill: "forwards", easing: "ease-out" }) };
    }, { passive: true });
    ["pointerup", "pointercancel"].forEach(function (t) {
        document.addEventListener(t, function () {
            if (!down) return;
            down.a.cancel();
            down.el.animate([{ scale: "0.93" }, { scale: "1" }], { duration: 420, easing: SPRING });
            down = null;
        }, { passive: true });
    });

    // تأكيد الإضافة للسلة + حلقة القلب
    function pop(cls, rect, text) {
        const d = document.createElement("div");
        d.className = cls; if (text) d.textContent = text;
        d.style.left = (rect.left + rect.width / 2) + "px"; d.style.top = (rect.top + rect.height / 2) + "px";
        document.body.appendChild(d);
        return d;
    }
    document.addEventListener("click", function (e) {
        const add = e.target.closest(".add-cart"), fav = e.target.closest(".fav-btn");
        if (add && !add.disabled) {
            const d = pop("mo-ok", add.getBoundingClientRect(), "✓ أُضيف");
            d.animate([{ opacity: 0, translate: "-50% -40%", scale: "0.6" }, { opacity: 1, translate: "-50% -170%", scale: "1", offset: 0.3 }, { opacity: 1, translate: "-50% -185%", offset: 0.7 }, { opacity: 0, translate: "-50% -240%" }], { duration: 1100, easing: EASE }).onfinish = function () { d.remove(); };
        }
        if (fav) {
            const r = pop("mo-ring", fav.getBoundingClientRect());
            r.animate([{ opacity: 0.9, scale: "0.3" }, { opacity: 0, scale: "1.9" }], { duration: 600, easing: EASE }).onfinish = function () { r.remove(); };
        }
    }, true);

    // 7) الأرقام تتدحرج عند تغيّرها
    ["cartCount", "topCartCount", "navCartCount", "navFavCount", "cartSubtotal", "sumTotal"].forEach(function (id) {
        const el = document.getElementById(id);
        if (!el) return;
        let last = el.textContent;
        new MutationObserver(function () {
            if (el.textContent === last) return;
            last = el.textContent;
            play(el, [{ opacity: 0, translate: "0 90%" }, { opacity: 1, translate: "0 0" }], 450, 0, SPRING);
        }).observe(el, { childList: true, characterData: true, subtree: true });
    });

    // 8) بوكس الطلب يُبنى أمام الزبون خطوة خطوة
    const checkout = window.checkoutCart;
    if (checkout) window.checkoutCart = function () {
        checkout.apply(this, arguments);
        const box = document.getElementById("orderBox");
        if (!box || box.style.display === "none") return;
        Array.prototype.forEach.call(box.children, function (el, i) {
            play(el, [{ opacity: 0, translate: "0 34px", clipPath: "inset(0 0 100% 0)" }, { opacity: 1, translate: "0 0", clipPath: "inset(-12px)" }], 750, 120 + i * 65);
        });
        $$(".ob-n", box).forEach(function (n, i) { play(n, [{ rotate: "-180deg", scale: "0" }, { rotate: "0deg", scale: "1" }], 700, 300 + i * 130, SPRING); });
    };

    // 9) قائمة المدن تظهر بالتتابع
    const picker = document.getElementById("cityPicker"), list = picker && picker.querySelector("ul");
    if (list) new MutationObserver(function () {
        if (!picker.classList.contains("open")) return;
        $$("li", list).slice(0, 10).forEach(function (li, i) { rise(li, i * 35, 12); });
    }).observe(list, { childList: true });
})();


// ==========================================================
// v43: الدفعة الثانية من الحركة (كل جزء مستقل ومحمي من الأخطاء)
// ==========================================================
(function pxMotionTwo() {
    if (!Element.prototype.animate) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const EASE = "cubic-bezier(.16,1,.3,1)";
    function each(list, fn) { Array.prototype.forEach.call(list, fn); }
    function safe(fn) { try { fn(); } catch (e) { console.warn(e); } }

    // مؤشر بكسلي ينزلق بين أزرار الشريط السفلي
    safe(function () {
        const nav = document.getElementById("appNav");
        if (!nav) return;
        const dot = document.createElement("i");
        dot.className = "mo-dot";
        nav.appendChild(dot);
        function move() {
            const b = nav.querySelector("button.active");
            if (!b || !b.offsetWidth) { dot.style.opacity = "0"; return; }
            const r = b.getBoundingClientRect(), n = nav.getBoundingClientRect();
            dot.style.opacity = "1";
            dot.style.translate = (r.left - n.left + r.width / 2 - 11) + "px 0";
        }
        const mo = new MutationObserver(move);
        mo.observe(nav, { attributes: true, subtree: true, attributeFilter: ["class"] });
        mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
        window.addEventListener("resize", move);
        move();
    });

    // الطلبيات: البطاقات تدخل تباعاً وشريط الحالة يمتلئ
    safe(function () {
        function enter(root) {
            each(root.querySelectorAll(".mo-card"), function (c, i) {
                if (c.dataset.in) return;
                c.dataset.in = "1";
                c.animate([{ opacity: 0, translate: "0 30px", scale: "0.96" }, { opacity: 1, translate: "0 0", scale: "1" }], { duration: 650, delay: i * 90, easing: EASE, fill: "backwards" });
                each(c.querySelectorAll(".mo-steps i.on"), function (bar, k) {
                    bar.animate([{ scale: "0 1" }, { scale: "1 1" }], { duration: 400, delay: 350 + i * 90 + k * 220, easing: EASE, fill: "backwards" });
                });
            });
        }
        each([document.getElementById("myOrdersSheet"), document.getElementById("cartOrders")], function (root) {
            if (root) new MutationObserver(function () { enter(root); }).observe(root, { childList: true, subtree: true });
        });
    });

    // تغيير التصنيف: المنتجات تعيد ترتيب ظهورها بنعومة
    safe(function () {
        document.addEventListener("click", function (e) {
            if (!e.target.closest(".cat-bar .cat")) return;
            setTimeout(function () {
                let i = 0;
                each(document.querySelectorAll("#view-shop .product-card"), function (c) {
                    if (!c.offsetHeight || i > 7) return;
                    c.animate([{ scale: "0.9", translate: "0 24px" }, { scale: "1", translate: "0 0" }], { duration: 550, delay: i++ * 55, easing: EASE, fill: "backwards" });
                });
            }, 30);
        });
    });

    // قائمة اللغات تفتح بالتتابع
    safe(function () {
        document.addEventListener("click", function (e) {
            if (!e.target.closest(".lang-btn")) return;
            setTimeout(function () {
                each(document.querySelectorAll("#langMenu.open button"), function (b, i) {
                    b.animate([{ opacity: 0, translate: "0 -10px" }, { opacity: 1, translate: "0 0" }], { duration: 300, delay: i * 30, easing: EASE, fill: "backwards" });
                });
            }, 10);
        }, true);
    });
})();

window.PX_OK = true;


// ==========================================================
// v44: المؤثرات الكبرى والأصوات (كل جزء محمي، وأي خطأ لا يعطل الموقع)
// ==========================================================
(function pxBigFx() {
    if (!Element.prototype.animate) return;
    const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COL = ["#ffffff", "#d9c2ff", "#a56bff", "#7b2cff", "#f5b93a"];
    const $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
    function safe(fn) { try { fn(); } catch (e) { console.warn(e); } }
    function el(cls, parent) { const d = document.createElement("div"); d.className = cls; (parent || document.body).appendChild(d); return d; }
    function rnd(a, b) { return a + Math.random() * (b - a); }

    // ---------- أصوات 8-bit تُولَّد بالمتصفح ----------
    let ac = null, muted = false;
    try { muted = localStorage.getItem("px_mute") === "1"; } catch (e) {}
    function tone(f, at, dur, type, vol, to) {
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
        o.type = type || "square"; o.frequency.setValueAtTime(f, t);
        if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
        g.gain.setValueAtTime(vol || 0.05, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur);
    }
    const SND = {
        tap: function () { tone(520, 0, 0.05, "square", 0.025, 760); },
        coin: function () { tone(988, 0, 0.07); tone(1319, 0.07, 0.22); },
        heart: function () { tone(660, 0, 0.09, "triangle", 0.09); tone(880, 0.08, 0.09, "triangle", 0.09); tone(1175, 0.16, 0.2, "triangle", 0.09); },
        whoosh: function () { tone(160, 0, 0.35, "sawtooth", 0.03, 900); tone(900, 0.35, 0.25, "sine", 0.05, 300); },
        build: function () { [392, 494, 587, 784].forEach(function (f, i) { tone(f, i * 0.09, 0.1, "square", 0.035); }); },
        win: function () { [523, 659, 784, 1047, 784, 1047, 1319].forEach(function (f, i) { tone(f, i * 0.11, i === 6 ? 0.5 : 0.13, "square", 0.055); }); },
        drop: function () { tone(330, 0, 0.18, "square", 0.04, 110); }
    };
    function sfx(name) {
        if (muted || !ac || ac.state !== "running") return;
        safe(SND[name]);
    }
    function unlock() {
        if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
        if (ac && ac.state !== "running") ac.resume();
    }
    ["pointerdown", "touchend", "click"].forEach(function (t) { document.addEventListener(t, function () { safe(unlock); }, { capture: true, passive: true }); });

    safe(function () {
        const b = document.createElement("button");
        b.type = "button"; b.id = "pxSound"; b.setAttribute("aria-label", "الصوت");
        function paint() { b.textContent = muted ? "🔇" : "🔊"; }
        b.onclick = function () {
            muted = !muted; paint();
            try { localStorage.setItem("px_mute", muted ? "1" : "0"); } catch (e) {}
            unlock(); setTimeout(function () { sfx("coin"); }, 60);
        };
        paint(); document.body.appendChild(b);
    });

    document.addEventListener("click", function (e) {
        const t = e.target;
        if (t.closest("#pxSound")) return;
        if (t.closest(".add-cart")) sfx("coin");
        else if (t.closest(".fav-btn")) sfx("heart");
        else if (t.closest(".cart-order")) sfx("build");
        else if (t.closest(".fv-rm, .btn.red, #cartItems button")) sfx("drop");
        else if (t.closest("button, .cat, .social, a")) sfx("tap");
    }, true);

    if (still) return;

    // ---------- الشعار يتكوّن من بكسلات متطايرة ----------
    function assemble(target) {
        const m = getComputedStyle(target).backgroundImage.match(/url\("?(data:[^")]+)/);
        if (!m || !target.offsetWidth) return;
        const img = new Image();
        img.onload = function () {
            safe(function () {
                const r = target.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight;
                const w = Math.round(r.width), h = Math.round(r.height), step = 5;
                const off = document.createElement("canvas"); off.width = w; off.height = h;
                const oc = off.getContext("2d"), s = Math.min(w / img.width, h / img.height);
                oc.drawImage(img, (w - img.width * s) / 2, (h - img.height * s) / 2, img.width * s, img.height * s);
                const data = oc.getImageData(0, 0, w, h).data, parts = [];
                for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
                    if (data[(y * w + x) * 4 + 3] > 120) parts.push({ x: r.left + x, y: r.top + y, sx: rnd(-W * 0.3, W * 1.3), sy: rnd(-H * 0.3, H), d: Math.random() * 0.35 });
                }
                if (!parts.length) return;
                const c = el("fx-canvas"), cv = document.createElement("canvas"); cv.width = W; cv.height = H; c.appendChild(cv);
                const g = cv.getContext("2d"); let t0 = null, ended = false;
                target.style.visibility = "hidden";
                function end() { if (ended) return; ended = true; target.style.visibility = ""; c.remove(); }
                setTimeout(end, 2200);
                requestAnimationFrame(function draw(now) {
                    if (ended) return;
                    if (!t0) t0 = now;
                    const t = (now - t0) / 1300;
                    g.clearRect(0, 0, W, H);
                    parts.forEach(function (p, i) {
                        const k = Math.max(0, Math.min(1, (t - p.d) / 0.6)), q = 1 - Math.pow(1 - k, 4);
                        g.fillStyle = k < 1 && i % 7 === 0 ? "#d9c2ff" : "#fff";
                        g.fillRect(p.sx + (p.x - p.sx) * q, p.sy + (p.y - p.sy) * q, step, step);
                    });
                    if (t < 1) requestAnimationFrame(draw); else end();
                });
            });
        };
        img.src = m[1];
    }
    safe(function () {
        const sp = document.querySelector("#splash .splash-logo");
        if (sp && getComputedStyle(document.getElementById("splash")).visibility !== "hidden") assemble(sp);
        const hero = document.querySelector(".pxh-mark");
        if (hero) hero.addEventListener("click", function () { sfx("build"); assemble(hero); });
    });

    // ---------- انفجارات بكسلية على لوحة رسم واحدة ----------
    let cv = null, g = null, P = [], running = false;
    function burst(x, y, n, power, grav) {
        if (!cv) { const w = el("fx-canvas"); cv = document.createElement("canvas"); w.appendChild(cv); g = cv.getContext("2d"); }
        if (!running) { cv.width = window.innerWidth; cv.height = window.innerHeight; }
        for (let i = 0; i < n && P.length < 420; i++) {
            const a = Math.random() * 6.283, v = rnd(power * 0.3, power);
            P.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: grav == null ? 0.16 : grav, life: 1, s: rnd(4, 9) | 0, c: COL[i % COL.length] });
        }
        if (running) return;
        running = true;
        (function step() {
            g.clearRect(0, 0, cv.width, cv.height);
            P = P.filter(function (p) {
                p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= 0.97; p.life -= 0.017;
                if (p.life <= 0) return false;
                g.globalAlpha = p.life; g.fillStyle = p.c; g.fillRect(p.x, p.y, p.s, p.s);
                return true;
            });
            if (P.length) requestAnimationFrame(step); else { running = false; g.clearRect(0, 0, cv.width, cv.height); }
        })();
    }

    // أثر بكسلي خلف الإصبع + موجة عند كل لمسة
    let lastT = 0;
    document.addEventListener("pointermove", function (e) {
        const now = Date.now(); if (now - lastT < 45) return; lastT = now;
        burst(e.clientX, e.clientY, 2, 1.6, 0.05);
    }, { passive: true });
    document.addEventListener("pointerdown", function (e) {
        const r = el("fx-ripple"); r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
        r.animate([{ opacity: 0.9, scale: "0.2", rotate: "0deg" }, { opacity: 0, scale: "2.4", rotate: "45deg" }], { duration: 550, easing: "cubic-bezier(.16,1,.3,1)" }).onfinish = function () { r.remove(); };
    }, { passive: true });

    document.addEventListener("click", function (e) {
        const add = e.target.closest(".add-cart"), fav = e.target.closest(".fav-btn"), cta = e.target.closest(".cta-btn");
        if (add && !add.disabled) { burst(e.clientX, e.clientY, 34, 8); safe(function () { document.querySelector(".products").animate([{ translate: "0 0" }, { translate: "0 4px" }, { translate: "0 -2px" }, { translate: "0 0" }], { duration: 260 }); }); }
        if (fav) for (let i = 0; i < 9; i++) {
            const h = el("fx-heart"); h.textContent = "♥"; h.style.left = e.clientX + "px"; h.style.top = e.clientY + "px";
            h.animate([{ opacity: 1, translate: "-50% -50%", scale: "0.5" }, { opacity: 0, translate: rnd(-90, 40) + "px " + rnd(-150, -50) + "px", scale: rnd(1, 1.8) + "", rotate: rnd(-40, 40) + "deg" }], { duration: rnd(700, 1200), easing: "cubic-bezier(.16,1,.3,1)" }).onfinish = function () { h.remove(); };
        }
        if (cta) { burst(e.clientX, e.clientY, 110, 14); const f = el("fx-flash"); f.animate([{ opacity: 0.85 }, { opacity: 0 }], { duration: 500 }).onfinish = function () { f.remove(); }; }
    }, true);

    // ---------- انتقال الصفحات: شعار في منتصف الموجة وخطوط سرعة ----------
    safe(function () {
        const prev = window.pxTransition;
        if (!prev) return;
        const mark = document.querySelector(".pxh-mark");
        const bg = mark ? getComputedStyle(mark).backgroundImage : "";
        window.pxTransition = function (mid) {
            prev(mid);
            sfx("whoosh");
            const w = el("fx-warp"), logo = el("fx-wlogo", w);
            logo.style.backgroundImage = bg;
            for (let i = 0; i < 26; i++) {
                const l = el("fx-line", w), a = (360 / 26) * i + rnd(-6, 6);
                l.animate([{ transform: "rotate(" + a + "deg) translateX(30px) scaleX(0.1)", opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: "rotate(" + a + "deg) translateX(70vmax) scaleX(2.4)", opacity: 0 }], { duration: 900, delay: rnd(0, 180), easing: "cubic-bezier(.5,0,.75,0)", fill: "both" });
            }
            logo.animate([{ opacity: 0, scale: "0.3", rotate: "-12deg" }, { opacity: 1, scale: "1.08", rotate: "0deg", offset: 0.35 }, { opacity: 1, scale: "1", offset: 0.65 }, { opacity: 0, scale: "2.6" }], { duration: 1100, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" });
            setTimeout(function () { w.remove(); }, 1150);
        };
    });

    // ---------- حركة مع سرعة التمرير + لمعة على المنتج المركزي ----------
    safe(function () {
        let last = window.scrollY, v = 0, on = false;
        function step() {
            const y = window.scrollY; v = v * 0.82 + (y - last) * 0.18; last = y;
            const deg = Math.max(-9, Math.min(9, v * 0.35));
            $$(".product-card img, .om-i, .hm-item, .vt").forEach(function (e) {
                const r = e.getBoundingClientRect();
                if (r.bottom > 0 && r.top < window.innerHeight) e.style.rotate = Math.abs(v) < 0.3 ? "" : deg.toFixed(1) + "deg";
            });
            if (Math.abs(v) > 0.3) requestAnimationFrame(step); else { on = false; $$(".product-card img, .om-i, .hm-item, .vt").forEach(function (e) { e.style.rotate = ""; }); }
        }
        window.addEventListener("scroll", function () { if (!on) { on = true; requestAnimationFrame(step); } }, { passive: true });
        const io = new IntersectionObserver(function (es) {
            es.forEach(function (en) {
                if (!en.isIntersecting) return;
                const s = el("fx-shine", en.target);
                s.animate([{ backgroundPosition: "160% 0" }, { backgroundPosition: "-60% 0" }], { duration: 1100, easing: "ease-in-out" }).onfinish = function () { s.remove(); };
            });
        }, { rootMargin: "-40% 0px -40% 0px" });
        $$(".product-card").forEach(function (c) { if (getComputedStyle(c).position === "static") c.style.position = "relative"; io.observe(c); });
    });

    // ---------- احتفال نجاح الطلب ----------
    safe(function () {
        const prev = window.showOrderThanks;
        if (!prev) return;
        window.showOrderThanks = function () {
            prev.apply(this, arguments);
            sfx("win");
            for (let i = 0; i < 9; i++) setTimeout(function () { burst(rnd(40, window.innerWidth - 40), rnd(70, window.innerHeight * 0.55), 46, 9); sfx("tap"); }, 400 + i * 330);
        };
    });

    // السلة "تنادي" الزبون طالما فيها منتجات
    setInterval(function () {
        safe(function () {
            const hex = document.querySelector("#appNav .bn-hex");
            if (hex && !document.hidden && typeof cart !== "undefined" && cart.length) hex.animate([{ rotate: "0deg" }, { rotate: "-12deg", scale: "1.12" }, { rotate: "10deg" }, { rotate: "-6deg" }, { rotate: "0deg", scale: "1" }], { duration: 700 });
        });
    }, 5000);
})();


// ==========================================================
// v45: صفحة المنتج، اقتراحات البحث، طلبياتي المطوّرة، شاهدتها مؤخراً، الأسئلة الشائعة
// ==========================================================
(function pxPro() {
    const WA = "https://wa.me/218944969802";
    const $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    function safe(f) { try { f(); } catch (e) { console.warn(e); } }
    function h(t, c, x) { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
    function btn(c, x, f) { const b = h("button", c, x); b.type = "button"; b.onclick = f; return b; }
    const EASE = "cubic-bezier(.16,1,.3,1)";
    const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function anim(el, k, o) { return (!still && el && el.animate) ? el.animate(k, o) : null; }
    function enter(el, from, delay, ms) { anim(el, [from, { opacity: 1, translate: "0 0", scale: "1" }], { duration: ms || 600, delay: delay || 0, easing: EASE, fill: "backwards" }); }

    function info(c) {
        const n = c.querySelector("h3"), p = c.querySelector("h4"), im = c.querySelector("img"), old = c.querySelector(".px-old del");
        return { card: c, name: n ? n.textContent.trim() : "", price: p ? p.textContent.trim() : "", old: old ? old.textContent : "",
            img: im ? (im.getAttribute("src") || im.getAttribute("data-src") || "") : "", imgEl: im, cat: c.dataset.cat || "",
            sold: c.classList.contains("sold-out"), specs: $$("ul li", c).map(function (l) { return l.textContent; }) };
    }
    function all() { return $$("#view-shop .product-card").map(info).filter(function (p) { return p.name; }); }
    function mini(p) {
        const b = btn("pv-mini", null, function () { openProduct(p.card); });
        const im = h("img"); im.src = p.img; im.alt = ""; im.loading = "lazy";
        b.append(im, h("b", "", p.name), h("span", "", p.price));
        return b;
    }
    function seenList() { try { return JSON.parse(localStorage.getItem("px_seen") || "[]"); } catch (e) { return []; } }

    // ---------- 1) صفحة المنتج ----------
    const view = h("div", "pv"); view.id = "pxProduct"; document.body.appendChild(view);
    function closeProduct(fromPop) {
        if (!view.classList.contains("open")) return;
        const done = function () { view.classList.remove("open"); document.body.classList.remove("pv-open"); view.textContent = ""; };
        const a = anim(view, [{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: "0 70px" }], { duration: 280, easing: "ease-in" });
        if (a) a.onfinish = done; else done();
        if (!fromPop && history.state && history.state.pv) history.back();
    }
    function openProduct(card) {
        const p = info(card), was = view.classList.contains("open");
        view.textContent = "";
        const top = h("div", "pv-top");
        const back = btn("px-back solid", null, function () { closeProduct(); });
        back.innerHTML = '<span class="pb-ar"></span><span>رجوع</span>';
        const share = btn("pv-share", "مشاركة ⤴", function () {
            const d = { title: "PIXEL STORE", text: p.name + " — " + p.price, url: location.origin + location.pathname };
            if (navigator.share) navigator.share(d).catch(function () {});
            else if (navigator.clipboard) navigator.clipboard.writeText(d.text + "\n" + d.url).then(function () { share.textContent = "تم النسخ ✓"; });
        });
        top.append(back, share);
        const stage = h("div", "pv-stage"), img = h("img"); img.src = p.img; img.alt = p.name; stage.appendChild(img);
        const body = h("div", "pv-body");
        body.appendChild(h("h2", "", p.name));
        const price = h("div", "pv-price"); if (p.old) price.appendChild(h("del", "", p.old)); price.appendChild(h("b", "", p.price)); body.appendChild(price);
        body.appendChild(h("div", "pv-stock" + (p.sold ? " out" : ""), p.sold ? "● نفدت الكمية" : "● متوفر"));
        const ul = h("ul"); p.specs.forEach(function (s) { ul.appendChild(h("li", "", s)); }); body.appendChild(ul);
        const rel = all().filter(function (x) { return x.cat === p.cat && x.name !== p.name && !x.sold; }).slice(0, 8);
        if (rel.length) { body.appendChild(h("h3", "", "قد يعجبك أيضاً")); const r = h("div", "pv-rail"); rel.forEach(function (x) { r.appendChild(mini(x)); }); body.appendChild(r); }
        const bar = h("div", "pv-bar");
        const add = btn("pv-add add-cart", p.sold ? "نفدت الكمية" : "🛒 أضف للسلة — " + p.price, function () { if (typeof addToCart === "function") addToCart(p.name); });
        add.disabled = p.sold;
        const fav = btn("pv-fav", "♥", function () { const f = card.querySelector(".fav-btn"); if (f) { f.click(); fav.classList.toggle("on"); } });
        const fb = card.querySelector(".fav-btn"); if (fb && fb.classList.contains("on")) fav.classList.add("on");
        bar.append(add, fav);
        view.append(top, stage, body, bar);
        view.classList.add("open"); document.body.classList.add("pv-open"); view.scrollTop = 0;
        if (!was) { try { history.pushState({ pv: 1 }, ""); } catch (e) {} }
        // الصورة "تطير" من البطاقة إلى مكانها الكبير
        safe(function () {
            const a = p.imgEl && p.imgEl.getBoundingClientRect(), b = img.getBoundingClientRect();
            if (!was && a && a.width && b.width) anim(img, [{ translate: (a.left + a.width / 2 - b.left - b.width / 2) + "px " + (a.top + a.height / 2 - b.top - b.height / 2) + "px", scale: String(a.width / b.width) }, { translate: "0 0", scale: "1" }], { duration: 650, easing: EASE });
            else enter(img, { opacity: 0, scale: "0.8" }, 0, 500);
            Array.prototype.forEach.call(body.children, function (el, i) { enter(el, { opacity: 0, translate: "0 30px" }, 150 + i * 70); });
        });
        try { localStorage.setItem("px_seen", JSON.stringify([p.name].concat(seenList().filter(function (n) { return n !== p.name; })).slice(0, 10))); } catch (e) {}
        safe(paintSeen);
    }
    window.addEventListener("popstate", function () { closeProduct(true); });
    document.addEventListener("click", function (e) {
        const t = e.target.closest("#view-shop .product-card img, #view-shop .product-card h3");
        if (!t) return;
        e.preventDefault(); e.stopPropagation();
        openProduct(t.closest(".product-card"));
    }, true);

    // ---------- 2) شاهدتها مؤخراً ----------
    function paintSeen() {
        const shop = document.getElementById("view-shop"); if (!shop) return;
        const map = {}; all().forEach(function (p) { map[p.name] = p; });
        const list = seenList().map(function (n) { return map[n]; }).filter(Boolean);
        if (!list.length) return;
        let box = document.getElementById("pxSeen");
        if (!box) { box = h("div", "pv-seen"); box.id = "pxSeen"; shop.appendChild(box); }
        box.textContent = "";
        box.appendChild(h("h3", "", "شاهدتها مؤخراً"));
        const r = h("div", "pv-rail"); list.forEach(function (p) { r.appendChild(mini(p)); }); box.appendChild(r);
    }
    safe(paintSeen);

    // ---------- 3) اقتراحات البحث ----------
    safe(function () {
        const input = document.getElementById("searchInput"); if (!input) return;
        const drop = h("div", "sg"); document.body.appendChild(drop);
        function hide() { drop.classList.remove("open"); }
        function show() {
            const q = input.value.trim().toLowerCase();
            drop.textContent = "";
            if (!q) return hide();
            const found = all().filter(function (p) { return (p.name + " " + p.specs.join(" ")).toLowerCase().indexOf(q) !== -1; }).slice(0, 6);
            if (!found.length) drop.appendChild(h("div", "sg-none", "ما لقينا نتيجة — جرّب كلمة ثانية"));
            found.forEach(function (p, i) {
                const b = btn("sg-row", null, function () { hide(); input.blur(); openProduct(p.card); });
                const im = h("img"); im.src = p.img; im.alt = "";
                b.append(im, h("b", "", p.name), h("span", "", p.price));
                drop.appendChild(b);
                enter(b, { opacity: 0, translate: "0 -8px" }, i * 35, 250);
            });
            drop.style.top = (input.getBoundingClientRect().bottom + 8) + "px";
            drop.classList.add("open");
        }
        input.addEventListener("input", show);
        input.addEventListener("focus", show);
        document.addEventListener("pointerdown", function (e) { if (!drop.contains(e.target) && e.target !== input) hide(); }, true);
        window.addEventListener("scroll", function () { if (document.activeElement !== input) hide(); }, { passive: true });
    });

    // ---------- 4) طلبياتي: تبويبات، إعادة طلب، تواصل، دخول وخروج سينمائي ----------
    safe(function () {
        const sheet = document.getElementById("myOrdersSheet"); if (!sheet) return;
        let filter = "all";
        const GROUP = { new: "active", preparing: "active", shipping: "active", delivered: "done", cancelled: "off" };
        function status(c) { const b = c.querySelector(".mo-badge"); return (b && Object.keys(GROUP).filter(function (k) { return b.classList.contains(k); })[0]) || "new"; }
        function apply() {
            const cards = $$(".mo-wrap .mo-card", sheet), count = { all: cards.length, active: 0, done: 0, off: 0 };
            cards.forEach(function (c) { const g = GROUP[status(c)]; count[g]++; const d = filter === "all" || filter === g ? "" : "none"; if (c.style.display !== d) c.style.display = d; });
            $$(".or-tab", sheet).forEach(function (t) { t.classList.toggle("on", t.dataset.f === filter); const n = t.querySelector("i"); if (n.textContent !== String(count[t.dataset.f])) n.textContent = count[t.dataset.f]; });
        }
        function leave(after) {
            const done = function () { sheet.classList.remove("open"); document.body.classList.remove("cart-open"); if (after) after(); };
            const a = anim(sheet.querySelector(".mo-box"), [{ translate: "0 0", scale: "1", opacity: 1 }, { translate: "-100% 0", scale: "0.85", opacity: 0.2 }], { duration: 420, easing: "cubic-bezier(.6,0,.8,.3)" });
            if (a) a.onfinish = done; else done();
        }
        function extras(c) {
            if (c.querySelector(".or-acts") || !c.querySelector(".mo-head") || c.querySelector(".mo-row")) return;
            const code = c.querySelector(".mo-head span").textContent.replace("طلب", "").trim();
            const acts = h("div", "or-acts");
            acts.appendChild(btn("or-btn", "🔁 اطلب مرة أخرى", function () {
                let added = 0;
                $$(":scope > div", c).forEach(function (d) {
                    const m = d.textContent.match(/^• (.+) × (\d+)$/); if (!m) return;
                    const p = all().filter(function (x) { return x.name === m[1] && !x.sold; })[0];
                    if (p) for (let i = 0; i < +m[2]; i++) { addToCart(p.name); added++; }
                });
                if (!added) return alert("منتجات هذا الطلب غير متوفرة حالياً");
                leave(function () { window.showCart(); });
            }));
            const wa = h("a", "or-btn wa", "💬 استفسار عن الطلب");
            wa.href = WA + "?text=" + encodeURIComponent("السلام عليكم، عندي استفسار عن طلبي " + code); wa.target = "_blank"; wa.rel = "noopener";
            acts.appendChild(wa);
            c.appendChild(acts);
        }
        document.addEventListener("click", function (e) {
            if (!e.target.closest("#myOrdersSheet .mo-top .px-back")) return;
            e.preventDefault(); e.stopPropagation(); leave();
        }, true);
        function dress() {
            const wrap = sheet.querySelector(".mo-wrap"); if (!wrap) return;
            if (!wrap.querySelector(".or-tabs")) {
                const tabs = h("div", "or-tabs");
                [["all", "الكل"], ["active", "الجارية"], ["done", "المكتملة"], ["off", "الملغاة"]].forEach(function (x) {
                    const t = btn("or-tab", x[1] + " ", function () { filter = x[0]; apply(); $$(".mo-card", wrap).forEach(function (c, i) { enter(c, { opacity: 0, translate: "40px 0" }, i * 70, 450); }); });
                    t.dataset.f = x[0]; t.appendChild(h("i", "", "0")); tabs.appendChild(t);
                });
                wrap.insertBefore(tabs, wrap.firstChild);
                Array.prototype.forEach.call(wrap.children, function (el, i) { enter(el, { opacity: 0, translate: "0 60px", scale: "0.94" }, 200 + i * 110, 700); });
                enter(sheet.querySelector(".mo-top"), { translate: "0 -100%" }, 150);
            }
            $$(".mo-wrap .mo-card", sheet).forEach(extras);
            apply();
        }
        new MutationObserver(function () { safe(dress); }).observe(sheet, { childList: true, subtree: true });
    });

    // ---------- 5) أسئلة شائعة ----------
    safe(function () {
        const contact = document.getElementById("contact"); if (!contact) return;
        const sec = h("section", "faq");
        sec.appendChild(h("h2", "px-h", "أسئلة شائعة"));
        [["كم تأخذ مدة التوصيل؟", "داخل طرابلس في نفس اليوم أو اليوم التالي، الشرق الليبي من يومين إلى 3 أيام، والجنوب من يومين إلى 4 أيام."],
         ["ما طرق الدفع المتاحة؟", "الدفع كاش أو بحوالة مصرفية."],
         ["هل أقدر أعدّل طلبي أو ألغيه؟", "تقدر تعدّله من «طلبياتي» وهو جديد أو قيد التجهيز، وتلغيه أيضاً وهو قيد التوصيل."],
         ["كيف أتابع طلبي؟", "افتح «طلبياتي» وابحث برقم هاتفك أو رقم الطلب."],
         ["هل يوجد خصم؟", "خصم 2% عند شراء 2–3 قطع، و3% عند 4 قطع فأكثر."]].forEach(function (q) {
            const d = h("details"), a = h("p", "", q[1]);
            d.append(h("summary", "", q[0]), a); sec.appendChild(d);
            d.addEventListener("toggle", function () { if (d.open) enter(a, { opacity: 0, translate: "0 -10px" }, 0, 350); });
        });
        contact.parentNode.insertBefore(sec, contact);
    });
})();
