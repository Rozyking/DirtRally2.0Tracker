// Convert "3:58.223" to 238.223 seconds
export function toSeconds(time) {
  const [minutes, seconds] = time.split(":");
  return Number(minutes) * 60 + Number(seconds);
}

// Convert 238.223 back to "3:58.223"
export function formatSeconds(total) {
  const minutes = Math.floor(total / 60);
  const seconds = (total - minutes * 60).toFixed(3).padStart(6, "0");
  return minutes + ":" + seconds;
}

// Today's date as "YYYY-MM-DD" in the user's own time zone (toISOString would use UTC and can be a day off)
export function todayISO() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + month + "-" + day;
}
