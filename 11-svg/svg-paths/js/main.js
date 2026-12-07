const SIZE = 100;
const STEP = 10;
const SVG_NS = 'http://www.w3.org/2000/svg';

const toPoints = (points) => points.map(([x, y]) => `${x},${y}`).join(' ');
const toPath = ([m, l1, l2, c1, c2, end]) =>
  `M ${m.join(' ')} L ${l1.join(' ')} L ${l2.join(' ')} C ${c1.join(' ')} ${c2.join(' ')} ${end.join(' ')} Z`;

const configs = {
  polyline: {
    attribute: 'points',
    points: [[10, 80], [30, 20], [50, 80], [70, 20], [90, 60]],
    build: toPoints,
  },
  polygon: {
    attribute: 'points',
    points: [[50, 10], [90, 40], [70, 90], [30, 90], [10, 40]],
    build: toPoints,
  },
  path: {
    attribute: 'd',
    points: [[10, 80], [30, 20], [70, 20], [90, 20], [90, 80], [50, 80]],
    controls: [3, 4], // indexen van de controlepunten van de kromme
    guides: [[2, 3], [5, 4]], // stippellijnen van ankerpunt naar controlepunt
    build: toPath,
  },
};

const resets = [];

const gridPath = () => {
  let d = '';
  for (let i = 0; i <= SIZE; i += STEP) {
    d += `M 0 ${i} H ${SIZE} M ${i} 0 V ${SIZE} `;
  }
  return d;
};

const snap = (value) =>
  Math.min(SIZE, Math.max(0, Math.round(value / STEP) * STEP));

document.querySelectorAll('.js-card').forEach((card) => {
  const config = configs[card.dataset.shape];
  const svg = card.querySelector('svg');
  const shape = card.querySelector('.js-shape');
  const handlesGroup = card.querySelector('.js-handles');
  const code = card.querySelector('.js-code');
  const initial = structuredClone(config.points);
  let points = structuredClone(initial);

  card.querySelector('.js-grid').setAttribute('d', gridPath());

  const guides = (config.guides ?? []).map(() => {
    const line = document.createElementNS(SVG_NS, 'line');
    line.setAttribute('class', 'guide');
    handlesGroup.append(line);
    return line;
  });

  const handles = points.map((_, index) => {
    const circle = document.createElementNS(SVG_NS, 'circle');
    const isControl = config.controls?.includes(index);
    circle.setAttribute('class', isControl ? 'handle handle--control' : 'handle');
    circle.setAttribute('r', 3);
    handlesGroup.append(circle);

    circle.addEventListener('pointerdown', (event) => {
      circle.setPointerCapture(event.pointerId);
    });

    circle.addEventListener('pointermove', (event) => {
      if (!circle.hasPointerCapture(event.pointerId)) return;
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
        svg.getScreenCTM().inverse()
      );
      points[index] = [snap(point.x), snap(point.y)];
      render();
    });

    return circle;
  });

  const render = () => {
    const value = config.build(points);
    shape.setAttribute(config.attribute, value);
    code.textContent = `<${card.dataset.shape} ${config.attribute}="${value}" />`;

    handles.forEach((circle, index) => {
      circle.setAttribute('cx', points[index][0]);
      circle.setAttribute('cy', points[index][1]);
    });

    guides.forEach((line, index) => {
      const [from, to] = config.guides[index];
      line.setAttribute('x1', points[from][0]);
      line.setAttribute('y1', points[from][1]);
      line.setAttribute('x2', points[to][0]);
      line.setAttribute('y2', points[to][1]);
    });
  };

  resets.push(() => {
    points = structuredClone(initial);
    render();
  });

  render();
});

document.querySelector('.js-reset').addEventListener('click', () => {
  resets.forEach((reset) => reset());
});
