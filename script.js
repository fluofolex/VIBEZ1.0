const quotes = [
  '“Cinema is a matter of what’s in the frame and what’s out.” — Martin Scorsese',
  '“Movies touch our hearts and awaken our vision.” — Martin Scorsese',
  '“The best way to get started is to quit talking and begin doing.” — Walt Disney',
  '“There is no place like home unless you’re a movie star.” — Anonymous'
];

const typewriter = (element, text, delay = 50) => {
  element.textContent = '';
  text.split('').forEach((char, index) => {
    setTimeout(() => {
      element.textContent += char;
    }, index * delay);
  });
};

const showQuote = (container) => {
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  container.textContent = quote;
};

const initTheme = (toggleButton) => {
  const saved = localStorage.getItem('vibez-theme');
  if (saved === 'cinema') {
    document.body.classList.add('cinema-mode');
    toggleButton.textContent = 'Classic Mode';
  }
};

const createThemeToggle = () => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'theme-toggle';
  button.textContent = 'Cinema Mode';
  button.addEventListener('click', () => {
    const isCinema = document.body.classList.toggle('cinema-mode');
    button.textContent = isCinema ? 'Classic Mode' : 'Cinema Mode';
    localStorage.setItem('vibez-theme', isCinema ? 'cinema' : 'classic');
  });
  return button;
};

const initWatchNow = () => {
  const watchButton = document.querySelector('.button');
  if (!watchButton) return;
  watchButton.addEventListener('click', (event) => {
    event.preventDefault();
    watchButton.textContent = 'Loading movies...';
    watchButton.blur();
    setTimeout(() => {
      window.location.href = watchButton.href;
    }, 450);
  });
};

const initCategories = () => {
  document.querySelectorAll('ul li').forEach((item) => {
    item.addEventListener('mouseenter', () => item.classList.add('highlight'));
    item.addEventListener('mouseleave', () => item.classList.remove('highlight'));
    item.addEventListener('click', () => {
      item.classList.toggle('highlight');
      item.style.transition = 'transform 0.2s ease';
    });
  });
};

const init = () => {
  const header = document.querySelector('header');
  const main = document.querySelector('main');
  const heading = document.querySelector('h1');
  const quoteBox = document.createElement('div');

  quoteBox.className = 'quote-box';
  showQuote(quoteBox);
  main.insertBefore(quoteBox, heading.nextElementSibling);

  const themeButton = createThemeToggle();
  if (header) {
    header.appendChild(themeButton);
  }

  initTheme(themeButton);
  initWatchNow();
  initCategories();

  setTimeout(() => {
    document.body.classList.add('loaded');
    const brand = heading.querySelector('.trademark');
    const rawText = heading.textContent.replace(brand ? brand.textContent : '', '').trim();
    heading.textContent = '';
    if (brand) heading.appendChild(brand);
    const titleNode = document.createTextNode('');
    heading.insertBefore(titleNode, brand || null);
    typewriter(titleNode, rawText, 45);
  }, 120);

  setInterval(() => showQuote(quoteBox), 9000);
};

document.addEventListener('DOMContentLoaded', init);
