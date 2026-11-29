// WEEK 4 QUALITY CONTROL REPORT
// Sample values for demonstration only.

// Quality improvement chart
const qualityChart = document.getElementById("qualityChart");

new Chart(qualityChart, {
    type: "bar",

    data: {
        labels: ["Before Improvement", "Target After Improvement"],

        datasets: [{
            label: "Quality Level (%)",
            data: [85, 98],

            backgroundColor: [
                "#ed75a8",
                "#45c99a"
            ],

            borderRadius: 10,
            barThickness: 55
        }]
    },

    options: {
        responsive: true,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {
            y: {
                beginAtZero: true,
                max: 100
            }
        }
    }
});


// Improvement Activity Chart
const actionChart = document.getElementById("actionChart");

new Chart(actionChart, {
    type: "doughnut",

    data: {
        labels: [
            "Equipment Calibration",
            "Operator Training",
            "Temperature Monitoring",
            "Quality Inspection"
        ],

        datasets: [{
            data: [25, 25, 25, 25],

            backgroundColor: [
                "#8957e5",
                "#ed75a8",
                "#4d9bea",
                "#43c99b"
            ],

            borderWidth: 3,
            borderColor: "#ffffff"
        }]
    },

    options: {
        responsive: true,

        plugins: {
            legend: {
                position: "bottom"
            }
        }
    }
});


// Console Message
console.log("Week 4 Quality Control Website Loaded Successfully!");
console.log("Root Cause Analysis and Improvement Plan Ready.");
