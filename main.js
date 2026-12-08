import { rooms, bookings } from "./data/data.js";
import { searchRooms, filterByCapacity } from "./utils/roomUtils.js";
import { createBooking } from "./services/bookingService.js";

const names = (list) => list.map((room) => room.name);

function checkEqual(title, expected, actual) {
  const ok = JSON.stringify(expected) === JSON.stringify(actual);
  console.log(`\n${title}`);
  console.log("  Күтілетін:", JSON.stringify(expected));
  console.log("  Нақты:    ", JSON.stringify(actual));
  console.log("  Нәтиже:   ", ok ? "OK" : "ҚАТЕ");
  return ok;
}

function checkBooking(title, expectedSuccess, expectedError, candidate) {
  const result = createBooking(rooms, bookings, candidate);
  const ok =
    result.success === expectedSuccess &&
    (expectedSuccess ? result.error === null : result.error === expectedError) &&
    (expectedSuccess ? result.bookings.length === bookings.length + 1
                     : result.bookings === bookings);
  console.log(`\n${title}`);
  console.log("  Күтілетін:", expectedSuccess ? "Сәтті" : `Бас тарту: ${expectedError}`);
  console.log("  Нақты:    ", result.success ? "Сәтті: жаңа брондау жасалды" : `Бас тарту: ${result.error}`);
  console.log("  Брондаулар саны:", result.bookings.length, "(бастапқы:", bookings.length + ")");
  console.log("  Нәтиже:   ", ok ? "OK" : "ҚАТЕ");
  return ok;
}

const base = { id: 2, studentName: "Student", date: "2026-12-10" };
const results = [];

console.log("=== Сценарийлер ===");

results.push(checkEqual("1a. «301» бойынша іздеу", ["301"], names(searchRooms(rooms, "301"))));
results.push(checkEqual("1b. Сыйымдылығы >= 30", ["301", "502"], names(filterByCapacity(rooms, 30))));

results.push(checkBooking("2. №301, 09:30–10:30", false, "Уақыт аралықтары қабаттасады",
  { ...base, roomId: 1, startTime: "09:30", endTime: "10:30" }));

results.push(checkBooking("3. №301, 11:30–12:00", true, null,
  { ...base, roomId: 1, startTime: "11:30", endTime: "12:00" }));

results.push(checkBooking("4. №405, 10:00–11:30", true, null,
  { ...base, roomId: 2, startTime: "10:00", endTime: "11:30" }));

results.push(checkBooking("5. №301, 11:00–10:00", false,
  "Уақыт аралығы дұрыс емес: басталу уақыты аяқталудан ерте болуы керек",
  { ...base, roomId: 1, startTime: "11:00", endTime: "10:00" }));

results.push(checkBooking("6. Жүйеде жоқ №999 аудиториясы", false, "Аудитория табылмады",
  { ...base, roomId: 999, startTime: "10:00", endTime: "11:00" }));

const passed = results.filter(Boolean).length;
console.log(`\n=== Жиыны: ${passed}/${results.length} тест сәтті ===`);
