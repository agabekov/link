(() => {
  const status = document.getElementById('github-status');
  const container = document.getElementById('github-calendar');
  const summary = document.getElementById('github-summary');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  const dayLength = 86400000;
  const namespace = 'http://www.w3.org/2000/svg';
  const dateFormat = new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
  const plurals = new Intl.PluralRules('ru');
  function countText(count) {
    const word = { one: 'коммит', few: 'коммита', many: 'коммитов', other: 'коммита' }[plurals.select(count)];
    return `${count.toLocaleString('ru')} ${word}`;
  }

  function element(name, attributes, text) {
    const node = document.createElementNS(namespace, name);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function render(data) {
    if (!Array.isArray(data.contributions) || !data.contributions.length || data.contributions.length > 371) {
      throw new Error('Invalid contribution calendar');
    }
    const days = data.contributions.map(day => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day.date) || !Number.isInteger(day.count) || day.count < 0 || !Number.isInteger(day.level) || day.level < 0 || day.level > 4) {
        throw new Error('Invalid contribution day');
      }
      const timestamp = Date.parse(`${day.date}T00:00:00Z`);
      if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== day.date) throw new Error('Invalid date');
      return { ...day, timestamp };
    }).sort((a, b) => a.timestamp - b.timestamp);
    for (let index = 1; index < days.length; index++) {
      if (days[index].timestamp - days[index - 1].timestamp !== dayLength) throw new Error('Incomplete calendar');
    }
    const start = days[0].timestamp;
    const offset = new Date(start).getUTCDay();
    const columns = Math.ceil((days.length + offset) / 7);
    const graphWidth = columns * 18 - 4;
    const total = days.reduce((sum, day) => sum + day.count, 0);
    const totalText = `${countText(total)} за последний год`;
    const graph = element('svg', {
      class: 'github-graph', viewBox: `0 0 ${graphWidth} 122`,
      role: 'img', 'aria-label': `${totalText}. С ${dateFormat.format(start)} по ${dateFormat.format(days.at(-1).timestamp)}.`
    });
    const monthLabels = document.createElement('div');
    monthLabels.className = 'github-months';
    monthLabels.setAttribute('aria-hidden', 'true');
    const nextMonthIndex = days.findIndex(day => day.date.slice(0, 7) !== days[0].date.slice(0, 7));
    const showFirstMonth = nextMonthIndex === -1 || nextMonthIndex + offset >= 21;
    days.forEach((day, index) => {
      const date = new Date(day.timestamp);
      const position = index + offset;
      const column = Math.floor(position / 7);
      if ((index === 0 && showFirstMonth) || date.getUTCDate() === 1) {
        const label = document.createElement('span');
        label.textContent = months[date.getUTCMonth()];
        label.style.setProperty('--month-start', `${100 * column * 18 / graphWidth}%`);
        monthLabels.append(label);
      }
      const square = element('rect', {
        class: 'github-day', x: column * 18, y: (position % 7) * 18,
        width: 14, height: 14, rx: 2, 'data-level': day.level
      });
      square.append(element('title', {}, `${dateFormat.format(date)}: ${countText(day.count)}`));
      graph.append(square);
    });
    container.prepend(graph, monthLabels);
    summary.textContent = totalText;
    status.hidden = true;
    container.hidden = false;
  }

  status.textContent = 'Загрузка активности…';
  fetch('https://github-contributions-api.jogruber.de/v4/agabekov?y=last', { signal: controller.signal })
    .then(response => {
      if (!response.ok) throw new Error('GitHub calendar request failed');
      return response.json();
    })
    .then(render)
    .catch(() => { status.textContent = 'Не удалось загрузить активность. Она доступна в профиле GitHub.'; })
    .finally(() => clearTimeout(timeout));
})();
