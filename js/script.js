

// DEL 1: ACTIONS-OBJEKTET – allt sidan kan GÖRA

// Namnen måste vara exakt samma som i data-js-action.
// De har bindestreck, därför står de inom citattecken.
// element = knappen eller fältet som användaren använde.
const actions = {

  // data-js-action="toggle-menu" (menyknappen på alla sidor)
  'toggle-menu'(button) {
    // 3. TARGET: menyn som ska visas eller döljas
    const menu = document.querySelector('[data-js-target="menu"]');

    // aria-expanded berättar för skärmläsaren om menyn är öppen
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isOpen));

    // hidden döljer menyn för både skärm och skärmläsare
    menu.hidden = isOpen;
  },

  // data-js-action="filter-skills" (filterknapparna på kompetenser.html)
  'filter-skills'(button) {
    filterList(button, 'skill-list');
  },

  'filter-projects'(button) {
    filterList(button, 'project-list');
  },

  // data-js-action="copy-email" (knappen på kontakt.html)
  'copy-email'(button) {
    // 2. DATA: adressen ligger i data-email på knappen
    const email = button.dataset.email;

    // 3. TARGET: där kvittot ska visas
    const message = document.querySelector('[data-js-target="copy-message"]');

    // Webbläsarens inbyggda funktion som kopierar texten till urklipp
    navigator.clipboard.writeText(email);

    // textContent skriver ut texten säkert. aria-live gör att skärmläsaren läser upp den.
    message.textContent = 'E-postadressen ' + email + ' är kopierad.';
  },

  // data-js-action="count-characters" (meddelandefältet på kontakt.html)
  'count-characters'(field) {
    // 2. DATA: data-max-length blir maxLength i dataset (camelCase)
    const max = field.dataset.maxLength;

    // 3. TARGET: där antalet tecken visas
    const counter = document.querySelector('[data-js-target="character-count"]');

    counter.textContent = field.value.length + ' av ' + max + ' tecken.';
  }
};

// Hjälpfunktion som både filter-skills och filter-projects använder.
function filterList(button, targetName) {
  const category = button.dataset.category;
  const target = document.querySelector('[data-js-target="' + targetName + '"]');
  const items = target.querySelectorAll('[data-category]');

  for (let i = 0; i < items.length; i++) {
    items[i].hidden = category !== 'alla' && items[i].dataset.category !== category;
  }

  // aria-pressed visar för skärmläsaren vilken knapp som är vald
  const buttons = document.querySelectorAll('[data-js-action="' + button.dataset.jsAction + '"]');
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].setAttribute('aria-pressed', String(buttons[i] === button));
  }
}

// En ny knapp behöver bara ny HTML och en ny funktion i actions – lyssnaren ändras inte.
document.addEventListener('click', (event) => {
  // closest() letar uppåt från det man klickade på efter ett data-js-action
  const element = event.target.closest('[data-js-action]');

  // Klickade man på något annat, eller ett fält som inte ska reagera på klick? Då slutar vi här.
  if (!element || element.tagName === 'TEXTAREA') return;

  // 1. ACTION: data-js-action → dataset.jsAction, t.ex. "copy-email"
  const actionName = element.dataset.jsAction;

  // Kör funktionen och skicka med elementet, t.ex. actions['copy-email'](element)
  if (actions[actionName]) {
    actions[actionName](element);
  }
});

// Textfältet ska reagera när man skriver, inte när man klickar.
document.addEventListener('input', (event) => {
  const element = event.target.closest('[data-js-action]');
  if (!element) return;

  const actionName = element.dataset.jsAction;
  if (actions[actionName]) {
    actions[actionName](element);
  }
});
