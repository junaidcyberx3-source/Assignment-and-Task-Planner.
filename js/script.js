const studentForm = document.getElementById("studentForm");

if (studentForm) {
    studentForm.addEventListener("submit", function(e) {
        e.preventDefault();

        alert("Student information submitted successfully!");
        studentForm.reset();
    });
}

const taskForm = document.getElementById("taskForm");

if (taskForm) {
    taskForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let date = document.getElementById("taskDate").value;
        let task = document.getElementById("taskName").value;

        let table = document.getElementById("taskTable");
        let row = table.insertRow();

        row.insertCell(0).textContent = date;
        row.insertCell(1).textContent = task;

        let action = row.insertCell(2);
        let btn = document.createElement("button");

        btn.textContent = "Delete";
        btn.onclick = function() {
            row.remove();
        };

        action.appendChild(btn);
        taskForm.reset();
    });
}

const progress = document.querySelectorAll(".progress");

function updateProgress() {
    if (progress.length === 0) return;

    let completed = 0;

    progress.forEach(function(item) {
        if (item.value === "Completed") {
            completed++;
        }
    });

    let percent = Math.round(
        completed / progress.length * 100
    );

    document.getElementById("progressText").textContent =
        percent + "% Completed";

    document.getElementById("progressBar").style.width =
        percent + "%";
}

progress.forEach(function(item) {
    item.addEventListener("change", updateProgress);
});

updateProgress();
