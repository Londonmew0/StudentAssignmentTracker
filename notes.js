// ==========================================
// Personal Notes User Interface
// ==========================================

// Get notes HTML elements
const noteForm = document.getElementById("noteForm");
const notesContainer = document.getElementById("savedNotes");
const noteErrorMessage = document.getElementById("noteErrorMessage");

// Connect to browser local storage
const noteStorage = new NoteStorage(localStorage);

// Load saved notes
let notes = noteStorage.loadNotes();


// ==========================================
// Personal Notes Functions
// ==========================================

// Save personal notes
function savePersonalNotes() {

    noteStorage.saveNotes(notes);
}

// Remove a selected note
function removeNote(index) {

    const confirmed = window.confirm(
        "Are you sure you want to delete this note?"
    );

    if (!confirmed) {

        return;
    }

    try {

        // Delete the selected note
        notes = deleteNote(notes, index);

        // Save and display remaining notes
        savePersonalNotes();

        displayNotes();

    } catch (error) {

        noteErrorMessage.textContent = error.message;
    }
}


// ==========================================
// Display Saved Notes
// ==========================================

function displayNotes() {

    // Clear the previous notes display
    notesContainer.innerHTML = "";

    // Check if any notes exist
    if (notes.length === 0) {

        const message = document.createElement("p");

        message.textContent = "No notes saved yet.";

        notesContainer.appendChild(message);

        return;
    }

    // Loop through saved notes
    notes.forEach(function(note, index) {

        // Create note container
        const noteItem = document.createElement("div");

        noteItem.classList.add("note-item");

        // Create note title
        const title = document.createElement("h3");

        title.textContent = note.title;

        // Create note content
        const content = document.createElement("p");

        content.textContent = note.content;

        content.classList.add("note-content");

        // Create delete button
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.textContent = "Delete Note";

        deleteButton.classList.add("note-delete-button");

        // Handle delete button clicks
        deleteButton.addEventListener("click", function() {

            removeNote(index);
        });

        // Add information to the note container
        noteItem.appendChild(title);
        noteItem.appendChild(content);
        noteItem.appendChild(deleteButton);

        // Display the note
        notesContainer.appendChild(noteItem);
    });
}


// ==========================================
// Personal Notes Form Submission
// ==========================================

noteForm.addEventListener("submit", function(event) {

    // Prevent the website from refreshing
    event.preventDefault();

    // Get user input
    const title =
        document.getElementById("noteTitle").value.trim();

    const content =
        document.getElementById("noteContent").value.trim();

    try {

        // Create and validate the note
        const newNote = createNote(title, content);

        // Clear previous errors
        noteErrorMessage.textContent = "";

        // Add the note
        notes.push(newNote);

        // Save and display notes
        savePersonalNotes();

        displayNotes();

        // Clear the form
        noteForm.reset();

    } catch (error) {

        noteErrorMessage.textContent = error.message;
    }
});


// ==========================================
// Initialize Personal Notes
// ==========================================

// Display saved notes when the website loads
displayNotes();