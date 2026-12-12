import {test} from 'node:test';
import assert from 'node:assert/strict';
import {atLocal,localDate,quiet} from '../src/time.ts';
test('local time conversion handles regular, skipped and repeated DST times',()=>{
 assert.equal(atLocal('2026-12-06','18:00','America/Toronto'),'2026-12-06T23:00:00.000Z');
 assert.equal(atLocal('2027-03-14','02:30','America/Toronto'),'2027-03-14T07:30:00.000Z');
 assert.equal(atLocal('2026-11-01','01:30','America/Toronto'),'2026-11-01T05:30:00.000Z');
 assert.equal(localDate('2026-12-07T02:00:00Z','America/Toronto'),'2026-12-06');
 assert.equal(quiet('2026-12-07T02:00:00Z','America/Toronto'),true);
});
