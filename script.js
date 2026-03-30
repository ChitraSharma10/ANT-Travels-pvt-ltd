// ADD STOP FUNCTION
function addStop() {
  const container = document.getElementById("stops");

  const div = document.createElement("div");
  div.classList.add("d-flex", "gap-2", "mt-2");

  div.innerHTML = `
    <input type="text" class="form-control" placeholder="Add Stop">
    <button class="btn btn-danger btn-sm" onclick="removeStop(this)">X</button>
  `;

  container.appendChild(div);
}


// REMOVE STOP FUNCTION
function removeStop(btn) {
  btn.parentElement.remove();
}


// AUTO UPDATE STOPS COUNT (RIGHT SIDE)
function updateStopsCount() {
  const stops = document.querySelectorAll("#stops input").length;
  const stopText = document.querySelector(".stats-overlay h6:last-child");

  if (stopText) {
    stopText.innerText = stops + " Stops";
  }
}


// OBSERVER (auto update when stops change)
const observer = new MutationObserver(updateStopsCount);

window.onload = () => {
  const stopsDiv = document.getElementById("stops");

  if (stopsDiv) {
    observer.observe(stopsDiv, { childList: true });
  }
};


const items = document.querySelectorAll(".service-item");

window.addEventListener("scroll", () => {
  items.forEach((item) => {
    const position = item.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (position < screenHeight - 50) {
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    }
  });
});

lucide.createIcons();

function viewBus() {
  alert("Viewing Bus Details");
}

function bookNow() {
  alert("Redirecting to Booking Page");
}

