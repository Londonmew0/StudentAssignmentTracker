import { describe, it, expect } from "vitest";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

const {
    createNote,
    deleteNote,
    NoteStorage
} = require("../noteManager.js");

// Create fake storage for automated testing
function createFakeStorage() {

    const data = new Map();

    return {
        getItem(key) {
            return data.has(key) ? data.get(key) : null;
        },

        setItem(key, value) {
            data.set(key, value);
        }
    };
}


// ==========================================
// Note Creation Tests
// ==========================================

describe("Note Creation", function() {

    // Test 1: Create a valid note
    it("creates a valid note", function() {

        const note = createNote(
            "Study Reminder",
            "Review sorting algorithms."
        );

        expect(note.title).toBe("Study Reminder");
        expect(note.content).toBe("Review sorting algorithms.");
    });

    // Test 2: Reject an empty title
    it("rejects an empty note title", function() {

        expect(function() {
            createNote("", "Study for final");
        }).toThrow();
    });

    // Test 3: Reject empty content
    it("rejects empty note content", function() {

        expect(function() {
            createNote("Reminder", "");
        }).toThrow();
    });

    // Test 4: Reject whitespace-only input
    it("rejects whitespace-only input", function() {

        expect(function() {
            createNote("   ", "   ");
        }).toThrow();
    });

    // Test 5: Remove unnecessary spaces
    it("trims unnecessary whitespace", function() {

        const note = createNote(
            "  Reminder  ",
            "  Finish homework  "
        );

        expect(note.title).toBe("Reminder");
        expect(note.content).toBe("Finish homework");
    });
});


// ==========================================
// Note Deletion Tests
// ==========================================

describe("Note Deletion", function() {

    // Test 6: Delete a selected note
    it("deletes the selected note", function() {

        const notes = [
            createNote("Note 1", "First note"),
            createNote("Note 2", "Second note"),
            createNote("Note 3", "Third note")
        ];

        const result = deleteNote(notes, 1);

        expect(result).toHaveLength(2);
        expect(result[0].title).toBe("Note 1");
        expect(result[1].title).toBe("Note 3");
    });

    // Test 7: Delete the only note
    it("deletes the only saved note", function() {

        const notes = [
            createNote("Reminder", "Study")
        ];

        expect(deleteNote(notes, 0)).toEqual([]);
    });

    // Test 8: Reject negative indexes
    it("rejects a negative index", function() {

        const notes = [
            createNote("Reminder", "Study")
        ];

        expect(function() {
            deleteNote(notes, -1);
        }).toThrow();
    });

    // Test 9: Reject indexes outside the array
    it("rejects an out-of-range index", function() {

        const notes = [
            createNote("Reminder", "Study")
        ];

        expect(function() {
            deleteNote(notes, 5);
        }).toThrow();
    });

    // Test 10: Preserve the original array
    it("does not modify the original notes array", function() {

        const notes = [
            createNote("Note 1", "First note"),
            createNote("Note 2", "Second note")
        ];

        deleteNote(notes, 0);

        expect(notes).toHaveLength(2);
    });
});


// ==========================================
// Note Storage Tests
// ==========================================

describe("Note Storage", function() {

    // Test 11: Load an empty notes list
    it("returns an empty list when no notes exist", function() {

        const storage = new NoteStorage(
            createFakeStorage()
        );

        expect(storage.loadNotes()).toEqual([]);
    });

    // Test 12: Save and retrieve a note
    it("saves and loads a note", function() {

        const storage = new NoteStorage(
            createFakeStorage()
        );

        const notes = [
            createNote("Reminder", "Finish homework")
        ];

        storage.saveNotes(notes);

        expect(storage.loadNotes()).toEqual(notes);
    });

    // Test 13: Save multiple notes
    it("saves and loads multiple notes", function() {

        const storage = new NoteStorage(
            createFakeStorage()
        );

        const notes = [
            createNote("Note 1", "First note"),
            createNote("Note 2", "Second note"),
            createNote("Note 3", "Third note")
        ];

        storage.saveNotes(notes);

        expect(storage.loadNotes()).toEqual(notes);
    });

    // Test 14: Verify deleted notes remain deleted
    it("preserves note deletion in storage", function() {

        const storage = new NoteStorage(
            createFakeStorage()
        );

        const notes = [
            createNote("Note 1", "First note"),
            createNote("Note 2", "Second note")
        ];

        storage.saveNotes(notes);

        const updatedNotes = deleteNote(
            storage.loadNotes(), 0
        );

        storage.saveNotes(updatedNotes);

        expect(storage.loadNotes()).toHaveLength(1);

        expect(storage.loadNotes()[0].title)
            .toBe("Note 2");
    });

    // Test 15: Save an empty notes list
    it("saves an empty notes list", function() {

        const storage = new NoteStorage(
            createFakeStorage()
        );

        storage.saveNotes([
            createNote("Reminder", "Study")
        ]);

        storage.saveNotes([]);

        expect(storage.loadNotes()).toEqual([]);
    });
});