function toMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function isRoomAvailable(bookings, candidate) {
  const start = toMinutes(candidate.startTime);
  const end = toMinutes(candidate.endTime);

  return !bookings.some((booking) => {
    if (booking.roomId !== candidate.roomId) return false;
    if (booking.date !== candidate.date) return false;
    
    return start < toMinutes(booking.endTime) && toMinutes(booking.startTime) < end;
  });
}


export function createBooking(rooms, bookings, candidate) {
  const fail = (error) => ({ success: false, bookings, error });

  if (!rooms.some((room) => room.id === candidate.roomId)) {
    return fail("Аудитория табылмады");
  }

  if (toMinutes(candidate.startTime) >= toMinutes(candidate.endTime)) {
    return fail("Уақыт аралығы дұрыс емес: басталу уақыты аяқталудан ерте болуы керек");
  }

  if (bookings.some((booking) => booking.id === candidate.id)) {
    return fail("Брондау id мәні қайталанады");
  }

  if (!isRoomAvailable(bookings, candidate)) {
    return fail("Уақыт аралықтары қабаттасады");
  }

  return { success: true, bookings: [...bookings, { ...candidate }], error: null };
}
