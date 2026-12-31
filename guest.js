const formbutton = document.getElementById("form")
const section = document.getElementById("section2")

formbutton.addEventListener("submit",function(e){
    e.preventDefault()
    section.style.display="block"
})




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