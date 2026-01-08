let menuBtn = document.getElementById("menuBtn"); 
let sidebar = document.getElementById("sidebar"); 

menuBtn.onclick = function() {
    sidebar.classList.toggle("active"); 
}; 


// Chart
const earningCtx = document.getElementById("earningChart"); 

new Chart(earningCtx, {
    type: 'line', 
    data: {
        labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'], 
        datasets : [{
            label:'2025 Earnings', 
            data:[10000, 20000, 15000, 35000, 35000, 40000], 
            backgroundColor: '#7c95de', 
            borderColor: '#4f73e0', 
            borderWidth:2, 
            fill: true, 
        }]
    }
})

const pieCtx = document.getElementById("pieChart"); 

new Chart(pieCtx, {
    type: 'doughnut', 
    data: {
        labels: [
            'Direct',
            'Social',
            'Referral', 

        ],
        datasets: [{
            label: '', 
            data: [55, 30, 15],
            backgroundColor: [
                '#4e73df',
                '#1cc88a', 
                '#36b9cc',
            ],
            hoverOffset: 4  
        }]
    }
})
// const pie() {
//   labels: [
//     'Red',
//     'Blue',
//     'Yellow'
//   ],
//   datasets: [{
//     label: 'My First Dataset',
//     data: [300, 50, 100],
//     backgroundColor: [
//       'rgb(255, 99, 132)',
//       'rgb(54, 162, 235)',
//       'rgb(255, 205, 86)'
//     ],
//     hoverOffset: 4
//   }]
// };