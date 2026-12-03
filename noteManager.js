// ==========================================
// Personal Notes Manager
// ==========================================

// Create and validate a new note
function createNote(title, content) {

    if (!title || !title.trim() ||
        !content || !content.trim()) {

        throw new Error("Note title and content are required.");
    }

    return {
        title: title.trim(),
        content: content.trim()
    };
}

// Delete a note using its index
function deleteNote(notes, index) {

    // Validate the notes array
    if (!Array.isArray(notes)) {

        throw new Error("Invalid notes list.");
    }

    // Validate the selected index
    if (!Number.isInteger(index) ||
        index < 0 ||
        index >= notes.length) {

        throw new Error("Invalid note index.");
    }

    // Return the remaining notes
    return notes.filter(function(note, currentIndex) {

        return currentIndex !== index;
    });
}


// ==========================================
// Personal Notes Storage
// ==========================================

class NoteStorage {

    constructor(storage) {

        this.storage = storage;
        this.key = "personalNotes";
    }

    // Load saved notes
    loadNotes() {

        const savedNotes = this.storage.getItem(this.key);

        return savedNotes ? JSON.parse(savedNotes) : [];
    }

    // Save notes to local storage
    saveNotes(notes) {

        this.storage.setItem(
            this.key,
            JSON.stringify(notes)
        );
    }
}

// Export for automated testing
if (typeof module !== "undefined" && module.exports) {

    module.exports = {
        createNote,
        deleteNote,
        NoteStorage
    };
}