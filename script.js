let textArea = document.querySelector("#textArea");
let addbtn = document.querySelector("#addButton");
let taskList = document.querySelector("#taskList");
let reloadbtn = document.querySelector("#reload")
let pendingTasks = [];
let doneTasks = [];
let motivationalMsg = document.querySelector(".motivationalMsg");
let completedTasksstats = document.querySelector("#completedStats");
let allTasksStats = document.querySelector("#allTasksStats");
let pendingStats = document.querySelector("#pendingStats");
let ProgressBar = document.querySelector(".ProgressBar");
let progressPercentage = document.querySelector(".progressPercentage");
let notice = document.querySelector(".notice");
let notice2 = document.querySelector(".notice2");

if(localStorage.getItem("pendingTasks")!==null){
   pendingTasks = JSON.parse(localStorage.getItem("pendingTasks"))
}else{
    pendingTasks = [];
}

if(localStorage.getItem("doneTasks")!==null){
   doneTasks = JSON.parse(localStorage.getItem("doneTasks"))
}else{
    doneTasks = [];
}


addbtn.setAttribute("disabled","");
textArea.addEventListener("input",disableAddbtn);
addbtn.addEventListener("click",function(){
    pendingTasks.push({
        text: textArea.value,
        isPinned: false,
    });
    
    
    textArea.value = "";
    saveTolocalStorage();
    noticed();
    renderTasks();
    disableAddbtn();
    updateAndShowStats();
    completeRate();
});

function renderTasks(){
        taskList.innerHTML = "";
        pendingTasks.forEach(function(task, index){
        let taskDiv = document.createElement("div");
        taskDiv.classList.add("taskDiv");
        let taskText = document.createElement("p");
        let donebtn = document.createElement("div");
        donebtn.classList.add("donebtn");
        donebtn.textContent = "✅";
        
        let pinButton = document.createElement("div");
        if(task.isPinned){
            pinButton.textContent = "📌❌";
            taskDiv.style.backgroundColor="#24404B";
            setTimeout(function(){
            taskDiv.style.backgroundColor="#39A381";
            },10)
            pinButton.addEventListener("click",function(){
                task.isPinned = false;
                pendingTasks.splice(index,1);
                pendingTasks.push(task);
                saveTolocalStorage();
                renderTasks();
            });
        }else{
            pinButton.textContent = "📌";
            taskDiv.style.backgroundColor="#24404B";
            pinButton.addEventListener("click",function(){
                task.isPinned = true;
                pendingTasks.splice(index,1);
                pendingTasks.unshift(task);
                saveTolocalStorage();
                renderTasks();
            });
        }
        pinButton.classList.add("pinButton");
        donebtn.addEventListener("click",function(){
          pendingTasks.splice(index, 1);
           doneTasks.push(task);
           saveTolocalStorage();
           noticed();
            renderTasks();
            disableAddbtn();
            updateAndShowStats();
            completeRate();
        });
        taskText.textContent = `📝 ${task.text}`;
        taskText.style.userSelect ="none";
        taskDiv.append(taskText);
        taskDiv.append(pinButton);
        taskDiv.append(donebtn);
        taskList.append(taskDiv);
    });
}
function updateAndShowStats(){
completedTasksstats.textContent = doneTasks.length;
pendingStats.textContent = pendingTasks.length;
allTasksStats.textContent = doneTasks.length + pendingTasks.length;
}
function disableAddbtn(){
    if(textArea.value.trim() ===""){
        addbtn.setAttribute("disabled","");
    }else{
        addbtn.removeAttribute("disabled");
    }

    if(pendingTasks.length===12){
        addbtn.setAttribute("disabled","");
    }

    
}

function completeRate(){

let percent = 0;
let total = pendingTasks.length + doneTasks.length;
if(total>0){
percent = Math.round((doneTasks.length/total)*100);
}

ProgressBar.style.width = `${percent}%`;
progressPercentage.textContent = `${percent}%`;

 if(percent===0){
    motivationalMsg.textContent = "🚀 Let's get started.";
 }else if(percent>0 && percent<=10){
    motivationalMsg.textContent = "🌱 Every big achievement starts with a small step.";
 }else if(percent>10 && percent<=20){
    motivationalMsg.textContent = "👍 Nice start. Keep the momentum going.";
 }else if(percent>20 && percent<=30){
    motivationalMsg.textContent = "⚡ You're warming up now.";
 }else if(percent>30 && percent<=40){
    motivationalMsg.textContent = "📈 Progress is showing. Stay consistent.";
 }else if(percent>40 && percent<=50){
    motivationalMsg.textContent = "🎯 Halfway there. Don't slow down.";
 }else if(percent>50 && percent<=60){
    motivationalMsg.textContent = "💪 You're doing better than most people who never start.";
 }else if(percent>60 && percent<=70){
    motivationalMsg.textContent = "🔥 Great pace. Keep pushing forward.";
 }else if(percent>70 && percent<=80){
    motivationalMsg.textContent = "🚄 You're getting close to the finish line.";
 }else if(percent>80 && percent<=90){
    motivationalMsg.textContent = "⭐ Outstanding work. Almost done.";
 }else if(percent>90 && percent<100){
    motivationalMsg.textContent = "🏁 One final push. Finish what you started.";
 }else{
    motivationalMsg.textContent = "💯 Perfect. Nothing left unfinished.";
 }
 
    
}

reloadbtn.addEventListener("click",function(){
    
    if (!confirm("Delete all tasks?")) {
        return;
    }
    
    taskList.innerHTML="";
    pendingTasks = [];
    doneTasks = [];
    noticed();
    saveTolocalStorage();
    renderTasks();
    updateAndShowStats();
    completeRate();
    
});



function saveTolocalStorage(){
    localStorage.setItem("pendingTasks",JSON.stringify(pendingTasks));
    localStorage.setItem("doneTasks", JSON.stringify(doneTasks));
}

function noticed(){
    if(pendingTasks.length>0){
        notice.style.display = "none";
    }else{
        notice.style.display = "initial";
    }

    if(pendingTasks.length===12){
        notice2.style.display="initial";
    }else{
        notice2.style.display="none";
    }
}




noticed();
renderTasks();
updateAndShowStats();
completeRate();


 
