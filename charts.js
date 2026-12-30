
Chart.defaults.color = "#cbd5e1";
Chart.defaults.font.family = "Arial";
Chart.defaults.font.size = window.innerWidth <= 650 ? 10 : 12;

const mobile = window.innerWidth <= 650;

const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: "#cbd5e1",
        boxWidth: mobile ? 10 : 14,
        font: { size: mobile ? 10 : 12 }
      }
    }
  }
};

// CUSTOMER CHURN
const churnCanvas = document.getElementById("churnChart");

if (churnCanvas) {
  new Chart(churnCanvas, {
    type: "bar",
    data: {
      labels: ["Month-to-Month", "One Year", "Two Year"],
      datasets: [{
        label: "Churn Rate (%)",
        data: [26.51, 10.51, 7.14],
        backgroundColor: ["#38bdf8", "#818cf8", "#34d399"],
        borderRadius: 6
      }]
    },
    options: {
      ...commonOptions,
      scales: {
        x: {
          ticks: {
            color: "#cbd5e1",
            maxRotation: mobile ? 25 : 0,
            minRotation: mobile ? 25 : 0
          },
          grid: { display: false }
        },
        y: {
          beginAtZero: true,
          ticks: { color: "#cbd5e1" },
          grid: { color: "rgba(148,163,184,.15)" }
        }
      }
    }
  });
}

// FRAUD HOURLY TREND
const fraudCanvas = document.getElementById("fraudChart");

if (fraudCanvas) {
  const hours = [
    "00:00","01:00","02:00","03:00","04:00","05:00",
    "06:00","07:00","08:00","09:00","10:00","11:00",
    "12:00","13:00","14:00","15:00","16:00","17:00",
    "18:00","19:00","20:00","21:00","22:00","23:00"
  ];

  const fraudRates = [
    1.36,1.35,1.30,1.32,0.10,0.13,
    0.09,0.12,0.10,0.10,0.09,0.10,
    0.09,0.10,0.11,0.11,0.10,0.10,
    0.12,0.11,0.11,0.11,2.60,2.55
  ];

  new Chart(fraudCanvas, {
    type: "line",
    data: {
      labels: hours,
      datasets: [{
        label: "Fraud Rate (%)",
        data: fraudRates,
        borderColor: "#38bdf8",
        backgroundColor: "rgba(56,189,248,.15)",
        pointBackgroundColor: "#38bdf8",
        pointRadius: mobile ? 2 : 3,
        borderWidth: 2,
        tension: 0.3,
        fill: true
      }]
    },
    options: {
      ...commonOptions,
      scales: {
        x: {
          ticks: {
            color: "#cbd5e1",
            autoSkip: true,
            maxTicksLimit: mobile ? 6 : 12,
            maxRotation: 0
          },
          grid: { display: false }
        },
        y: {
          beginAtZero: true,
          ticks: { color: "#cbd5e1" },
          grid: { color: "rgba(148,163,184,.15)" }
        }
      }
    }
  });
}

// NGO DONATION CATEGORY
const donationCanvas = document.getElementById("ngoDonationChart");

if (donationCanvas) {
  new Chart(donationCanvas, {
    type: "bar",
    data: {
      labels: ["Corporate", "Foundation", "Government Grant", "Individual"],
      datasets: [{
        label: "Donation Amount (₹)",
        data: [81434700, 21387200, 21011000, 7453840],
        backgroundColor: ["#38bdf8", "#818cf8", "#34d399", "#fbbf24"],
        borderRadius: 5
      }]
    },
    options: {
      ...commonOptions,
      indexAxis: "y",
      scales: {
        x: {
          ticks: {
            color: "#cbd5e1",
            callback: value => "₹" + (value / 1000000).toFixed(0) + "M"
          },
          grid: { color: "rgba(148,163,184,.15)" }
        },
        y: {
          ticks: { color: "#cbd5e1" },
          grid: { display: false }
        }
      }
    }
  });
}

// NGO PAYMENT METHOD
const paymentCanvas = document.getElementById("ngoPaymentChart");

if (paymentCanvas) {
  new Chart(paymentCanvas, {
    type: "bar",
    data: {
      labels: ["Credit Card", "UPI", "NEFT/RTGS", "Cheque", "Net Banking"],
      datasets: [{
        label: "Payment Amount (₹)",
        data: [28906510, 27597630, 25409890, 25008150, 24364560],
        backgroundColor: ["#38bdf8", "#818cf8", "#34d399", "#fbbf24", "#f472b6"],
        borderRadius: 5
      }]
    },
    options: {
      ...commonOptions,
      indexAxis: "y",
      scales: {
        x: {
          ticks: {
            color: "#cbd5e1",
            callback: value => "₹" + (value / 1000000).toFixed(0) + "M"
          },
          grid: { color: "rgba(148,163,184,.15)" }
        },
        y: {
          ticks: { color: "#cbd5e1" },
          grid: { display: false }
        }
      }
    }
  });
}
