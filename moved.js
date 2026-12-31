/* The site now lives at another address. A browser keeps recipes per address, so they do not move along:
   send people on at once, unless this browser still holds recipes of theirs. Then offer the backup file first. */
(() => {
  const KEY = 'nutrition-label-maker', to = 'https://foodcompliance.github.io/' + location.hash;
  const list = a => Array.isArray(a) ? a.filter(o => o && typeof o === 'object') : [];
  let recipes = [], mine = [];
  try { const s = JSON.parse(localStorage.getItem(KEY)) || {}; recipes = list(s.recipes).filter(r => !r.sample); mine = list(s.mine); } catch { /* nothing readable is stored here */ }
  if (!recipes.length && !mine.length) return location.replace(to);
  const count = (n, one, many) => n ? `${n} ${n === 1 ? one : many}` : '';
  addEventListener('DOMContentLoaded', () => {
    const $ = id => document.getElementById(id), both = [count(recipes.length, 'recipe', 'recipes'), count(mine.length, 'raw material', 'raw materials')].filter(Boolean).join(' and ');
    $('new').href = $('go').href = to;
    $('what').textContent = `This browser still has ${both} of yours, saved at the old address. To take your work along, save a backup file here. Then choose “Open a backup file” on the Label maker page of the new address.`;
    $('kept').hidden = false;
    $('save').addEventListener('click', () => {
      const a = document.createElement('a'), data = JSON.stringify({ app: KEY, recipes, mine }, null, 1);
      a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = 'nutrition-label-recipes.json';
      document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      $('done').textContent = 'The file nutrition-label-recipes.json is in your downloads.';
    });
  });
})();
