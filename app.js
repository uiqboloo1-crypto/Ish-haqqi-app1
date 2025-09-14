let startDate = new Date("2025-09-09"); 
let dailySalary = 60000; 
let currentDate = new Date(startDate);
let totalDays = 0;
let totalSalary = 0;

const workBtn = document.getElementById("workBtn");
const currentDateEl = document.getElementById("currentDate");
const totalDaysEl = document.getElementById("totalDays");
const totalSalaryEl = document.getElementById("totalSalary");
const workList = document.getElementById("workList");

function updateUI() {
  currentDateEl.textContent = currentDate.toLocaleDateString("uz-UZ");
  totalDaysEl.textContent = totalDays;
  totalSalaryEl.textContent = totalSalary.toLocaleString();
}

function addWorkDay() {
  totalDays++;
  totalSalary += dailySalary;

  let li = document.createElement("li");
  li.textContent = `${currentDate.toLocaleDateString("uz-UZ")} - ${dailySalary.toLocaleString()} so‘m`;
  workList.appendChild(li);

  currentDate.setDate(currentDate.getDate() + 1);
  updateUI();
}

workBtn.addEventListener("click", addWorkDay);

updateUI();