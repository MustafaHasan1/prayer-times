import { useState, useEffect } from "react";
import axios from "axios";
import moment from "moment";
import { getNextPrayer } from "../Utilis/prayerUtils.js";

moment.locale('ar');

export default function usePrayerTimes(city) {
  const [timings, setTimings] = useState({});
  const [today, setToday] = useState("");
  const [nextPrayerKey, setNextPrayerKey] = useState("");
  const [remainingTime, setRemainingTime] = useState("");

  useEffect(() => {
    const fetchTimings = async () => {
      try {
        const response = await axios.get(
          `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Palestine&method=4`
        );
        const apiTimings = response.data.data.timings;

        setTimings({
          Fajr: apiTimings.Fajr,
          Dhuhr: apiTimings.Dhuhr,
          Asr: apiTimings.Asr,
          Maghrib: apiTimings.Maghrib,
          Isha: apiTimings.Isha,
        });
      } catch (error) {
        console.error("Error fetching prayer timings:", error);
      }
    };

    fetchTimings();
  }, [city]);

  useEffect(() => {
    if (!timings.Fajr) return;

    const interval = setInterval(() => {
      const now = moment();
      setToday(now.format("dddd، DD MMMM YYYY | HH:mm:ss"));

      const { nextPrayerKey: nextKey, remainingTime: nextRemaining } = getNextPrayer(timings);
      setNextPrayerKey(nextKey);
      setRemainingTime(nextRemaining);
    }, 1000);

    return () => clearInterval(interval);
  }, [timings]);

  return { timings, today, nextPrayerKey, remainingTime };
}
