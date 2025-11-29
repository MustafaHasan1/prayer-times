import { useState } from "react";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import { Stack, FormControl, InputLabel, Select, MenuItem, Box } from "@mui/material";
import Prayer from "./Prayer.jsx";
import FajrImage from '../assets/image/FajrPrayer.jpeg';
import DuhurImage from '../assets/image/DhuhrPrayer.jpeg';
import AsrImage from '../assets/image/AsrPrayer.jpeg';
import MaghribImage from '../assets/image/MaghribPrayer.jpeg';
import IshaImage from '../assets/image/IshaPrayer.jpeg';
import usePrayerTimes from "../hook/usePrayerTimes.js";

const cities = [
  { value: "Nablus", label: "نابلس" },
  { value: "Ramallah", label: "رام الله" },
  { value: "Gaza", label: "غزة" },
  { value: "Hebron", label: "الخليل" },
  { value: "Jericho", label: "أريحا" },
  { value: "Bethlehem", label: "بيت لحم" },
  { value: "Jenin", label: "جنين" },
  { value: "Tulkarm", label: "طولكرم" },
];

const prayers = [
  { name: "الفجر", key: "Fajr", image: FajrImage },
  { name: "الظهر", key: "Dhuhr", image: DuhurImage },
  { name: "العصر", key: "Asr", image: AsrImage },
  { name: "المغرب", key: "Maghrib", image: MaghribImage },
  { name: "العشاء", key: "Isha", image: IshaImage },
];

const commonTextStyle = {
  fontFamily: "Arial, sans-serif",
  color: "#2b5230", // أخضر داكن متناسق مع الثيم
};

export default function MainContent() {
  const [city, setCity] = useState("Nablus");
  const { timings, today, nextPrayerKey, remainingTime } = usePrayerTimes(city);

  const handleChange = (event) => setCity(event.target.value);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        px: { xs: 2, sm: 4, md: 6 },
        py: { xs: 3, sm: 5, md: 6 },
        background: "linear-gradient(to bottom, #e6f2e6, #ffffff)",
      }}
    >
      {/* التاريخ والمدينة + الوقت المتبقي للصلاة القادمة */}
      <Grid container spacing={4} justifyContent="space-between" alignItems="center" sx={{ mb: 5 }}>
        <Grid item xs={12} md={6}>
          <Stack direction="column" alignItems="center" spacing={1}>
            <span style={{ fontSize: 16, ...commonTextStyle }}>{today}</span>
            <span style={{ fontSize: 24, fontWeight: "bold", ...commonTextStyle }}>
              {cities.find(c => c.value === city)?.label}
            </span>
          </Stack>
        </Grid>

        <Grid item xs={12} md={6}>
          <Stack direction="column" alignItems="flex-start" spacing={1}>
            <span style={{ fontSize: 16, ...commonTextStyle }}>
              متبقي حتى صلاة {prayers.find(p => p.key === nextPrayerKey)?.name || ""}
            </span>
            <span style={{ fontSize: 24, fontWeight: "bold", ...commonTextStyle }}>{remainingTime}</span>
          </Stack>
        </Grid>
      </Grid>

      {/* كاردات الصلوات */}
      <Grid container spacing={4} justifyContent="space-between">
        {prayers.map((p) => (
          <Grid key={p.key} item xs={12} sm={6} md={2.4}>
            <Prayer
              name={p.name}
              time={timings[p.key]}
              image={p.image}
              textStyle={commonTextStyle}
              isNext={p.key === nextPrayerKey}
            />
          </Grid>
        ))}
      </Grid>

      <Divider sx={{ borderColor: "black", opacity: 0.2, my: 5 }} />

      {/* اختيار المدينة */}
      <Stack direction="row" justifyContent="center" sx={{ mt: 5 }}>
        <FormControl sx={{ width: { xs: "80%", sm: "50%", md: "20%" } }}>
          <InputLabel
            id="city-select-label"
            sx={{ color: "#ffffff", fontFamily: "Arial, sans-serif", textAlign: "center" }}
          >
            المدينة
          </InputLabel>
          <Select
            labelId="city-select-label"
            id="city-select"
            value={city}
            onChange={handleChange}
            sx={{
              backgroundColor: "#377942ff",
              color: "#ffffff",
              fontFamily: "Arial, sans-serif",
              "& .MuiOutlinedInput-notchedOutline": { borderColor: "#2b5230" },
              "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#4b7a4b" },
            }}
            MenuProps={{
              PaperProps: {
                sx: {
                  backgroundColor: "#2b5230",
                  color: "#ffffff",
                  "& .MuiMenuItem-root:hover": { backgroundColor: "#4b7a4b" },
                  fontFamily: "Arial, sans-serif",
                },
              },
            }}
          >
            {cities.map((c) => (
              <MenuItem key={c.value} value={c.value}>{c.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>
    </Box>
  );
}
