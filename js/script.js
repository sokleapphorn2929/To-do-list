const listContainer = document.getElementById("list-container");
const inputTask = document.getElementById("input-task");

function AddTask(event) {
  event.preventDefault();

  if (inputTask.value === "") {
    alert("Please Input Your Task!!");
  } else {
    let li = document.createElement("li");
    li.className = "h5 list-group-items text-dark uncheck";
    li.innerHTML = inputTask.value;
    listContainer.appendChild(li);

    let span = document.createElement("span");
    span.className = "text-danger remove";
    span.innerHTML = "X";
    li.appendChild(span);
  }
  inputTask.value = "";
  saveData();
}

listContainer.addEventListener(
  "click",
  function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("check");
      saveData();
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      saveData();
    }
  },
  false,
);

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

function showData(){
    listContainer.innerHTML = localStorage.getItem("data");
}

showData();