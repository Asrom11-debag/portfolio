// js/script.js – JavaScript-lagret (beteendet)
// JS hittar sina element ENDAST via data-js-* och data-*, aldrig via CSS-klasser eller id.
// Då kan CSS-utvecklaren byta namn på klasser utan att JavaScript slutar fungera.
//
// Strukturen följer kursens upplägg:
//   DEL 1: actions-objektet – en funktion för varje data-js-action i HTML.
//   DEL 2: lyssnare på hela dokumentet – läser data-js-action och kör rätt funktion.
//
// Krokarna i HTML:
//   1. ACTION  data-js-action = VAD ska hända?          (namnet på funktionen i actions)
//   2. DATA    data-*         = MED VILKEN information? (läses med element.dataset)
//   3. TARGET  data-js-target = VAR ska resultatet visas?

// =====================================================
// DEL 1: ACTIONS-OBJEKTET – allt sidan kan GÖRA
// =====================================================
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

  // data-js-action="filter-projects" (filterknapparna på projekt.html)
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
// Bara namnet på TARGET skiljer sig mellan sidorna.
function filterList(button, targetName) {
  // 2. DATA: vilken kategori knappen står för, t.ex. "webb" eller "alla"
  const category = button.dataset.category;

  // 3. TARGET: tabellen eller listan som ska filtreras
  const target = document.querySelector('[data-js-target="' + targetName + '"]');
  const items = target.querySelectorAll('[data-category]');

  // Visa bara raderna/projekten med samma data-category som knappen
  for (let i = 0; i < items.length; i++) {
    items[i].hidden = category !== 'alla' && items[i].dataset.category !== category;
  }

  // aria-pressed visar för skärmläsaren vilken knapp som är vald
  const buttons = document.querySelectorAll('[data-js-action="' + button.dataset.jsAction + '"]');
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].setAttribute('aria-pressed', String(buttons[i] === button));
  }
}

// =====================================================
// DEL 2: LYSSNARE PÅ HELA DOKUMENTET
// =====================================================
// I stället för en lyssnare på varje knapp lyssnar vi på hela sidan.
// Klick "bubblar" uppåt, så alla klick når document.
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
// Därför lyssnar vi även på "input" – samma princip: läs ACTION och kör rätt funktion.
document.addEventListener('input', (event) => {
  const element = event.target.closest('[data-js-action]');
  if (!element) return;

  const actionName = element.dataset.jsAction;
  if (actions[actionName]) {
    actions[actionName](element);
  }
});
