'use strict';

const assert = require('node:assert/strict');
const { mystery, nights, bit, remaining, count } = require('./dist/mysteries.js');

// Evaluate each witness directly from the room numbers and contents. This
// oracle deliberately does not consult a clue's precomputed bit mask.
const floor = n => Math.ceil(n / 4);
function matches(clue, room, rooms) {
  const [a,b] = clue.values;
  const { n, o, c } = room;
  const neighbours = rooms.filter(r => floor(n) === floor(r.n) && Math.abs(r.n-n) === 1);
  const onFloor = rooms.filter(r => floor(n) === floor(r.n));
  const prop = r => r[a] === b;
  switch (clue.kind) {
    case 'even': return n % 2 === 0;
    case 'odd': return n % 2 === 1;
    case 'low': return n <= 8;
    case 'high': return n >= 9;
    case 'edge': return [1,4,5,8,9,12].includes(n);
    case 'inner': return [2,3,6,7,10,11,13].includes(n);
    case 'notFloor': return floor(n) !== a;
    case 'notObject': return o !== a;
    case 'notColour': return c !== a;
    case 'object': return o === a || o === b;
    case 'colour': return c === a || c === b;
    case 'either': return c === a || o === b;
    case 'floor': return onFloor.some(prop);
    case 'absent': return !onFloor.some(prop);
    case 'beside': return neighbours.some(prop);
    case 'away': return !neighbours.some(prop);
    default: throw new Error('Unknown clue: ' + clue.kind);
  }
}

const layouts = new Set();
function check(id) {
  const m = mystery(id);
  assert.equal(m.code, id);
  assert.deepEqual(m, mystery(id));
  assert.equal(m.rooms.length, 13);
  const arrangement = m.rooms.map(r => 4 * r.c + r.o);
  assert.equal(new Set(arrangement).size, 13);
  layouts.add(arrangement.join(','));
  assert.equal(m.clues.length, m.number > 10 ? 5 : m.number && m.number <= 5 ? 3 : 4);
  let options = m.rooms;
  m.clues.forEach((clue, i) => {
    m.rooms.forEach((r,j) => {
      assert.equal(r.n, j+1);
      assert.equal(r.floor, floor(r.n));
      assert.equal(matches(clue, r, m.rooms), !!(clue.mask & bit(r.n)));
    });
    const left = options.filter(r => matches(clue, r, m.rooms));
    assert(left.length < options.length);
    assert.equal(count(remaining(m.clues.slice(0,i+1))), left.length);
    options = left;
    const omitted = m.rooms.filter(r => m.clues.every((c,j) => i === j || matches(c,r,m.rooms)));
    assert(omitted.length > 1, 'Unnecessary clue on ' + id);
  });
  assert.deepEqual(options.map(r => r.n), [m.target]);
  assert.equal(remaining(m.clues), bit(m.target));
}
assert.equal(nights.length, 12);
for (let i = 1; i <= nights.length; i++) check('night-' + i);
for (let i = 1; i <= 9999; i++) check('extra-' + i);
for (let day = 1; day <= 365; day++)
  check('daily-' + new Date(Date.UTC(2026, 0, day)).toISOString().slice(0, 10));
assert.equal(layouts.size, 12 + 9999 + 365);
console.log('Verified 12 nights, 9,999 extra mysteries and a year of daily cases.');
console.log('All 10,376 layouts are distinct, deterministic and uniquely solvable. Every clue is necessary.');
