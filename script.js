// OPEN WEDDING INVITATION
function enterWebsite() {
 document.getElementById("welcomeScreen")
 .style.display = "none";
 document.getElementById("mainWebsite")
 .style.display = "block";
 // Start music if an MP3 has been added.
 const music = document.getElementById("backgroundMusic");
 music.play().then(() => {
 document.getElementById("musicButton")
 .textContent = "🎵 Pause Music";
 }).catch(() => {
 document.getElementById("musicButton")
 .textContent = "🎵 Play Music";
 });
}
// WEDDING COUNTDOWN
// Format: Year-Month-DayTTime+Timezone
const weddingDate = new Date(
 "2027-02-14T17:30:00+05:30"
).getTime();
function updateCountdown() {
 const now = new Date().getTime();
 const distance = Math.max(0, weddingDate - now);
 const days = Math.floor(
 distance / (1000 * 60 * 60 * 24)
 );
 const hours = Math.floor(
 (distance / (1000 * 60 * 60)) % 24
 );
 const minutes = Math.floor(
 (distance / (1000 * 60)) % 60
 );
 const seconds = Math.floor(
 (distance / 1000) % 60
 );
 document.getElementById("days")
 .textContent = days;
 document.getElementById("hours")
 .textContent = hours;
 document.getElementById("minutes")
 .textContent = minutes;
 document.getElementById("seconds")
 .textContent = seconds;
}
updateCountdown();
setInterval(updateCountdown, 1000);
// MUSIC PLAYER
function toggleMusic() {
 const music = document.getElementById("backgroundMusic");
 const button = document.getElementById("musicButton");
 if (music.paused) {
 music.play().then(() => {
 button.textContent = "🎵 Pause Music";
 }).catch(() => {
 alert(
 "Music is unavailable. Please add music.mp3 to your website folder."
 );
 });
 } else {
 music.pause();
 button.textContent = "🎵 Play Music";
 }
}
// RSVP FORM
document.getElementById("rsvpForm")
 .addEventListener("submit", function(event) {
 event.preventDefault();
 const name = document.getElementById("guestName")
 .value.trim();
 const attendance = document.getElementById("attendance")
 .value;
 if (!name || !attendance) {
 return;
 }
 const message = document.getElementById("rsvpMessage");
 if (attendance === "Yes") {
 message.textContent =
 "Thank you, " + name +
 "! We are excited to celebrate with you! ❤️";
 } else {
 message.textContent =
 "Thank you for responding, " + name +
 ". We will miss you! 💕";
 }
 });
