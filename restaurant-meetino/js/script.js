<script>
document.addEventListener('DOMContentLoaded', function() {
  // Элементы DOM
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');
  const backToTopBtn = document.getElementById('backToTop');
  const progressBar = document.getElementById('progressBar');
  const mainNav = document.getElementById('mainNav');
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  
  // Инициализация - скрываем все таблицы при загрузке
  document.querySelectorAll('.dish-table, .bar-table').forEach(table => {
    table.style.display = 'none';
    table.style.transition = 'opacity 0.3s ease';
  });

  // Функция для переключения таблиц блюд
  document.querySelectorAll('.details-btn').forEach(button => {
    button.addEventListener('click', function() {
      const table = this.nextElementSibling;
      const isVisible = table.style.display === 'table';
      
      // Закрываем все другие открытые таблицы в этом же блюде
      const parentDish = this.closest('.dish-details');
      parentDish.querySelectorAll('.dish-table').forEach(t => {
        if (t !== table) {
          t.style.display = 'none';
        }
      });
      
      // Переключаем текущую таблицу
      table.style.display = isVisible ? 'none' : 'table';
      
      // Меняем текст кнопки
      this.textContent = isVisible ? 'Подробнее' : 'Скрыть';
      this.innerHTML = isVisible ? 
        '<i class="fas fa-chevron-down"></i> Подробнее' : 
        '<i class="fas fa-chevron-up"></i> Скрыть';
      
      // Плавная анимация
      if (!isVisible) {
        table.style.opacity = '0';
        table.style.display = 'table';
        setTimeout(() => {
          table.style.opacity = '1';
        }, 10);
      }
    });
  });

  // Функция для переключения таблиц барной карты
  document.querySelectorAll('.bar-details-btn').forEach(button => {
    button.addEventListener('click', function() {
      // Находим предыдущую таблицу (структура: таблица -> кнопка)
      const table = this.previousElementSibling;
      const isVisible = table.style.display === 'table';
      
      // Переключаем отображение таблицы
      table.style.display = isVisible ? 'none' : 'table';
      
      // Меняем текст кнопки
      const currentText = this.textContent;
      if (currentText.includes('Показать')) {
        this.textContent = currentText.replace('Показать', 'Скрыть');
      } else {
        this.textContent = currentText.replace('Скрыть', 'Показать');
      }
      
      // Плавная анимация
      if (!isVisible) {
        table.style.opacity = '0';
        table.style.display = 'table';
        setTimeout(() => {
          table.style.opacity = '1';
        }, 10);
      }
    });
  });

  // Объект соответствия аллергенов и иконок
  const allergenIcons = {
    'лактоз': '🥛',
    'молоч': '🥛',
    'алкогол': '🍷',
    'глютен': '🌾',
    'пшениц': '🌾',
    'орех': '🥜',
    'арахис': '🥜',
    'миндал': '🥜',
    'рыб': '🐟',
    'морепродукт': '🦐',
    'кревет': '🦐', 
    'устрич': '🐚',
    'яйц': '🥚',
    'соя': '🌱',
    'горчиц': '🟡',
    'сельдере': '🥬',
    'кунжут': '⚫',
    'лук': '🧅',
    'кинза': '🌿',
    'базилик': '🌿',
    'петрушка': '🌿',
    'укроп': '🌿',
    'мед': '🍯',
    'мёд': '🍯',
    'чили': '🌶️',
    'перец': '🌶️',
    'острый': '🌶️',
    'трюфель': '🍄',
    'гриб': '🍄',
    'грибы': '🍄',
    'чеснок': '🧄',
    'лимон': '🍋',
    'лайм': '🍋',
    'апельсин': '🍊',
    'цитрус': '🍊'
  };

  // Функция для обработки аллергенов
  document.querySelectorAll('.dish-allergens').forEach(allergenElement => {
    const originalText = allergenElement.textContent.replace('Аллергены:', '').trim();
    
    if (originalText) {
      // Разделяем аллергены по запятым
      const allergens = originalText.split(',').map(item => item.trim());
      
      // Создаем HTML с иконками для каждого аллергена
      const allergensWithIcons = allergens.map(allergen => {
        let icon = '⚠️'; // Иконка по умолчанию
        
        // Ищем соответствие в объекте allergenIcons
        for (const [key, value] of Object.entries(allergenIcons)) {
          if (allergen.toLowerCase().includes(key)) {
            icon = value;
            break;
          }
        }
        
        return `<span class="allergen-item">${icon} ${allergen}</span>`;
      }).join(', ');
      
      // Обновляем содержимое элемента
      allergenElement.innerHTML = `<span class="allergen-label">Аллергены:</span> ${allergensWithIcons}`;
    }
  });

  // Функция переключения темы
  const toggleTheme = function() {
    body.classList.toggle('light-theme');
    
    // Сохраняем выбор пользователя в localStorage
    const isLightTheme = body.classList.contains('light-theme');
    localStorage.setItem('theme', isLightTheme ? 'light' : 'dark');
    
    // Обновляем иконку переключателя
    updateThemeIcon();
    
    // Добавляем класс для плавной анимации
    body.classList.add('theme-transition');
    setTimeout(() => {
      body.classList.remove('theme-transition');
    }, 500);
  };
  
  // Обновление иконки переключателя темы
  const updateThemeIcon = function() {
    const isLightTheme = body.classList.contains('light-theme');
    const sunIcon = themeToggle.querySelector('.fa-sun');
    const moonIcon = themeToggle.querySelector('.fa-moon');
    
    if (isLightTheme) {
      sunIcon.style.opacity = '0.5';
      moonIcon.style.opacity = '1';
    } else {
      sunIcon.style.opacity = '1';
      moonIcon.style.opacity = '0.5';
    }
  };
  
  // Загрузка сохраненной темы
  const loadSavedTheme = function() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'light') {
      body.classList.add('light-theme');
    } else {
      body.classList.remove('light-theme');
    }
    
    updateThemeIcon();
  };
  
  // Анимация появления элементов при прокрутке
  const animateOnScroll = function() {
    const sections = document.querySelectorAll('.menu-section, .additional-section, .dish-card');
    
    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
      const triggerPoint = window.innerHeight * 0.85;
      
      if (sectionTop < triggerPoint) {
        section.classList.add('visible');
      }
    });
  };
  
  // Прогресс бар прокрутки
  const updateProgressBar = function() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const progress = (scrollTop / documentHeight) * 100;
    if (progressBar) {
      progressBar.style.width = progress + '%';
    }
  };
  
  // Стики навигация с эффектом
  const handleNavScroll = function() {
    if (window.scrollY > 100) {
      mainNav.classList.add('nav-scrolled');
    } else {
      mainNav.classList.remove('nav-scrolled');
    }
  };
  
  // Мобильное меню - только для мобильных устройств
  if (mobileMenuBtn && window.innerWidth <= 768) {
    mobileMenuBtn.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      this.innerHTML = navMenu.classList.contains('active') ? '✕' : '☰';
      this.classList.toggle('active');
    });
    
    // Закрытие мобильного меню при клике на ссылку
    document.querySelectorAll('#navMenu a').forEach(link => {
      link.addEventListener('click', function() {
        navMenu.classList.remove('active');
        mobileMenuBtn.innerHTML = '☰';
        mobileMenuBtn.classList.remove('active');
      });
    });
  }
  
  // Переключение темы
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
  
  // Плавная прокрутка с offset
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80;
        
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Активная ссылка в навигации
  const updateActiveNavLink = function() {
    const sections = document.querySelectorAll('.menu-section, .additional-section');
    const navLinks = document.querySelectorAll('#navMenu a');
    
    let currentSection = '';
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  };
  
  // Кнопка "Наверх"
  const toggleBackToTop = function() {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  };

  // Обработчик клика для кнопки "Наверх"
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  window.addEventListener('scroll', function() {
    updateProgressBar();
    handleNavScroll();
    updateActiveNavLink();
    toggleBackToTop();
    animateOnScroll();
  });
 
  // Инициализация при загрузке
  loadSavedTheme();
  animateOnScroll();
  toggleBackToTop();
  
  // Preloader для изображений
  window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Анимация появления элементов после загрузки
    setTimeout(() => {
      document.querySelectorAll('.menu-section, .additional-section').forEach((section, index) => {
        setTimeout(() => {
          section.classList.add('visible');
        }, index * 200);
      });
    }, 500);
  });
  
  // Анимация хлебных крошек
  const breadcrumbItems = document.querySelectorAll('.breadcrumb li');
  breadcrumbItems.forEach((item, index) => {
    item.style.animationDelay = (index * 0.1) + 's';
  });
  
  // Обработчик изменения размера окна
  window.addEventListener('resize', function() {
    // На больших экранах убедимся, что меню открыто
    if (window.innerWidth > 768) {
      if (navMenu) {
        navMenu.classList.add('active');
        navMenu.style.display = 'flex';
      }
    } else {
      if (navMenu) {
        navMenu.classList.remove('active');
        navMenu.style.display = 'none';
      }
    }
  });
});
</script>