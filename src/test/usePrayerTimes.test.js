import { renderHook, waitFor } from "@testing-library/react";
import usePrayerTimes from "../hook/usePrayerTimes.js"; 
import axios from "axios";

jest.mock("axios"); // Jest mock

describe("usePrayerTimes Hook", () => {
  test("fetches prayer times", async () => {
    axios.get.mockResolvedValueOnce({
      data: {
        data: {
          timings: {
            Fajr: "05:30",
            Dhuhr: "12:00",
            Asr: "15:30",
            Maghrib: "18:00",
            Isha: "19:30",
          },
        },
      },
    });

    const { result } = renderHook(() => usePrayerTimes("Nablus"));

    await waitFor(() => {
      expect(result.current.timings.Fajr).toBe("05:30");
      expect(result.current.timings.Dhuhr).toBe("12:00");
    });
  });
});
