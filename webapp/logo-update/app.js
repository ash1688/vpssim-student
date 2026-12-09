// Reads the sim's state from the URL fragment and shows either the database
// error or the site. The menu is the products table's available rows, which
// the sim passes in `menu` as [name, '£price'] pairs; older sims didn't, so
// the seeded products stand in for them.

(function () {
  var params = new URLSearchParams(location.hash.slice(1));
  var connected = params.get('db') === 'ok';
  var name = params.get('name') || 'a student';
  var ip = params.get('ip') || 'unknown';

  var MENU = [
    ['Sourdough loaf', '£4.20'],
    ['Seeded rye', '£3.80'],
    ['Focaccia', '£3.40'],
    ['Cinnamon swirl', '£2.50'],
    ['Almond croissant', '£2.90'],
    ['Lemon drizzle slice', '£2.60'],
    ['Cheese & onion pasty', '£3.10'],
  ];
  try {
    if (params.has('menu')) MENU = JSON.parse(params.get('menu'));
  } catch (e) {
    // A damaged fragment keeps the stand-in menu.
  }

  // Which group each known product sits in, and a line about it. Products
  // the database has that aren't listed here (a student can add rows) still
  // show, under "More from the oven".
  var ABOUT = {
    'Sourdough loaf': ['Bread', 'Our 36-hour house loaf with a dark, crackly crust'],
    'Seeded rye': ['Bread', 'Dense and nutty, with sunflower and pumpkin seeds'],
    'Focaccia': ['Bread', 'Olive oil, rosemary and sea salt'],
    'Cinnamon swirl': ['Sweet', 'Buttery dough rolled with cinnamon sugar'],
    'Almond croissant': ['Sweet', 'Twice-baked with frangipane and toasted almonds'],
    'Lemon drizzle slice': ['Sweet', 'Sharp, sticky and very popular'],
    'Christmas stollen': ['Sweet', 'Fruit, spice and a seam of marzipan'],
    'Cheese & onion pasty': ['Savoury', 'Mature Cheddar in flaky pastry'],
  };
  var GROUPS = ['Bread', 'Sweet', 'Savoury', 'More from the oven'];

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  if (connected) {
    var menu = document.getElementById('menu');
    if (!MENU.length) {
      menu.append(el('p', 'menu-empty', 'No products to show right now. Please check back soon.'));
    }
    var byGroup = {};
    MENU.forEach(function (item) {
      var about = ABOUT[item[0]] || ['More from the oven', ''];
      (byGroup[about[0]] = byGroup[about[0]] || []).push([item[0], about[1], item[1]]);
    });
    GROUPS.forEach(function (group) {
      if (!byGroup[group]) return;
      var card = el('div', 'menu-group');
      card.append(el('h3', '', group));
      var list = el('ul', 'menu-list');
      byGroup[group].forEach(function (item) {
        var li = el('li');
        var text = el('div');
        text.append(el('span', 'dish', item[0]));
        if (item[1]) text.append(el('span', 'desc', item[1]));
        li.append(text, el('span', 'price', item[2]));
        list.append(li);
      });
      card.append(list);
      menu.append(card);
    });
    document.getElementById('content').hidden = false;
  } else {
    document.getElementById('db-error-text').textContent = params.get('err') || 'Unknown error';
    document.getElementById('db-error').hidden = false;
    document.querySelector('.nav').hidden = true;
  }

  // Every student's deployment says whose it is, so screenshots can't be shared.
  document.getElementById('deployed-by').textContent = 'Deployed by ' + name + ' on ' + ip;

  // Section links scroll without touching the fragment, which holds the sim state.
  document.addEventListener('click', function (e) {
    var go = e.target.closest('[data-go]');
    if (!go) return;
    var target = document.getElementById(go.getAttribute('data-go'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // A redeploy changes the fragment: start again with the new state.
  window.addEventListener('hashchange', function () { location.reload(); });
})();
