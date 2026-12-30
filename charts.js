// ==========================================
// PROJECT 1: CUSTOMER CHURN ANALYSIS
// Chart: Contract-wise Customer Churn Rate
// ==========================================
const churnCanvas = document.getElementById("churnChart");

if (churnCanvas) {
    new Chart(churnCanvas, {
        type: "bar",
        data: {
            labels: ["Month-to-Month", "One Year", "Two Year"],
            datasets: [{
                label: "Churn Rate",
                data: [26.51, 10.51, 7.14],
                backgroundColor: ["#38bdf8", "#818cf8", "#34d399"],
                borderRadius: 6,
                barThickness: 55
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            layout: {
                padding: { top: 25 }
            },
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: "Customer Churn by Contract Type",
                    color: "#ffffff",
                    font: { size: 16 }
                },
                tooltip: {
                    callbacks: {
                        label: (context) => `Churn Rate: ${context.raw}%`
                    }
                }
            },
            scales: {
                x: {
                    ticks: { color: "#ffffff" },
                    grid: { display: false }
                },
                y: {
                    beginAtZero: true,
                    max: 35,
                    ticks: {
                        color: "#ffffff",
                        callback: value => value + "%"
                    },
                    title: {
                        display: true,
                        text: "Churn Rate (%)",
                        color: "#ffffff"
                    }
                }
            }
        },
        plugins: [{
            id: "valueLabels",
            afterDatasetsDraw(chart) {
                const { ctx } = chart;
                chart.data.datasets.forEach((dataset, i) => {
                    const meta = chart.getDatasetMeta(i);
                    meta.data.forEach((bar, index) => {
                        ctx.save();
                        ctx.fillStyle = "#ffffff";
                        ctx.font = "bold 13px Arial";
                        ctx.textAlign = "center";
                        ctx.fillText(dataset.data[index] + "%", bar.x, bar.y - 8);
                        ctx.restore();
                    });
                });
            }
        }]
    });
}

// CHART 2: FRAUD ANALYTICS - HOURLY FRAUD RATE

const fraudCanvas = document.getElementById("fraudChart");

if (fraudCanvas) {
    new Chart(fraudCanvas, {
        type: "line",
        data: {
            labels: [
                "00:00", "01:00", "02:00", "03:00",
                "04:00", "05:00", "06:00", "07:00",
                "08:00", "09:00", "10:00", "11:00",
                "12:00", "13:00", "14:00", "15:00",
                "16:00", "17:00", "18:00", "19:00",
                "20:00", "21:00", "22:00", "23:00"
            ],
            datasets: [{
                label: "Fraud Rate (%)",
                data: [
                    1.36, 1.35, 1.30, 1.32,
                    0.10, 0.13, 0.09, 0.12,
                    0.10, 0.10, 0.09, 0.10,
                    0.09, 0.10, 0.11, 0.11,
                    0.10, 0.10, 0.12, 0.11,
                    0.11, 0.11, 2.60, 2.55
                ],
                borderColor: "#f87171",
                backgroundColor: "rgba(248,113,113,0.15)",
                pointBackgroundColor: "#f87171",
                pointRadius: 4,
                borderWidth: 2,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: "#ffffff" }
                },
                title: {
                    display: true,
                    text: "Hourly Fraud Rate - Credit Card Fraud Analytics",
                    color: "#ffffff"
                },
                tooltip: {
                    callbacks: {
                        label: context => `Fraud Rate: ${context.raw}%`
                    }
                }
            },
            scales: {
               x: {
    ticks: {
        color: "#ffffff",
        font: { size: 12 },
        autoSkip: false,
        maxRotation: 45,
        minRotation: 45
    },
    title: {
        display: true,
        text: "Transaction Hour",
        color: "#ffffff",
        font: { size: 14 }
    }
},
                y: {
                    beginAtZero: true,
                    max: 3,
                    ticks: {
                        color: "#ffffff",
                        callback: value => value + "%"
                    },
                    title: {
                        display: true,
                        text: "Fraud Rate (%)",
                        color: "#ffffff"
                    }
                }
            }
        },
        plugins: [{
            id: "fraudValueLabels",
            afterDatasetsDraw(chart) {
                const { ctx } = chart;
                const meta = chart.getDatasetMeta(0);

                meta.data.forEach((point, index) => {
                    ctx.save();
                    ctx.fillStyle = "#ffffff";
                    ctx.font = "10px Arial";
                    ctx.textAlign = "center";
                    ctx.fillText(
                        chart.data.datasets[0].data[index] + "%",
                        point.x,
                        point.y - 10
                    );
                    ctx.restore();
                });
            }
        }]
    });
}
// NGO Donation by Donor Category

const ngoDonationCanvas = document.getElementById("ngoDonationChart");

if (ngoDonationCanvas) {
    new Chart(ngoDonationCanvas, {
        type: "bar",
        data: {
            labels: [
                "Corporate",
                "Foundation",
                "Government Grant",
                "Individual"
            ],
            datasets: [{
                label: "Donation Amount (₹)",
                data: [
                    81434700,
                    21387200,
                    21011000,
                    7453840
                ],
                backgroundColor: [
                    "#38bdf8",
                    "#818cf8",
                    "#34d399",
                    "#fbbf24"
                ],
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: "NGO Donations by Donor Category",
                    color: "#ffffff",
                    font: { size: 16 }
                },
                tooltip: {
                    callbacks: {
                        label: context =>
                            "Donation: ₹" + context.raw.toLocaleString("en-IN")
                    }
                }
            },
            scales: {
                x: {
                    ticks: { color: "#ffffff" },
                    grid: { display: false }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#ffffff",
                        callback: value =>
                            "₹" + (value / 100000).toFixed(0) + "L"
                    },
                    title: {
                        display: true,
                        text: "Donation Amount (₹)",
                        color: "#ffffff"
                    }
                }
            }
        }
    });

}

// NGO Donations by Payment Method

const ngoPaymentCanvas = document.getElementById("ngoPaymentChart");

if (ngoPaymentCanvas) {
    new Chart(ngoPaymentCanvas, {
        type: "bar",
        data: {
            labels: [
                "Credit Card",
                "UPI",
                "NEFT/RTGS",
                "Cheque",
                "Net Banking"
            ],
            datasets: [{
                label: "Donation Amount (₹)",
                data: [
                    28906510,
                    27597630,
                    25409890,
                    25008150,
                    24364560
                ],
                backgroundColor: [
                    "#38bdf8",
                    "#818cf8",
                    "#34d399",
                    "#fbbf24",
                    "#f472b6"
                ],
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: "NGO Donations by Payment Method",
                    color: "#ffffff",
                    font: { size: 16 }
                },
                tooltip: {
                    callbacks: {
                        label: context =>
                            "Donation: ₹" + context.raw.toLocaleString("en-IN")
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: "#ffffff",
                        font: { size: 11 }
                    },
                    grid: { display: false }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#ffffff",
                        callback: value =>
                            "₹" + (value / 100000).toFixed(0) + "L"
                    },
                    title: {
                        display: true,
                        text: "Donation Amount (₹)",
                        color: "#ffffff"
                    }
                }
            }
        }
    });
}