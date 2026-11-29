
document.querySelector('.btn4').addEventListener('click', () => {
    document.getElementById('items_id').scrollIntoView({
      behavior: 'smooth',   // плавная прокрутка
      block: 'start'        // выравнивание по верхнему краю
    });
  });