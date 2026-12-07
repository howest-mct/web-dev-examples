const svg = document.querySelector('.js-svg');
const form = document.querySelector('form');
const code = document.querySelector('.js-code');

const update = () => {
  const values = {};
  form.querySelectorAll('.js-control').forEach((input) => {
    values[input.name] = input.value;
    input.nextElementSibling.textContent = input.value;
  });

  const viewBox = `${values.minX} ${values.minY} ${values.vbWidth} ${values.vbHeight}`;

  svg.setAttribute('width', values.width);
  svg.setAttribute('height', values.height);
  svg.setAttribute('viewBox', viewBox);

  const par = form.querySelector('.js-par').value;
  svg.setAttribute('preserveAspectRatio', par);

  code.textContent = `<svg width="${values.width}" height="${values.height}" viewBox="${viewBox}" preserveAspectRatio="${par}">`;
};

form.addEventListener('input', update);
// reset zet de waardes pas na het event terug, dus even wachten
form.addEventListener('reset', () => setTimeout(update));

update();
