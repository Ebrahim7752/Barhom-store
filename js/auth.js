document.addEventListener('DOMContentLoaded', function(){
  // ===== تسجيل الحساب =====
  const registerForm = document.getElementById('registerForm');
  if (registerForm){
    registerForm.addEventListener('submit', function(e){
      e.preventDefault();

      const name = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const pass = document.getElementById('regPass').value;
      const pass2 = document.getElementById('regPass2').value;
      const err = document.getElementById('regError');

      if (!name || !email || !pass) {
        err.style.display='block';
        err.textContent='الرجاء تعبئة كل الحقول.';
        return;
      }
      if (pass !== pass2) {
        err.style.display='block';
        err.textContent='كلمتا المرور غير متطابقتين.';
        return;
      }

      // تخزين مستخدم بسيط في localStorage (غير آمن) - للتجربة فقط
      const users = JSON.parse(localStorage.getItem('techfix_users') || '[]');
      if (users.find(u => u.email === email)){
        err.style.display='block';
        err.textContent='البريد مستخدم من قبل.';
        return;
      }

      users.push({name, email, pass});
      localStorage.setItem('techfix_users', JSON.stringify(users));

      alert('تم إنشاء الحساب محلياً. يمكنك الآن تسجيل الدخول.');
      location.href = 'login.html'; // إعادة التوجيه إلى صفحة تسجيل الدخول
    });
  }

  // ===== تسجيل الدخول =====
  const loginForm = document.getElementById('loginForm');
  if (loginForm){
    loginForm.addEventListener('submit', function(e){
      e.preventDefault();

      const email = document.getElementById('loginEmail').value.trim();
      const pass = document.getElementById('loginPass').value;
      const err = document.getElementById('loginError');

      const users = JSON.parse(localStorage.getItem('techfix_users') || '[]');
      const found = users.find(u => u.email === email && u.pass === pass);

      if (!found){
        err.style.display='block';
        err.textContent='خطأ في البريد أو كلمة المرور.';
        return;
      }

      // تخزين بيانات المستخدم المسجل الدخول مؤقتاً
      localStorage.setItem('techfix_logged', JSON.stringify({email: found.email, name: found.name}));

      alert('تم تسجيل الدخول محلياً.');
      location.href = '../index.html'; // إعادة التوجيه إلى الصفحة الرئيسية في الجذر
    });
  }
});
