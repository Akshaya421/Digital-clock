```javascript
function displayTime() {

    let today = new Date();

    let h = today.getHours();
    let m = today.getMinutes();
    let s = today.getSeconds();

    let ampm = h >= 12 ? "PM" : "AM";

    // Convert to 12-hour format
    h = h % 12;
    h = h === 0 ? 12 : h;

    // Add leading zeros
    h = String(h).padStart(2, '0');
    m = String(m).padStart(2, '0');
    s = String(s).padStart(2, '0');

    // Display current time
    document.getElementById("hour").textContent = h;
    document.getElementById("minute").textContent = m;
    document.getElementById("second").textContent = s;
    document.getElementById("ampm").textContent = ampm;
}

// Start the clock
displayTime();

// Update every second
setInterval(displayTime, 1000);
```
