import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {filterRoomsByCapacity, parseAttendeeFilter} from '../src/roomFilter.js';

const sampleRooms = [
  {id: 1, name: 'Phòng A', capacity: 4},
  {id: 2, name: 'Phòng B', capacity: 8},
  {id: 3, name: 'Phòng C', capacity: 12},
];

describe('room capacity filter helpers', () => {
  it('returns all rooms when input is empty or whitespace', () => {
    assert.deepEqual(parseAttendeeFilter(''), {valid: true, minCapacity: null, error: ''});
    assert.deepEqual(parseAttendeeFilter('   '), {valid: true, minCapacity: null, error: ''});

    const result = filterRoomsByCapacity(sampleRooms, '  ');
    assert.equal(result.error, '');
    assert.equal(result.rooms.length, 3);
  });

  it('filters rooms with capacity >= input number', () => {
    const result = filterRoomsByCapacity(sampleRooms, '8');
    assert.equal(result.error, '');
    assert.equal(result.minCapacity, 8);
    assert.deepEqual(
      result.rooms.map((r) => r.id),
      [2, 3],
    );
  });

  it('returns validation error and preserves rooms on negative or non-numeric input', () => {
    for (const badInput of ['-5', '0', 'abc', '2.5', '8a']) {
      const result = filterRoomsByCapacity(sampleRooms, badInput);
      assert.equal(result.minCapacity, null);
      assert.ok(result.error.length > 0, `Expected error for "${badInput}"`);
      assert.equal(result.rooms.length, 3);
    }

    const overflow = filterRoomsByCapacity(sampleRooms, '99999999999999999');
    assert.equal(overflow.minCapacity, null);
    assert.equal(overflow.error, 'Số người dự họp quá lớn.');
    assert.equal(overflow.rooms.length, 3);
  });
});

