const noteInput = document.getElementById("noteInput");
const createBtn = document.getElementById("createBtn");
const clearBtn = document.getElementById("clearBtn");
const notesList = document.getElementById("notesList");
const message = document.getElementById("message");
const countMessage = document.getElementById("countMessage");
const searchInput = document.getElementById("searchInput");

const savedNotes = localStorage.getItem("crudNotes");

let notes = [];

if (savedNotes !== null) {
    notes = JSON.parse(savedNotes);
}

let editingIndex = -1;
let searchText = "";

function saveNotes() {
    localStorage.setItem("crudNotes", JSON.stringify(notes));
}

createBtn.addEventListener("click", function () {
    const noteText = noteInput.value.trim();

    if (noteText === "") {
        message.textContent = "Please write a note first.";
        return;
    }

    if (editingIndex === -1) {
        notes.push(noteText);
        message.textContent = "Note created!";
    } else {
        notes[editingIndex] = noteText;
        editingIndex = -1;
        createBtn.textContent = "Create Note";
        message.textContent = "Note updated!";
    }

    saveNotes();

    noteInput.value = "";

    showNotes();
});

searchInput.addEventListener("input", function () {
    searchText = searchInput.value.toLowerCase().trim();

    showNotes();
});

clearBtn.addEventListener("click", function () {
    notes.length = 0;

    saveNotes();

    editingIndex = -1;
    createBtn.textContent = "Create Note";
    noteInput.value = "";
    searchInput.value = "";
    searchText = "";

    message.textContent = "All notes cleared!";

    showNotes();
});

function showNotes() {
    notesList.innerHTML = "";

    let visibleCount = 0;

    for (let index = 0; index < notes.length; index++) {
        const currentNote = notes[index];

        if (!currentNote.toLowerCase().includes(searchText)) {
            continue;
        }

        visibleCount++;

        const listItem = document.createElement("li");

        const noteText = document.createElement("span");
        noteText.textContent = currentNote;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", function () {
            noteInput.value = notes[index];
            editingIndex = index;
            createBtn.textContent = "Update Note";
            message.textContent = "Editing note...";
            noteInput.focus();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {
            notes.splice(index, 1);

            saveNotes();

            editingIndex = -1;
            createBtn.textContent = "Create Note";
            noteInput.value = "";
            message.textContent = "Note deleted!";

            showNotes();
        });

        listItem.appendChild(noteText);
        listItem.appendChild(editButton);
        listItem.appendChild(deleteButton);

        notesList.appendChild(listItem);
    }

    if (visibleCount === 0) {
        const emptyItem = document.createElement("li");

        if (searchText === "") {
            emptyItem.textContent = "No notes yet.";
        } else {
            emptyItem.textContent = "No matching notes found.";
        }

        notesList.appendChild(emptyItem);
    }

    countMessage.textContent = "Total notes: " + notes.length;
}

showNotes();