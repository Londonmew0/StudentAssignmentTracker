// Return the number of days in a month
function getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
}


// Return the first weekday of the month
function getFirstDayOfMonth(year, month) {
    return new Date(year, month, 1).getDay();
}


// Format a date as YYYY-MM-DD
function formatCalendarDate(year, month, day) {

    const formattedMonth = String(month + 1).padStart(2, "0");
    const formattedDay = String(day).padStart(2, "0");

    return year + "-" + formattedMonth + "-" + formattedDay;
}


// Find assignments due on a specific date
function getAssignmentsForDate(assignments, date) {

    return assignments.filter(function(assignment) {
        return assignment.dueDate === date;
    });
}


// Navigate between calendar months
function changeCalendarMonth(year, month, direction) {

    const newDate = new Date(year, month + direction, 1);

    return {
        year: newDate.getFullYear(),
        month: newDate.getMonth()
    };
}


// Export functions for automated testing
if (typeof module !== "undefined" && module.exports) {

    module.exports = {
        getDaysInMonth,
        getFirstDayOfMonth,
        formatCalendarDate,
        getAssignmentsForDate,
        changeCalendarMonth
    };
}