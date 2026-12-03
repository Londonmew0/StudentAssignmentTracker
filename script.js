// ==========================================
// Assignment Form and Storage
// ==========================================

// Get assignment HTML elements
const assignmentForm = document.getElementById("assignmentForm");
const assignmentsContainer = document.getElementById("assignments");
const errorMessage = document.getElementById("errorMessage");

// Connect to browser local storage
const assignmentStorage = new AssignmentStorage(localStorage);

// Load saved assignments
let assignments = assignmentStorage.loadAssignments();


// ==========================================
// Calendar Variables
// ==========================================

const calendarGrid = document.getElementById("calendarGrid");
const calendarMonth = document.getElementById("calendarMonth");
const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

// Get today's date
const today = new Date();

// Store the displayed month and year
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();


// ==========================================
// Assignment Functions
// ==========================================

// Save assignments to local storage
function saveAssignments() {

    assignmentStorage.saveAssignments(assignments);
}

// Change an assignment's completion status
function toggleAssignmentCompletion(index) {

    assignments[index] =
        changeCompletionStatus(assignments[index]);

    saveAssignments();

    displayAssignments();
}

// Remove an assignment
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


// ==========================================
// Display Assignments
// ==========================================

function displayAssignments() {

    // Sort assignments by completion status and due date
    assignments = sortAssignments(assignments);

    // Update the calendar, even if no assignments exist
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

    // Loop through all saved assignments
    assignments.forEach(function(assignment, index) {

        // Create assignment container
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

        // Create button container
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

        // Display assignment
        assignmentsContainer.appendChild(assignmentItem);
    });
}


// ==========================================
// Assignment Form Submission
// ==========================================

assignmentForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get user input
    const title =
        document.getElementById("title").value.trim();

    const course =
        document.getElementById("course").value.trim();

    const dueDate =
        document.getElementById("dueDate").value;

    const description =
        document.getElementById("description").value.trim();

    try {

        // Create and validate the assignment
        const newAssignment = createAssignment(
            title,
            course,
            dueDate,
            description
        );

        // Clear previous errors
        errorMessage.textContent = "";

        // Add and save assignment
        assignments.push(newAssignment);

        saveAssignments();

        // Refresh assignment list and calendar
        displayAssignments();

        // Clear the form
        assignmentForm.reset();

    } catch (error) {

        errorMessage.textContent = error.message;
    }
});


// ==========================================
// Display Assignment Calendar
// ==========================================

function displayCalendar() {

    // Clear the previous calendar
    calendarGrid.innerHTML = "";

    // Names of all twelve months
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

    // Calculate the number of days in the month
    const daysInMonth = getDaysInMonth(
        currentYear,
        currentMonth
    );

    // Calculate the first weekday
    const firstDay = getFirstDayOfMonth(
        currentYear,
        currentMonth
    );

    // Get today's date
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

        // Display assignments inside the calendar
        dailyAssignments.forEach(function(assignment) {

            const assignmentLabel =
                document.createElement("div");

            assignmentLabel.classList.add(
                "calendar-assignment"
            );

            assignmentLabel.textContent = assignment.title;

            // Apply completed assignment styling
            if (assignment.completed) {

                assignmentLabel.classList.add("completed");
            }

            calendarDay.appendChild(assignmentLabel);
        });

        // Add the day to the calendar
        calendarGrid.appendChild(calendarDay);
    }

    // Fill empty spaces in the final week
    while (calendarGrid.children.length % 7 !== 0) {

        const emptyDay = document.createElement("div");

        emptyDay.classList.add("calendar-day", "empty");

        calendarGrid.appendChild(emptyDay);
    }
}


// ==========================================
// Calendar Navigation
// ==========================================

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


// ==========================================
// Initialize Website
// ==========================================

// Display assignments and calendar when the page loads
displayAssignments();