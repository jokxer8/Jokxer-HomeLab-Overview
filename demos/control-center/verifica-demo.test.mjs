// Ejecutar: node --test verifica-demo.test.mjs
// Prueba de lógica y contrato estático. No abre un navegador ni usa la red.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
const filters = [...html.matchAll(/data-filter="([^"]+)" aria-pressed="([^"]+)"/g)];
const statuses = [...html.matchAll(/data-status="([^"]+)"/g)].map(m => m[1]);

function mount() {
  const tiles = statuses.map(status => ({ dataset: {status}, hidden: false }));
  const buttons = filters.map(([,filter,pressed]) => ({
    dataset: {filter}, pressed,
    addEventListener(type, handler) { assert.equal(type,'click'); this.click = handler; },
    setAttribute(name, value) { assert.equal(name,'aria-pressed'); this.pressed = value; }
  }));
  const bar = { hidden:true, querySelectorAll:() => buttons,
    removeAttribute(name) { assert.equal(name,'hidden'); this.hidden=false; } };
  const count = { textContent: html.match(/id="count"[^>]*>([^<]+)/)?.[1] };
  const document = {
    querySelector(selector) { return {'.bar':bar,'#count':count}[selector]; },
    querySelectorAll(selector) { assert.equal(selector,'[data-status]'); return tiles; }
  };
  assert.ok(script, 'Debe existir el script de la demostración');
  runInNewContext(script, { document }, { timeout: 1000 });
  return {bar, count, buttons, tiles};
}

test('la vista inicial distingue los tres estados y muestra Todos como activo', () => {
  const {bar, count, buttons, tiles} = mount();
  assert.equal(bar.hidden,false);
  assert.deepEqual(tiles.map(t => t.dataset.status), ['healthy','fault','missing']);
  assert.equal(count.textContent,'3 servicios en la vista.');
  assert.deepEqual(buttons.filter(b=>b.pressed==='true').map(b=>b.dataset.filter),['all']);
});

for (const status of ['healthy','fault','missing']) {
  test('selecciona y restablece el filtro: '+status, () => {
    const {count, buttons, tiles} = mount();
    const selected = () => buttons.filter(b=>b.pressed==='true').map(b=>b.dataset.filter);
    const visible = () => tiles.filter(t=>!t.hidden).map(t=>t.dataset.status);
    buttons.find(b=>b.dataset.filter===status).click();
    assert.deepEqual(visible(),[status]);
    assert.deepEqual(selected(),[status]);
    assert.equal(count.textContent,'1 servicio en la vista.');
    buttons.find(b=>b.dataset.filter==='all').click();
    assert.equal(visible().length,3);
    assert.deepEqual(selected(),['all']);
    assert.equal(count.textContent,'3 servicios en la vista.');
  });
}

test('el HTML declara el recuento accesible, los datos ficticios y el bloqueo de conexiones', () => {
  assert.match(html,/id="count"[^>]*aria-live="polite"/);
  assert.match(html,/datos ficticios/i);
  assert.match(html,/connect-src 'none'/);
  assert.match(html,/default-src 'none'/);
  assert.doesNotMatch(html,/<(?:script[^>]+src\s*=|iframe\b|form\b)/i);
});
