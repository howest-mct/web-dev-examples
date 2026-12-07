const form = document.querySelector('form');
const code = document.querySelector('.js-code');
const shapes = ['rect', 'circle', 'line'];

const update = () => {
  form.querySelectorAll('.js-control').forEach((input) => {
    document
      .querySelector(`.js-${input.dataset.shape}`)
      .setAttribute(input.name, input.value);
    input.nextElementSibling.textContent = input.value;
  });

  code.textContent = shapes
    .map((shape) => {
      const element = document.querySelector(`.js-${shape}`);
      const attributes = [...element.attributes]
        .filter((attribute) => attribute.name !== 'class')
        .map((attribute) => `${attribute.name}="${attribute.value}"`)
        .join(' ');
      return `<${shape} ${attributes} />`;
    })
    .join('\n');
};

form.addEventListener('input', update);
// reset zet de waardes pas na het event terug, dus even wachten
form.addEventListener('reset', () => setTimeout(update));

update();
