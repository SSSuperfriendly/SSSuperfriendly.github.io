// All years remain readable as ordinary anchor targets without JavaScript.
(() => {
  const nav = document.querySelector('.news-years');
  const links = Array.from(nav.querySelectorAll('a'));
  if (!links.length) return;
  const groups = links.map(link => document.getElementById(link.hash.slice(1)));
  const [newer, older] = nav.querySelectorAll('button');
  newer.hidden = older.hidden = links.length < 2;
  let current;

  function showYear(index) {
    // Keep up to four nearby years in the rail as the archive grows.
    const start = Math.max(0, Math.min(index - 1, links.length - 4));
    links.forEach((link, i) => {
      link.hidden = i < start || i >= start + 4;
      if (i === index) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      groups[i].hidden = i !== index;
    });
    newer.disabled = index === 0;
    older.disabled = index === links.length - 1;
    current = index;
  }

  function selectYear(index) {
    if (!links[index]) return;
    if (index !== current) {
      history.pushState(null, '', links[index].hash);
      showYear(index);
    }
    if (nav.parentElement.getBoundingClientRect().top < 72) {
      nav.parentElement.scrollIntoView({ block: 'start' });
    }
  }

  links.forEach((link, i) => link.addEventListener('click', event => {
    if (event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    selectYear(i);
  }));
  newer.addEventListener('click', () => selectYear(current - 1));
  older.addEventListener('click', () => selectYear(current + 1));
  nav.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const destinations = {
      ArrowUp: current - 1, ArrowLeft: current - 1, Home: 0,
      ArrowDown: current + 1, ArrowRight: current + 1, End: links.length - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    selectYear(destinations[event.key]);
    links[current].focus({ preventScroll: true });
  });

  function followHash() {
    showYear(Math.max(0, links.findIndex(link => link.hash === location.hash)));
  }
  window.addEventListener('hashchange', followHash);
  followHash();
})();
