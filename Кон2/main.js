
document.addEventListener('DOMContentLoaded', function() {
  const contactBtn = document.getElementById('contactBtn');
  if (contactBtn) {
    contactBtn.addEventListener('click', function() {
      alert('Спасибо за обращение!');
    });
  }

  const name = 'Алтынбек';
  const age = 16; 
  const isStudent = false;

  console.log('name:', name);
  console.log('age:', age);
  console.log('isStudent:', isStudent);

  if (age < 18) {
    console.log('Доступ ограничен');
  } else {
    console.log('Добро пожаловать!');
  }

  const favLanguages = ['JavaScript', 'Python', 'C#'];
  for (let i = 0; i < favLanguages.length; i++) {
    console.log('Любимый язык', i + 1 + ':', favLanguages[i]);
  }

  function sum(a, b) {
    return a + b;
  }

  console.log('sum(5, 7) =', sum(5, 7));
});