// Assignment form and storage
const assignmentForm = document.getElementById("assignmentForm");
const assignmentsContainer = document.getElementById("assignments");
const errorMessage = document.getElementById("errorMessage");

const assignmentStorage = new AssignmentStorage(localStorage);

let assignments = assignmentStorage.loadAssignments();


// Calendar elements
const calendarGrid = document.getElementById("calendarGrid");
const calendarMonth = document.getElementById("calendarMonth");
const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");


// Current calendar month and year
const today = new Date();

let currentMonth = today.getMonth();
let currentYear = today.getFullYear();


// Save assignments to local storage
function saveAssignments() {
    assignmentStorage.saveAssignments(assignments);
}


// Change assignment completion status
function toggleAssignmentCompletion(index) {

    assignments[index] = changeCompletionStatus(
        assignments[index]
    );

    saveAssignments();
    displayAssignments();
}


// Delete an assignment
function removeAssignment(index) {

    const confirmed = window.confirm(
        "Are you sure you want to delete this assignment?"
    );

    if (!confirmed) {
        return;
    }

    try {

        assignments = deleteAssignment(assignments, index);

        saveAssignments();
        displayAssignments();

    } catch (error) {

        errorMessage.textContent = error.message;
    }
}


// Display all saved assignments
function displayAssignments() {

    // Sort assignments by completion and due date
    assignments = sortAssignments(assignments);

    // Update the calendar
    displayCalendar();

    // Clear the current assignment list
    assignmentsContainer.innerHTML = "";

    // Display a message when no assignments exist
    if (assignments.length === 0) {

        const message = document.createElement("p");

        message.textContent = "No assignments added yet.";

        assignmentsContainer.appendChild(message);

        return;
    }

    assignments.forEach(function(assignment, index) {

        const assignmentItem = document.createElement("div");

        assignmentItem.classList.add("assignment-item");


        // Assignment title
        const title = document.createElement("h3");

        title.textContent = assignment.title;


        // Course name
        const course = document.createElement("p");

        course.textContent = "Course: " + assignment.course;


        // Due date
        const dueDate = document.createElement("p");

        dueDate.textContent = "Due Date: " + assignment.dueDate;


        // Description
        const description = document.createElement("p");

        description.textContent = "Description: " +
            (assignment.description || "No description provided.");


        // Completion status
        const status = document.createElement("p");

        status.textContent = assignment.completed
            ? "Status: Completed"
            : "Status: Incomplete";


        // Completion button
        const completeButton = document.createElement("button");

        completeButton.type = "button";

        completeButton.textContent = assignment.completed
            ? "Mark as Incomplete"
            : "Mark as Completed";

        completeButton.addEventListener("click", function() {

            toggleAssignmentCompletion(index);
        });


        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.textContent = "Delete";

        deleteButton.classList.add("delete-button");

        deleteButton.addEventListener("click", function() {

            removeAssignment(index);
        });


        // Apply completed assignment styling
        if (assignment.completed) {

            assignmentItem.classList.add("completed");
        }


        // Button container
        const buttonContainer = document.createElement("div");

        buttonContainer.classList.add("assignment-buttons");

        buttonContainer.appendChild(completeButton);
        buttonContainer.appendChild(deleteButton);


        // Add assignment information
        assignmentItem.appendChild(title);
        assignmentItem.appendChild(course);
        assignmentItem.appendChild(dueDate);
        assignmentItem.appendChild(description);
        assignmentItem.appendChild(status);
        assignmentItem.appendChild(buttonContainer);

        assignmentsContainer.appendChild(assignmentItem);
    });
}


// Handle new assignment submissions
assignmentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("title").value.trim();

    const course = document.getElementById("course").value.trim();

    const dueDate = document.getElementById("dueDate").value;

    const description =
        document.getElementById("description").value.trim();

    try {

        const newAssignment = createAssignment(
            title,
            course,
            dueDate,
            description
        );

        errorMessage.textContent = "";

        assignments.push(newAssignment);

        saveAssignments();
        displayAssignments();

        assignmentForm.reset();

    } catch (error) {

        errorMessage.textContent = error.message;
    }
});


// ==========================================
// Calendar Functionality
// ==========================================

function displayCalendar() {

    // Clear the previous calendar
    calendarGrid.innerHTML = "";

    const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];


    // Display the current month and year
    calendarMonth.textContent =
        monthNames[currentMonth] + " " + currentYear;


    // Determine the number of days and starting weekday
    const daysInMonth = getDaysInMonth(
        currentYear,
        currentMonth
    );

    const firstDay = getFirstDayOfMonth(
        currentYear,
        currentMonth
    );

    const currentDate = new Date();


    // Add empty spaces before the first day
    for (let i = 0; i < firstDay; i++) {

        const emptyDay = document.createElement("div");

        emptyDay.classList.add("calendar-day", "empty");

        calendarGrid.appendChild(emptyDay);
    }


    // Generate every day of the month
    for (let day = 1; day <= daysInMonth; day++) {

        const calendarDay = document.createElement("div");

        calendarDay.classList.add("calendar-day");


        // Display the day number
        const dayNumber = document.createElement("strong");

        dayNumber.textContent = day;

        calendarDay.appendChild(dayNumber);


        // Highlight today's date
        if (
            day === currentDate.getDate() &&
            currentMonth === currentDate.getMonth() &&
            currentYear === currentDate.getFullYear()
        ) {

            calendarDay.classList.add("today");
        }


        // Format the date for assignment comparison
        const date = formatCalendarDate(
            currentYear,
            currentMonth,
            day
        );


        // Find assignments due on this date
        const dailyAssignments = getAssignmentsForDate(
            assignments,
            date
        );


        // Display assignments inside the calendar
        dailyAssignments.forEach(function(assignment) {

            const assignmentLabel = document.createElement("div");

            assignmentLabel.classList.add("calendar-assignment");

            assignmentLabel.textContent = assignment.title;

            if (assignment.completed) {

                assignmentLabel.classList.add("completed");
            }

            calendarDay.appendChild(assignmentLabel);
        });

        calendarGrid.appendChild(calendarDay);
    }


    // Complete the final calendar row
    while (calendarGrid.children.length % 7 !== 0) {

        const emptyDay = document.createElement("div");

        emptyDay.classList.add("calendar-day", "empty");

        calendarGrid.appendChild(emptyDay);
    }
}


// Previous month button
prevMonth.addEventListener("click", function() {

    const result = changeCalendarMonth(
        currentYear,
        currentMonth,
        -1
    );

    currentYear = result.year;
    currentMonth = result.month;

    displayCalendar();
});


// Next month button
nextMonth.addEventListener("click", function() {

    const result = changeCalendarMonth(
        currentYear,
        currentMonth,
        1
    );

    currentYear = result.year;
    currentMonth = result.month;

    displayCalendar();
});


// Display assignments and calendar when the website loads
displayAssignments();