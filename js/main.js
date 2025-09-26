document.addEventListener('DOMContentLoaded', function(){

  // ===== البحث في المنتجات =====
  const searchInput = document.getElementById('searchInput');
  if (searchInput){
    searchInput.addEventListener('input', function(){
      const q = this.value.toLowerCase();
      const cards = document.querySelectorAll('.product-card');
      cards.forEach(c=>{
        const name = (c.dataset.name || '').toLowerCase();
        c.style.display = name.includes(q) ? '' : 'none';
      });
    });
  }

  // ===== إضافة منتجات للسلة =====
  function addToCart(id){
    let cart = JSON.parse(localStorage.getItem('techfix_cart') || '[]');
    const found = cart.find(i=>i.id==id);
    if (found) found.qty++;
    else cart.push({id:id, qty:1});
    localStorage.setItem('techfix_cart', JSON.stringify(cart));
    alert('تمت إضافة المنتج إلى السلة (محلياً)');
    renderCart(); // تحديث السلة إذا موجودة
  }

  document.querySelectorAll('.add-cart').forEach(btn=>{
    btn.addEventListener('click', function(){
      const id = this.dataset.id;
      addToCart(id);
    });
  });

  // ===== إدارة السلة =====
  const cartBody = document.getElementById('cartBody');
  const cartList = document.getElementById('cartList');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartTotalEl = document.getElementById('cartTotal');

  const productData = {
    '1': {name:'كاوية لحام', price:15},
    '2': {name:'فلكس', price:5},
    '3': {name:'قصدير لحام', price:8},
    '4': {name:'مفك براغي دقيق', price:12},
    '5': {name:'عدسة مكبرة مع إضاءة', price:20},
    '6': {name:'جهاز شفط القصدير', price:10},
    '7': {name:'شريط كابتون', price:6},
    '8': {name:'فرش تنظيف لوحات', price:4},
    '9': {name:'جهاز قياس متعدد', price:25},
    '10': {name:'معجون حراري', price:7}
  };

  function renderCart(){
    if (!cartBody) return;
    const cart = JSON.parse(localStorage.getItem('techfix_cart') || '[]');
    cartBody.innerHTML = '';
    if (cart.length===0){
      cartList.style.display = 'none';
      cartEmpty.style.display = 'block';
      if (cartTotalEl) cartTotalEl.textContent = 'الإجمالي: $0';
      return;
    }
    cartList.style.display = 'block';
    cartEmpty.style.display = 'none';
    let total = 0;
    cart.forEach(item=>{
      const pd = productData[item.id] || {name:'منتج', price:0};
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${pd.name}</td>
        <td>${item.qty}</td>
        <td>$${pd.price * item.qty}</td>
        <td><button class="btn small remove" data-id="${item.id}">إزالة</button></td>`;
      cartBody.appendChild(row);
      total += pd.price * item.qty;
    });
    if (cartTotalEl) cartTotalEl.textContent = 'الإجمالي: $' + total;

    // ===== إزالة منتجات من السلة =====
    document.querySelectorAll('.remove').forEach(r=>{
      r.addEventListener('click', function(){
        const id = this.dataset.id;
        let cart = JSON.parse(localStorage.getItem('techfix_cart') || '[]');
        cart = cart.filter(i=>i.id !== id);
        localStorage.setItem('techfix_cart', JSON.stringify(cart));
        renderCart();
      });
    });

    // ===== إتمام الطلب (نسخة تجريبية) =====
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn){
      checkoutBtn.onclick = function(){
        alert('هذه نسخة تجريبية: عملية الدفع غير مفعلة.');
      };
    }
  }

  renderCart(); // عرض السلة عند تحميل الصفحة

  // ===== نموذج الاتصال =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      alert('تم استلام رسالتك (محلياً).');
      contactForm.reset();
    });
  }

});
