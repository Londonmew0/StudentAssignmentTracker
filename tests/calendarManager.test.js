
import { describe, it, expect } from "vitest";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

const {
    getDaysInMonth,
    getFirstDayOfMonth,
    formatCalendarDate,
    getAssignmentsForDate,
    changeCalendarMonth
} = require("../calendarManager.js");

describe("Assignment Calendar", function() {

    // Test 1: Month with 31 days
    it("returns 31 days for January", function() {

        expect(getDaysInMonth(2026, 0)).toBe(31);
    });

    // Test 2: Month with 30 days
    it("returns 30 days for April", function() {

        expect(getDaysInMonth(2026, 3)).toBe(30);
    });

    // Test 3: February during a normal year
    it("returns 28 days for February", function() {

        expect(getDaysInMonth(2026, 1)).toBe(28);
    });

    // Test 4: February during a leap year
    it("returns 29 days during a leap year", function() {

        expect(getDaysInMonth(2028, 1)).toBe(29);
    });

    // Test 5: Determine the first weekday
    it("returns the correct first weekday", function() {

        // December 1, 2026 is a Tuesday
        expect(getFirstDayOfMonth(2026, 11)).toBe(2);
    });

    // Test 6: Format a calendar date
    it("formats dates correctly", function() {

        expect(formatCalendarDate(2026, 11, 5))
            .toBe("2026-12-05");
    });

    // Test 7: Format single-digit months and days
    it("adds leading zeros to months and days", function() {

        expect(formatCalendarDate(2026, 0, 3))
            .toBe("2026-01-03");
    });

    // Test 8: Find assignments on the correct date
    it("finds assignments due on a specific date", function() {

        const assignments = [
            {
                title: "Math Homework",
                dueDate: "2026-12-05",
                completed: false
            },
            {
                title: "History Essay",
                dueDate: "2026-12-10",
                completed: false
            },
            {
                title: "Java Project",
                dueDate: "2026-12-05",
                completed: true
            }
        ];

        const result = getAssignmentsForDate(
            assignments,
            "2026-12-05"
        );

        expect(result).toHaveLength(2);
        expect(result[0].title).toBe("Math Homework");
        expect(result[1].title).toBe("Java Project");
    });

    // Test 9: Handle dates without assignments
    it("returns an empty list when no assignments are due", function() {

        const assignments = [
            {
                title: "Math Homework",
                dueDate: "2026-12-05"
            }
        ];

        expect(
            getAssignmentsForDate(assignments, "2026-12-10")
        ).toEqual([]);
    });

    // Test 10: Handle an empty assignment list
    it("handles an empty assignment list", function() {

        expect(
            getAssignmentsForDate([], "2026-12-05")
        ).toEqual([]);
    });

    // Test 11: Navigate to the next month
    it("moves to the next month", function() {

        expect(changeCalendarMonth(2026, 5, 1))
            .toEqual({
                year: 2026,
                month: 6
            });
    });

    // Test 12: Navigate to the previous month
    it("moves to the previous month", function() {

        expect(changeCalendarMonth(2026, 5, -1))
            .toEqual({
                year: 2026,
                month: 4
            });
    });

    // Test 13: Navigate from December to January
    it("moves correctly into the next year", function() {

        expect(changeCalendarMonth(2026, 11, 1))
            .toEqual({
                year: 2027,
                month: 0
            });
    });

    // Test 14: Navigate from January to December
    it("moves correctly into the previous year", function() {

        expect(changeCalendarMonth(2026, 0, -1))
            .toEqual({
                year: 2025,
                month: 11
            });
    });
});
