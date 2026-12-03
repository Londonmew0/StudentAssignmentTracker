
// ==========================================
// Assignment Form and Storage
// ==========================================

// Get assignment HTML elements
const assignmentForm = document.getElementById("assignmentForm");
const assignmentsContainer = document.getElementById("assignments");
const errorMessage = document.getElementById("errorMessage");

// Connect to browser local storage
const assignmentStorage = new AssignmentStorage(localStorage);

// Load previously saved assignments
let assignments = assignmentStorage.loadAssignments();


// ==========================================
// Calendar Variables
// ==========================================

// Get calendar HTML elements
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

    // Ask the user to confirm deletion
    const confirmed = window.confirm(
        "Are you sure you want to delete this assignment?"
    );

    // Stop if the user selects Cancel
    if (!confirmed) {
        return;
    }

    try {

        // Delete the selected assignment
        assignments = deleteAssignment(assignments, index);

        // Save and update the website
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

    // Update the assignment calendar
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

        // Create the assignment container
        const assignmentItem = document.createElement("div");

        assignmentItem.classList.add("assignment-item");

        // Display the assignment title
        const title = document.createElement("h3");

        title.textContent = assignment.title;

        // Display the course name
        const course = document.createElement("p");

        course.textContent = "Course: " + assignment.course;

        // Display the due date
        const dueDate = document.createElement("p");

        dueDate.textContent =
            "Due Date: " + assignment.dueDate;

        // Display the assignment description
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

        // Handle completion button clicks
        completeButton.addEventListener("click", function() {

            toggleAssignmentCompletion(index);
        });

        // Create the delete button
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.textContent = "Delete";

        deleteButton.classList.add("delete-button");

        // Handle delete button clicks
        deleteButton.addEventListener("click", function() {

            removeAssignment(index);
        });

        // Apply completed assignment styling
        if (assignment.completed) {

            assignmentItem.classList.add("completed");
        }

        // Create a container for the buttons
        const buttonContainer = document.createElement("div");

        buttonContainer.classList.add("assignment-buttons");

        buttonContainer.appendChild(completeButton);

        buttonContainer.appendChild(deleteButton);

        // Add assignment information to the container
        assignmentItem.appendChild(title);

        assignmentItem.appendChild(course);

        assignmentItem.appendChild(dueDate);

        assignmentItem.appendChild(description);

        assignmentItem.appendChild(status);

        assignmentItem.appendChild(buttonContainer);

        // Display the assignment on the website
        assignmentsContainer.appendChild(assignmentItem);
    });
}


// ==========================================
// Assignment Form Submission
// ==========================================

assignmentForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get information entered by the user
    const title =
        document.getElementById("title").value.trim();

    const course =
        document.getElementById("course").value.trim();

    const dueDate =
        document.getElementById("dueDate").value;

    const description =
        document.getElementById("description").value.trim();

    try {

        // Create and validate the new assignment
        const newAssignment = createAssignment(
            title,
            course,
            dueDate,
            description
        );

        // Clear previous error messages
        errorMessage.textContent = "";

        // Add the new assignment
        assignments.push(newAssignment);

        // Save the updated assignments
        saveAssignments();

        // Update the assignment list and calendar
        displayAssignments();

        // Clear the assignment form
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

    // Clear the previous calendar
    calendarGrid.innerHTML = "";

    // Store the names of all twelve months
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

    // Get the number of days in the selected month
    const daysInMonth = getDaysInMonth(
        currentYear,
        currentMonth
    );

    // Get the weekday of the first day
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

    // Create every day in the selected month
    for (let day = 1; day <= daysInMonth; day++) {

        // Create the calendar day container
        const calendarDay = document.createElement("div");

        calendarDay.classList.add("calendar-day");

        // Create and display the day number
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

        // Format the date to match assignment due dates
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

        // Display assignments inside the calendar day
        dailyAssignments.forEach(function(assignment) {

            const assignmentLabel =
                document.createElement("div");

            assignmentLabel.classList.add(
                "calendar-assignment"
            );

            // Display the assignment title
            assignmentLabel.textContent = assignment.title;

            // Apply completed assignment styling
            if (assignment.completed) {

                assignmentLabel.classList.add("completed");
            }

            // Add the assignment to the calendar day
            calendarDay.appendChild(assignmentLabel);
        });

        // Add the completed day to the calendar
        calendarGrid.appendChild(calendarDay);
    }

    // Fill remaining empty spaces in the final week
    while (calendarGrid.children.length % 7 !== 0) {

        const emptyDay = document.createElement("div");

        emptyDay.classList.add("calendar-day", "empty");

        calendarGrid.appendChild(emptyDay);
    }
}


// ==========================================
// Calendar Navigation
// ==========================================

// Navigate to the previous month
prevMonth.addEventListener("click", function() {

    const result = changeCalendarMonth(
        currentYear,
        currentMonth,
        -1
    );

    // Update the displayed month and year
    currentYear = result.year;

    currentMonth = result.month;

    // Refresh the calendar
    displayCalendar();
});

// Navigate to the next month
nextMonth.addEventListener("click", function() {

    const result = changeCalendarMonth(
        currentYear,
        currentMonth,
        1
    );

    // Update the displayed month and year
    currentYear = result.year;

    currentMonth = result.month;

    // Refresh the calendar
    displayCalendar();
});


// ==========================================
// Initialize Website
// ==========================================

// Display assignments and calendar when the page loads
displayAssignments();
