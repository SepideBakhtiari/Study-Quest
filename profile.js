let hour = 0
let minute = 0
let second = 0

let timer = null

const timerText = document.getElementById("timer")                

document.getElementById("start").addEventListener("click", startTimer)
document.getElementById("stop").addEventListener("click", stopTimer)
document.getElementById("reset").addEventListener("click", resetTimer)

function startTimer(){
   
        if (timer != null)
          return
    
        timer = setInterval(function(){
         
               second++
   
             if(second == 60){
               second = 0 
               minute++
            }
         
             if(minute == 60 ){
               minute = 0
               hour++
            }

             timerText.innerHTML = 
                String(hour).padStart(2,"0") + ":"+
                String(minute).padStart(2,"0") + ":"+
                String(second).padStart(2,"0") 

    },1000)
}


function stopTimer(){

    clearInterval(timer)
    timer = null
}



function resetTimer(){

    stopTimer()

    hour = 0
    minute = 0
    second = 0

    timerText.innerHTML = "00:00:00"
}


const lessons = []

const addBtn = document.getElementById("addLesson")

addBtn.addEventListener("click", addLesson)

function addLesson(){

    const lessonName = document.getElementById("lessonInput").value

    if(lessonName == "")
        return
    
    lessons.push(lessonName)
    console.log(lessons)
    document.getElementById("lessonInput").value = ""

    showLesson()
}

function showLesson(){

    let list = ""

    for(let i =0 ; i<lessons.length ; i++){

        list += `<li>
       
        ${lessons[i]}
        
        </li>`
     
    }

    document.getElementById("lessonList").innerHTML = list
}

const tableBtn = document.getElementById("createTable")
tableBtn.addEventListener("click", createTable)

function createTable(){
    let table =`
    <table border="1">
    <tr>
    <th>نام درس</th>
    <th>ساعت مطالعه </th>
    </tr>
    `

    for(let i =0 ; i < lessons.length ; i++){
        table += `
        <tr>
        <td>${lessons[i]}</td>
        <td>

        <input type="number">

        </td>
        </tr>
        `
    }
    table += "</table>"
    document.getElementById("tableContainer").innerHTML = table
}


document.getElementById("resultBtn")
.addEventListener("click", calculateResult);

function calculateResult(){

    let totalHours = 0;

    const hours =
    document.querySelectorAll("#tableContainer input");

    for(let i = 0 ; i < hours.length ; i++){

        totalHours += Number(hours[i].value);

    }

    const score = totalHours * 10;

    let level = "";

    if(score < 20){

        level = "Level 0";

    }

    else if(score < 40){

        level = "Level 1";

    }

    else if(score < 60){

        level = "Level 2";

    }

    else if(score < 80){

        level = "Level 3";

    }

    else{

        level = "Level 4";

    }

    document.getElementById("resultBtn").innerHTML =

    `

    مجموع ساعت مطالعه : ${totalHours} <br>

    امتیاز : ${score} <br>

    ${level}

    `;

}


// Get the CSS variable --color-brand and convert it to hex for ApexCharts
const getBrandColor = () => {
  // Get the computed style of the document's root element
  const computedStyle = getComputedStyle(document.documentElement);
  
  // Get the value of the --color-brand CSS variable
  return computedStyle.getPropertyValue('--color-fg-brand').trim() || "#1447E6";
};

const brandColor = getBrandColor();

const options = {
  chart: {
    height: "100%",
    maxWidth: "100%",
    type: "area",
    fontFamily: "Inter, sans-serif",
    dropShadow: {
      enabled: false,
    },
    toolbar: {
      show: false,
    },
  },
  tooltip: {
    enabled: true,
    x: {
      show: false,
    },
  },
  fill: {
    type: "gradient",
    gradient: {
      opacityFrom: 0.55,
      opacityTo: 0,
      shade: brandColor,
      gradientToColors: [brandColor],
    },
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    width: 6,
  },
  grid: {
    show: false,
    strokeDashArray: 4,
    padding: {
      left: 2,
      right: 2,
      top: 0
    },
  },
  series: [
    {
      name: "New users",
      data: [6500, 6418, 6456, 6526, 6356, 6456],
      color: brandColor,
    },
  ],
  xaxis: {
    categories: ['01 February', '02 February', '03 February', '04 February', '05 February', '06 February', '07 February'],
    labels: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
  },
  yaxis: {
    show: false,
  },
}

if (document.getElementById("area-chart") && typeof ApexCharts !== 'undefined') {
  const chart = new ApexCharts(document.getElementById("area-chart"), options);
  chart.render();
}
