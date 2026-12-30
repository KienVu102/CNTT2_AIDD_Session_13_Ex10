/**
 * Parses and validates the attendee count filter input.
 * Empty/whitespace input means no filter is applied.
 */
export function parseAttendeeFilter(rawValue) {
  const trimmed = String(rawValue ?? '').trim();
  if (trimmed === '') {
    return {valid: true, minCapacity: null, error: ''};
  }

  if (!/^\d+$/.test(trimmed)) {
    return {
      valid: false,
      minCapacity: null,
      error: 'Số người dự họp phải là số nguyên dương (ví dụ: 8).',
    };
  }

  const parsed = Number(trimmed);
  if (!Number.isSafeInteger(parsed)) {
    return {
      valid: false,
      minCapacity: null,
      error: 'Số người dự họp quá lớn.',
    };
  }
  if (parsed <= 0) {
    return {
      valid: false,
      minCapacity: null,
      error: 'Số người dự họp phải lớn hơn 0.',
    };
  }

  return {valid: true, minCapacity: parsed, error: ''};
}

/**
 * Filters rooms by minimum capacity based on the raw attendee input.
 * When input is invalid, returns all rooms along with the validation error
 * so the UI never renders a blank screen.
 */
export function filterRoomsByCapacity(rooms, rawValue) {
  const {valid, minCapacity, error} = parseAttendeeFilter(rawValue);
  if (!valid || minCapacity === null) {
    return {rooms, minCapacity: null, error};
  }

  const filtered = rooms.filter((room) => Number(room.capacity) >= minCapacity);
  return {rooms: filtered, minCapacity, error: ''};
}

