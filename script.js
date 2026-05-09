let count = 0;

function addGoal(){

    let input = document.getElementById("goalInput");

    let goalText = input.value;

    if(goalText === ""){
        alert("Please enter a goal");
        return;
    }

    let li = document.createElement("li");

    li.textContent = goalText;

    document.getElementById("goalList").appendChild(li);

    count++;

    document.getElementById("progressText").textContent =
    count + " Tasks Added";

    input.value = "";
}