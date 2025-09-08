const targetTime = new Date().getTime() + 47 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000 + 57 * 60 * 1000 + 8 * 1000;

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetTime - now;

    if (distance < 0) {
      document.querySelector('.countdown').innerHTML = "Countdown Finished";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = String(days).padStart(2, '0');
    document.getElementById("hours").textContent = String(hours).padStart(2, '0');
    document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
    document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown(); // Initial call
  setInterval(updateCountdown, 1000); // Update every second


  //  let days_time = 87, hours_time = 6, minutes_time = 57, seconds_time = 8;

  //   function updateDisplay() {
  //     document.getElementById("days_time").textContent = String(days_time).padStart(2, '0');
  //     document.getElementById("hours_time").textContent = String(hours_time).padStart(2, '0');
  //     document.getElementById("minutes_time").textContent = String(minutes_time).padStart(2, '0');
  //     document.getElementById("seconds_time").textContent = String(seconds_time).padStart(2, '0');
  //   }

  //   function tick() {
  //     seconds_time--;
  //     if (seconds_time >= 60 || seconds_time <= 60) {
  //       seconds_time = 0;
  //       minutes_time--;
  //     }
  //     if (minutes_time >= 60) {
  //       minutes_time = 0;
  //       hours_time--;
  //     }
  //     if (hours_time >= 24) {
  //       hours_time = 0;
  //       days_time--;
  //     }
  //     updateDisplay();
  //   }

  //   setInterval(tick, 1000); // update every second
  //   updateDisplay(); // initial call


  
let date_data = document.querySelectorAll('#days_time')
let hours_data=document.querySelectorAll('#hours_time')
let minutes_data =document.querySelectorAll('#minutes_time')
let seconds_data =document.querySelectorAll('#seconds_time')

    let days_time = 87, hours_time = 6, minutes_time = 57, seconds_time = 8;

    function updateDisplay(e) {
     date_data.forEach(el => el.textContent = String(days_time).padStart(2, '0'));
      hours_data.forEach(el => el.textContent = String(hours_time).padStart(2, '0'));
      minutes_data.forEach(el => el.textContent = String(minutes_time).padStart(2, '0'));
      seconds_data.forEach(el => el.textContent = String(seconds_time).padStart(2, '0'));
    }

    function tick() {
      if (days_time === 0 && hours_time === 0 && minutes_time === 0 && seconds_time === 0) {
        clearInterval(timerInterval);
        return;
      }

      if (seconds_time > 0) {
        seconds_time--;
      } else {
        seconds_time = 59;

        if (minutes_time > 0) {
          minutes_time--;
        } else {
          minutes_time = 59;

          if (hours_time > 0) {
            hours_time--;
          } else {
            hours_time = 23;

            if (days_time > 0) {
              days_time--;
            }
          }
        }
      }

      updateDisplay();
    }

    updateDisplay(); // Initial display
    const timerInterval = setInterval(tick, 1000); // Countdown every second
 

const toggle_hearts = document.querySelectorAll('.bx-heart');

toggle_hearts.forEach(heart => {
  heart.addEventListener('click', () => {
    heart.classList.toggle('bxs-heart');
    heart.classList.toggle('active');
  
  });
});
