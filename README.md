# room-booking

Университет аудиторияларын брондауға арналған консольдік жүйе (Node.js, ES модульдері). Аудиторияларды іздеуге, сыйымдылығы бойынша сүзгілеуге, қолжетімділігін тексеруге және уақыт аралықтары қабаттаспайтындай брондау жасауға мүмкіндік береді.

## Іске қосу

Node.js 18+ қажет.

```bash
node main.js
```

немесе `npm start`. Бағдарлама сценарийлерді орындап, күтілетін және нақты нәтижелерді консольге шығарады.

## Құрылым

- `data/data.js` — бастапқы деректер
- `utils/roomUtils.js` — `searchRooms`, `filterByCapacity`
- `services/bookingService.js` — `isRoomAvailable`, `createBooking`
- `main.js` — сценарийлерді іске қосу

Толық сипаттама: [architecture.md](architecture.md).
