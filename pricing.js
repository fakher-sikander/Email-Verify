 const allData={
  "data": {
    "monthly": [
      {
        "id": 50,
        "title": "30k Monthly updated",
        "price": 15.0,
        "credits": 30000,
        "cost_per_credit": 0.000567,
        "plan_type": "monthly",
        "daily_credit_limit": 1000
      },
      {
        "id": 51,
        "title": "60k monthly updated",
        "price": 35.0,
        "credits": 60000,
        "cost_per_credit": 0.00055,
        "plan_type": "monthly",
        "daily_credit_limit": 2000
      },
      {
        "id": 52,
        "title": "120k monthly updated",
        "price": 65.0,
        "credits": 120000,
        "cost_per_credit": 0.000542,
        "plan_type": "monthly",
        "daily_credit_limit": 4000
      },
      {
        "id": 53,
        "title": "180k Monthly updated",
        "price": 95.0,
        "credits": 180000,
        "cost_per_credit": 0.000528,
        "plan_type": "monthly",
        "daily_credit_limit": 6000
      },
      {
        "id": 54,
        "title": "240k monthly updated",
        "price": 125.0,
        "credits": 240000,
        "cost_per_credit": 0.000517,
        "plan_type": "monthly",
        "daily_credit_limit": 8000
      },
      {
        "id": 55,
        "title": "300k monthly updated",
        "price": 150.0,
        "credits": 300000,
        "cost_per_credit": 0.000497,
        "plan_type": "monthly",
        "daily_credit_limit": 10000
      },
      {
        "id": 56,
        "title": "350k monthly updated",
        "price": 170.0,
        "credits": 350000,
        "cost_per_credit": 0.000486,
        "plan_type": "monthly",
        "daily_credit_limit": 11667
      },
      {
        "id": 73,
        "title": "450k monthly plan ",
        "price": 210.0,
        "credits": 450000,
        "cost_per_credit": 0.000467,
        "plan_type": "monthly",
        "daily_credit_limit": 15000
      }
    ],
    "pay_as_you_go": [
      {
        "id": 72,
        "title": "15k pay as you go updated",
        "price": 15.0,
        "credits": 15000,
        "cost_per_credit": 0.001133,
        "plan_type": "pay_as_you_go",
        "daily_credit_limit": null
      },
      {
        "id": 58,
        "title": "30k pay as you go updated",
        "price": 35.0,
        "credits": 30000,
        "cost_per_credit": 0.0011,
        "plan_type": "pay_as_you_go",
        "daily_credit_limit": null
      },
      {
        "id": 59,
        "title": "50k pay as you go updated",
        "price": 55.0,
        "credits": 50000,
        "cost_per_credit": 0.0011,
        "plan_type": "pay_as_you_go",
        "daily_credit_limit": null
      },
      {
        "id": 60,
        "title": "100k pay as you go updated",
        "price": 105.0,
        "credits": 100000,
        "cost_per_credit": 0.00107,
        "plan_type": "pay_as_you_go",
        "daily_credit_limit": null
      },
      {
        "id": 61,
        "title": "150k pay as you go updated",
        "price": 160.0,
        "credits": 150000,
        "cost_per_credit": 0.001053,
        "plan_type": "pay_as_you_go",
        "daily_credit_limit": null
      },
      {
        "id": 62,
        "title": "250k pay as you go updated",
        "price": 255.0,
        "credits": 250000,
        "cost_per_credit": 0.001024,
        "plan_type": "pay_as_you_go",
        "daily_credit_limit": null
      },
      {
        "id": 63,
        "title": "350k pay as you go updated",
        "price": 345.0,
        "credits": 350000,
        "cost_per_credit": 0.000989,
        "plan_type": "pay_as_you_go",
        "daily_credit_limit": null
      },
      {
        "id": 64,
        "title": "500k pay as you go updated",
        "price": 470.0,
        "credits": 500000,
        "cost_per_credit": 0.000942,
        "plan_type": "pay_as_you_go",
        "daily_credit_limit": null
      }
    ]
  }
}

const monthlyConatainers= document.getElementById("Monthly-sub");
  const payContainer = document.getElementById("Pay-sub");

 function renderPans(){
  allData.data.monthly.slice(0, 6).forEach(plan=>{
    const card = createMonthlyplan(plan);
    monthlyConatainers.appendChild(card);
  })

  allData.data.pay_as_you_go.slice(0,6).forEach(plan=>{
    const card = createPayPlan(plan);
    payContainer.appendChild(card);
  });
}

function createMonthlyplan(plan) {
  const card = document.createElement("div");
  card.className =
    "bg-white px-6 py-4 rounded-xl shadow-md w-full hover:bg-blue-100 transition cursor-pointer text-basic-placeholder";

  card.innerHTML = `
    <div class="flex items-center justify-between">
      <h3 class="font-semibold text-lg">${plan.daily_credit_limit} Credits / day</h3>
      <p class="font-medium">$${plan.price}</p>
    </div>
    <p class="text-sm text-gray-700 mt-2">You can use up to ${plan.credits.toLocaleString()} credits per month</p>
  `;

  return card;
}



function createPayPlan(plan){
    const card = document.createElement("div");
    card.className = "bg-white px-6 py-4 rounded-xl shadow-md w-full hover:bg-blue-100 transition cursor-pointer h-16";
    card.innerHTML= `
    <div class="flex items-center justify-between text-basic-placeholder">
    <h3 class = "font-semibold text-lg"> ${plan.credits.toLocaleString()} credits </h3>
    <p1> $${plan.price}</p>
    </div>
    `;
    return card;
}

const monthlyBtn = document.getElementById("monthlyBtn");
const payBtn = document.getElementById("payBtn");

monthlyBtn.addEventListener("click", () => {
  document.getElementById("Monthly-sub-wrapper").classList.remove("hidden");
  document.getElementById("Pay-sub-wrapper").classList.add("hidden");

  monthlyBtn.classList.add("bg-blue-600", "text-white");
  monthlyBtn.classList.remove("bg-gray-300", "text-black");
  payBtn.classList.remove("bg-blue-600", "text-white");
  payBtn.classList.add("bg-gray-300", "text-black");
});

payBtn.addEventListener("click", () => {
  document.getElementById("Monthly-sub-wrapper").classList.add("hidden");
  document.getElementById("Pay-sub-wrapper").classList.remove("hidden");

  payBtn.classList.add("bg-blue-600", "text-white");
  payBtn.classList.remove("bg-gray-300", "text-black");
  monthlyBtn.classList.remove("bg-blue-600", "text-white");
  monthlyBtn.classList.add("bg-gray-300", "text-black");
});
renderPans();