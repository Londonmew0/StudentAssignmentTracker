// ==========================================
// Assignment Form and Storage
// ==========================================

// Get assignment elements from the HTML
const assignmentForm = document.getElementById("assignmentForm");
const assignmentsContainer = document.getElementById("assignments");
const errorMessage = document.getElementById("errorMessage");

// Create assignment storage
const assignmentStorage = new AssignmentStorage(localStorage);

// Load previously saved assignments
let assignments = assignmentStorage.loadAssignments();


// ==========================================
// Calendar Setup
// ==========================================

// Get calendar elements
const calendarGrid = document.getElementById("calendarGrid");
const calendarMonth = document.getElementById("calendarMonth");
const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

// Get the current month and year
const today = new Date();

let currentMonth = today.getMonth();
let currentYear = today.getFullYear();


// ==========================================
// Save Assignments
// ==========================================

function saveAssignments() {

    assignmentStorage.saveAssignments(assignments);
}


// ==========================================
// Assignment Dashboard
// ==========================================

function updateDashboard() {

    // Get the current local date
    const currentDate = new Date();

    const todayDate = formatCalendarDate(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        currentDate.getDate()
    );

    // Count all assignments
    const total = assignments.length;

    // Count completed assignments
    const completed = assignments.filter(function(assignment) {

        return assignment.completed;

    }).length;

    // Count incomplete assignments
    const incomplete = total - completed;

    // Count incomplete assignments past their due date
    const overdue = assignments.filter(function(assignment) {

        return !assignment.completed &&
               assignment.dueDate < todayDate;

    }).length;

    // Update dashboard counters
    document.getElementById("totalCount").textContent = total;

    document.getElementById("completedCount").textContent = completed;

    document.getElementById("incompleteCount").textContent = incomplete;

    document.getElementById("overdueCount").textContent = overdue;
}


// ==========================================
// Assignment Completion
// ==========================================

function toggleAssignmentCompletion(index) {

    // Change the completion status
    assignments[index] = changeCompletionStatus(
        assignments[index]
    );

    // Save the updated assignments
    saveAssignments();

    // Refresh the assignment list
    displayAssignments();
}


// ==========================================
// Assignment Deletion
// ==========================================

function removeAssignment(index) {

    // Ask the user to confirm deletion
    const confirmed = window.confirm(
        "Are you sure you want to delete this assignment?"
    );

    // Stop if the user cancels
    if (!confirmed) {
        return;
    }

    try {

        // Delete the selected assignment
        assignments = deleteAssignment(assignments, index);

        // Save the updated list
        saveAssignments();

        // Refresh the website
        displayAssignments();

    } catch (error) {

        errorMessage.textContent = error.message;
    }
}


// ==========================================
// Display Assignments
// ==========================================

function displayAssignments() {

    // Sort incomplete assignments before completed assignments
    // and organize them by due date
    assignments = sortAssignments(assignments);

    // Update the dashboard
    updateDashboard();

    // Update the calendar
    displayCalendar();

    // Clear the current assignment list
    assignmentsContainer.innerHTML = "";

    // Display a message if no assignments exist
    if (assignments.length === 0) {

        const message = document.createElement("p");

        message.textContent = "No assignments added yet.";

        assignmentsContainer.appendChild(message);

        return;
    }

    // Display each saved assignment
    assignments.forEach(function(assignment, index) {

        // Create the assignment card
        const assignmentItem = document.createElement("div");

        assignmentItem.classList.add("assignment-item");

        // Create the assignment title
        const title = document.createElement("h3");

        title.textContent = assignment.title;

        // Create the course information
        const course = document.createElement("p");

        course.textContent = "Course: " + assignment.course;

        // Create the due date information
        const dueDate = document.createElement("p");

        dueDate.textContent = "Due Date: " + assignment.dueDate;

        // Create the description
        const description = document.createElement("p");

        description.textContent = "Description: " +
            (assignment.description || "No description provided.");

        // Display the completion status
        const status = document.createElement("p");

        status.textContent = assignment.completed
            ? "Status: Completed"
            : "Status: Incomplete";

        // Create the completion button
        const completeButton = document.createElement("button");

        completeButton.type = "button";

        completeButton.textContent = assignment.completed
            ? "Mark as Incomplete"
            : "Mark as Completed";

        completeButton.addEventListener("click", function() {

            toggleAssignmentCompletion(index);
        });

        // Create the delete button
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.textContent = "Delete";

        deleteButton.classList.add("delete-button");

        deleteButton.addEventListener("click", function() {

            removeAssignment(index);
        });

        // Apply completed styling
        if (assignment.completed) {

            assignmentItem.classList.add("completed");
        }

        // Create a container for the buttons
        const buttonContainer = document.createElement("div");

        buttonContainer.classList.add("assignment-buttons");

        buttonContainer.appendChild(completeButton);

        buttonContainer.appendChild(deleteButton);

        // Add assignment information to the card
        assignmentItem.appendChild(title);

        assignmentItem.appendChild(course);

        assignmentItem.appendChild(dueDate);

        assignmentItem.appendChild(description);

        assignmentItem.appendChild(status);

        assignmentItem.appendChild(buttonContainer);

        // Display the assignment card
        assignmentsContainer.appendChild(assignmentItem);
    });
}


// ==========================================
// Add a New Assignment
// ==========================================

assignmentForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get the values entered by the user
    const title = document.getElementById("title").value.trim();

    const course = document.getElementById("course").value.trim();

    const dueDate = document.getElementById("dueDate").value;

    const description = document.getElementById("description").value.trim();

    try {

        // Create a new assignment
        const newAssignment = createAssignment(
            title,
            course,
            dueDate,
            description
        );

        // Clear previous error messages
        errorMessage.textContent = "";

        // Add the assignment to the array
        assignments.push(newAssignment);

        // Save assignments to local storage
        saveAssignments();

        // Refresh the dashboard, calendar, and assignment list
        displayAssignments();

        // Clear the form
        assignmentForm.reset();

    } catch (error) {

        // Display validation errors
        errorMessage.textContent = error.message;
    }
});


// ==========================================
// Display Assignment Calendar
// ==========================================

function displayCalendar() {

    // Clear the existing calendar
    calendarGrid.innerHTML = "";

    // Store month names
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

    // Display the selected month and year
    calendarMonth.textContent =
        monthNames[currentMonth] + " " + currentYear;

    // Determine the number of days in the selected month
    const daysInMonth = getDaysInMonth(
        currentYear,
        currentMonth
    );

    // Determine the first weekday of the month
    const firstDay = getFirstDayOfMonth(
        currentYear,
        currentMonth
    );

    // Get today's date
    const currentDate = new Date();

    // Add empty cells before the first day
    for (let i = 0; i < firstDay; i++) {

        const emptyDay = document.createElement("div");

        emptyDay.classList.add("calendar-day", "empty");

        calendarGrid.appendChild(emptyDay);
    }

    // Create each day of the month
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

        // Format the calendar date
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

        // Display assignments inside the calendar cell
        dailyAssignments.forEach(function(assignment) {

            const assignmentLabel = document.createElement("div");

            assignmentLabel.classList.add("calendar-assignment");

            assignmentLabel.textContent = assignment.title;

            // Apply completed assignment styling
            if (assignment.completed) {

                assignmentLabel.classList.add("completed");
            }

            calendarDay.appendChild(assignmentLabel);
        });

        // Add the calendar day to the grid
        calendarGrid.appendChild(calendarDay);
    }

    // Fill the remaining cells in the last calendar row
    while (calendarGrid.children.length % 7 !== 0) {

        const emptyDay = document.createElement("div");

        emptyDay.classList.add("calendar-day", "empty");

        calendarGrid.appendChild(emptyDay);
    }
}


// ==========================================
// Calendar Navigation
// ==========================================

// Move to the previous month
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


// Move to the next month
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


// ==========================================
// Initialize the Website
// ==========================================

// Display saved assignments, dashboard, and calendar
// when the website first loads
displayAssignments();