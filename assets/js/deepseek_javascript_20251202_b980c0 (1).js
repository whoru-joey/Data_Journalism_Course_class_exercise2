'use strict';

/**
 * 在元素上添加事件
 */
const addEventOnElem = function (elem, type, callback) {
  if (elem.length > 1) {
    for (let i = 0; i < elem.length; i++) {
      elem[i].addEventListener(type, callback);
    }
  } else {
    elem.addEventListener(type, callback);
  }
}

/**
 * 导航栏切换
 */
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const navbar = document.querySelector("[data-navbar]");
const navbarLinks = document.querySelectorAll("[data-nav-link]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
}

addEventOnElem(navTogglers, "click", toggleNavbar);

const closeNavbar = function () {
  navbar.classList.remove("active");
  overlay.classList.remove("active");
}

addEventOnElem(navbarLinks, "click", closeNavbar);

/**
 * 头部固定和回到顶部按钮激活
 */
const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

const headerActive = function () {
  if (window.scrollY > 150) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
}

addEventOnElem(window, "scroll", headerActive);

let lastScrolledPos = 0;

const headerSticky = function () {
  if (lastScrolledPos >= window.scrollY) {
    header.classList.remove("header-hide");
  } else {
    header.classList.add("header-hide");
  }

  lastScrolledPos = window.scrollY;
}

addEventOnElem(window, "scroll", headerSticky);

/**
 * 滚动显示效果
 */
const sections = document.querySelectorAll("[data-section]");

const scrollReveal = function () {
  for (let i = 0; i < sections.length; i++) {
    if (sections[i].getBoundingClientRect().top < window.innerHeight / 1.5) {
      sections[i].classList.add("active");
    }
  }
}

scrollReveal();

addEventOnElem(window, "scroll", scrollReveal);

/**
 * 图表数据加载和动画
 */
const initCharts = function () {
  // 图表动画效果
  const chartElements = document.querySelectorAll('canvas');
  
  chartElements.forEach((chart, index) => {
    chart.style.opacity = '0';
    chart.style.transform = 'translateY(20px)';
    chart.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    
    setTimeout(() => {
      chart.style.opacity = '1';
      chart.style.transform = 'translateY(0)';
    }, 300 + (index * 200));
  });
  
  // 数据卡片动画
  const dataCards = document.querySelectorAll('.data-card, .feature-card, .border-checkpoint');
  
  const animateOnScroll = function() {
    dataCards.forEach((card, index) => {
      const cardPosition = card.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;
      
      if (cardPosition < screenPosition) {
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, index * 100);
      }
    });
  };
  
  // 初始设置
  dataCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });
  
  // 初始动画和滚动监听
  animateOnScroll();
  addEventOnElem(window, 'scroll', animateOnScroll);
}

/**
 * 页面加载完成后初始化
 */
document.addEventListener('DOMContentLoaded', function() {
  initCharts();
  
  // 为时间线项目添加动画
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    
    setTimeout(() => {
      const itemPosition = item.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;
      
      if (itemPosition < screenPosition) {
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
      }
    }, 300);
  });
  
  // 时间线滚动动画
  const animateTimeline = function() {
    timelineItems.forEach(item => {
      const itemPosition = item.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;
      
      if (itemPosition < screenPosition) {
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
      }
    });
  };
  
  addEventOnElem(window, 'scroll', animateTimeline);
  
  // 统计数字动画
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(stat => {
    const originalText = stat.textContent;
    const numberMatch = originalText.match(/([\d,]+)/);
    
    if (numberMatch) {
      const number = numberMatch[1].replace(/,/g, '');
      const isPercentage = originalText.includes('%');
      
      stat.textContent = '0' + (isPercentage ? '%' : '');
      
      let start = 0;
      const end = parseInt(number);
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          stat.textContent = isPercentage ? end + '%' : numberMatch[1];
          clearInterval(timer);
        } else {
          stat.textContent = isPercentage ? 
            Math.floor(start) + '%' : 
            Math.floor(start).toLocaleString();
        }
      }, 16);
    }
  });
  
  // 添加点击图表交互
  const charts = document.querySelectorAll('canvas');
  charts.forEach(chart => {
    chart.style.cursor = 'pointer';
    chart.addEventListener('click', function() {
      this.style.transform = 'scale(1.05)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 300);
    });
  });
});

/**
 * 平滑滚动到锚点
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 100,
        behavior: 'smooth'
      });
      
      // 移动端点击后关闭导航
      if (window.innerWidth < 1200) {
        closeNavbar();
      }
    }
  });
});