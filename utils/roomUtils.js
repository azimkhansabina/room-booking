
export function searchRooms(rooms, query) {
  const q = String(query ?? "").trim().toLowerCase();
  if (q === "") return [...rooms];
  return rooms.filter((room) => String(room.name).toLowerCase().includes(q));
}


export function filterByCapacity(rooms, minCapacity) {
  return rooms.filter((room) => room.capacity >= minCapacity);
}
