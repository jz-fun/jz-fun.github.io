// Only the FeedPulse counter records a page view. The map reads recent visits.
(() => {
  const section = document.getElementById('visitors');
  if (!section?.dataset.site) return;

  const world = section.querySelector('.visitor-map__world');
  const detail = section.querySelector('.visitor-map__detail');
  const url = 'https://feed-pulse.com/api/visitor-map/' +
    encodeURIComponent(section.dataset.site) + '?hours=24&limit=400';

  function render(points) {
    const places = new Map();
    for (const { lat, lng, country, country_name, country_code } of points) {
      if (!Number.isFinite(lat) || !Number.isFinite(lng) ||
          lat < -60 || lat > 86 || Math.abs(lng) > 180) continue;
      const name = country || country_name || country_code || 'Unknown location';
      const key = name + ':' + lat.toFixed(1) + ':' + lng.toFixed(1);
      if (!places.has(key)) places.set(key, { lat, lng, name, count: 0 });
      places.get(key).count++;
    }

    const pins = document.createDocumentFragment();
    for (const { lat, lng, name, count } of places.values()) {
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'visitor-map__pin';
      // Match the latitude-dependent horizontal scale and crop of visitor-world.svg.
      const x = 180 + lng * (0.86 + 0.14 * Math.cos(lat * Math.PI / 120));
      pin.style.left = x / 3.6 + '%';
      pin.style.top = (86 - lat) / 1.47 + '%';
      pin.style.setProperty('--size', Math.min(19, 9 + 1.5 * Math.log2(count)) + 'px');
      const label = name + ' · ' + count + (count === 1 ? ' visit' : ' visits');
      pin.setAttribute('aria-label', label);
      const show = () => { detail.textContent = label; };
      pin.addEventListener('focus', show);
      pin.addEventListener('mouseenter', show);
      pin.addEventListener('click', show);
      pins.append(pin);
    }
    world.querySelectorAll('button').forEach(pin => pin.remove());
    world.append(pins);
    detail.textContent = places.size ? 'Select a dot to see visits.' : 'No recent locations yet.';
  }

  let visible = false;
  let pending = false;
  let firstRead = true;
  const interacting = () => world.querySelector('button:focus, button:hover');

  async function refresh() {
    if (!visible || pending || document.hidden || interacting()) return;
    pending = true;
    try {
      const response = await fetch(url, { credentials: 'omit', signal: AbortSignal.timeout(12000) });
      if (!response.ok) throw new Error('Visitor data unavailable');
      const data = await response.json();
      if (!Array.isArray(data.points)) throw new Error('Invalid visitor data');
      if (!interacting()) render(data.points);
      // The initial map read can finish before the counter's first request.
      if (firstRead && !data.points.length) setTimeout(refresh, 4000);
      firstRead = false;
    } catch {
      if (!world.querySelector('button')) detail.textContent = 'Location data temporarily unavailable.';
    } finally {
      pending = false;
    }
  }

  // The map follows a long publication list. Poll only near the viewport.
  let timer;
  const observer = new IntersectionObserver(([entry]) => {
    clearInterval(timer);
    visible = entry.isIntersecting;
    if (!visible) return;
    refresh();
    timer = setInterval(refresh, 30000);
  }, { rootMargin: '250px' });
  observer.observe(section);
  document.addEventListener('visibilitychange', refresh);
})();
