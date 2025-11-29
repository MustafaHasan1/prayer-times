import moment from "moment";

export function getNextPrayer(timings) {
  const now = moment();
  const prayersOrder = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  
  let next = prayersOrder.find(p => moment(timings[p], "HH:mm").isAfter(now)) || "Fajr";
  let prayerTime = moment(timings[next], "HH:mm");
  
  if (prayerTime.isBefore(now)) {
    prayerTime.add(1, 'day');
  }

  const diff = prayerTime.diff(now);
  const duration = moment.duration(diff);
  const formatted = `${String(duration.hours()).padStart(2,'0')}:${String(duration.minutes()).padStart(2,'0')}:${String(duration.seconds()).padStart(2,'0')}`;

  return {
    nextPrayerKey: next,
    remainingTime: formatted
  };
}
