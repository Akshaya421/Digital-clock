```javascript
document.addEventListener("DOMContentLoaded", function () {

    function displayTime() {

        const today = new Date();

        let hours = today.getHours();
        let minutes = today.getMinutes();
        let seconds = today.getSeconds();

        // Check AM or PM
        const ampm = hours >= 12 ? "PM" : "AM";

        // Convert 24-hour format to 12-hour format
        hours = hours % 12 || 12;

        // Add leading zeros
        hours = String(hours).padStart(2, "0");
        minutes = String(minutes).padStart(2, "0");
        seconds = String(seconds).padStart(2, "0");

        // Display time
        document.getElementById("hour").textContent = hours;
        document.getElementById("minute").textContent = minutes;
        document.getElementById("second").textContent = seconds;
        document.getElementById("ampm").textContent = ampm;
    }

    // Display immediately
    displayTime();

    // Update every second
    setInterval(displayTime, 1000);

});
```
