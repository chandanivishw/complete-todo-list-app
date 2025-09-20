let input = document.querySelector(".input");
let submitBtn = document.querySelector(".submit-btn");
let allTask = document.querySelector(".all-tasks");

let isEditing = false;            // Kya hum edit mode mein hain?
let currentEditSpan = null;       // Kaunsa task edit ho raha hai?

function addTask() {
    if (input.value.trim() !== "") {
        let li = document.createElement("li");

        let taskSpan = document.createElement("span");
        taskSpan.textContent = input.value;
        li.appendChild(taskSpan);

        input.value = "";

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        let completeBtn = document.createElement("button");
        completeBtn.textContent = "Complete";

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        deleteBtn.addEventListener("click", () => {
            li.remove();
        });

        completeBtn.addEventListener("click", () => {
            taskSpan.classList.toggle("extra");
        });

        editBtn.addEventListener("click", () => {
            // Edit pe click => input field mein task text laana
            input.value = taskSpan.textContent;
            isEditing = true;           // Editing mode on karo
            currentEditSpan = taskSpan; // Kaunse task ko edit kar rahe hain wo store karo
            input.focus();              // Input pe focus set karo taaki turant type kar saken
        });

        li.appendChild(deleteBtn);
        li.appendChild(completeBtn);
        li.appendChild(editBtn);

        allTask.appendChild(li);
    }
}

function handleSubmit() {
    if (input.value.trim() === "") return;

    if (isEditing && currentEditSpan) {
        // Edit mode mein, task update karo
        currentEditSpan.textContent = input.value;
        isEditing = false;
        currentEditSpan = null;
    } else {
        // Naya task add karo
        addTask();
    }

    input.value = "";
    input.focus(); // Input pe wapas focus karo
}

submitBtn.onclick = handleSubmit;

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        handleSubmit();
    }
});




// let input = document.querySelector(".input"); 
// let submitBtn = document.querySelector(".submit-btn"); 

// let allTask = document.querySelector(".all-tasks"); 
// function addTask() { 
//     if (input.value !== "") {
     // console.log(input.value);
//  let li = document.createElement("li"); 
//  li.textContent = input.value; 
//  input.value = "";
  //add delete button 
//   let deleteBtn = document.createElement("button"); 
//   deleteBtn.textContent = "Delete"; 
  // add complete button
//    let completeBtn = document.createElement("button");
//     completeBtn.textContent = "Complete"; 
    // add edit button 
    // let editBtn = document.createElement("button"); 
    // editBtn.textContent = "Edit" 
    // add event on dalete button
    //  deleteBtn.addEventListener("click", () => { li.remove(); }) 
     // add event on complete button 
    //  completeBtn.addEventListener("click", () => { li.classList.toggle("extra");
//       }) ;
//      allTask.appendChild(li); 
//      li.appendChild(deleteBtn); 
//      li.appendChild(completeBtn); 
//      li.appendChild(editBtn); 
//     }
//  } 
//     submitBtn.addEventListener("click", addTask); 
//     input.addEventListener("keydown", (e) => { 
//         if (e.key === "Enter")
//              { 
//                 addTask();
//              }
//              });

