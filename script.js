
document.addEventListener('DOMContentLoaded', () => {
  const storedTheme = localStorage.getItem('yehia_theme') || 'default';
  document.documentElement.setAttribute('data-theme', storedTheme);

  const currentUser = JSON.parse(localStorage.getItem('yehia_current_user') || 'null');
  const userGreeting = document.getElementById('user-greeting');
  if (userGreeting && currentUser) {
    userGreeting.textContent = currentUser.name || 'طالب الثانوية العامة';
  }

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const phone = document.getElementById('phone').value.trim();
      const password = document.getElementById('password').value.trim();
      const errorMsg = document.getElementById('error-msg');

      const registeredUsers = JSON.parse(localStorage.getItem('yehia_users') || '[]');
      let match = registeredUsers.find(u => u.phone === phone && u.password === password);
      
      if (!match && phone === '01000000000' && password === '123456') {
        match = { name: 'أحمد علي', phone: '01000000000', grade: 'الصف الثالث الثانوي' };
      }

      if (match) {
        localStorage.setItem('yehia_current_user', JSON.stringify(match));
        window.location.href = 'dashboard.html';
      } else {
        if (errorMsg) {
          errorMsg.style.display = 'block';
          errorMsg.textContent = 'عذراً، رقم الموبايل أو كلمة المرور غير صحيحة. يرجى إنشاء حساب جديد أولاً.';
        }
      }
    });
  }

  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const grade = document.getElementById('grade').value;
      const password = document.getElementById('password').value.trim();

      const registeredUsers = JSON.parse(localStorage.getItem('yehia_users') || '[]');
      registeredUsers.push({ name, phone, grade, password });
      localStorage.setItem('yehia_users', JSON.stringify(registeredUsers));

      localStorage.setItem('yehia_current_user', JSON.stringify({ name, phone, grade }));
      window.location.href = 'dashboard.html';
    });
  }
});

function setTheme(themeName) {
  localStorage.setItem('yehia_theme', themeName);
  document.documentElement.setAttribute('data-theme', themeName);
  alert('تم تغيير مظهر المنصة بنجاح!');
}
