const seats = document.querySelector("#seats");
const removeSeat = document.querySelector("#remove-seat");
const addSeat = document.querySelector("#add-seat");
const rate = 590;
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function changeSeats(delta) {
  const count = Number(seats.value) + delta;
  seats.value = String(count);
  removeSeat.disabled = count === 1;
  addSeat.disabled = count === 10;
  document.querySelector("#today").textContent = currency.format(count * rate / 2);
  document.querySelector("#renewal").textContent = currency.format(count * rate);
}

removeSeat.addEventListener("click", () => changeSeats(-1));
addSeat.addEventListener("click", () => changeSeats(1));
