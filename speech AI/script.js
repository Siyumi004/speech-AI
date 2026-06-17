function generateNotes() {
    const input = document.getElementById("speechInput").value;
    const output = document.getElementById("notesOutput");

    if (input.trim() === "") {
        alert("Please paste lecture speech text!");
        return;
    }

    const fillers = ["you know", "basically", "actually", "um", "uh"];
    let cleanText = input.toLowerCase();

    fillers.forEach(word => {
        cleanText = cleanText.replaceAll(word, "");
    });

    const sentences = cleanText.split(".");
    let notesHTML = "<ul>";

    sentences.forEach(sentence => {
        if (sentence.trim().length > 5) {
            notesHTML += `<li>${sentence.trim()}</li>`;
        }
    });

    notesHTML += "</ul>";
    output.innerHTML = notesHTML;
}

function clearText() {
    document.getElementById("speechInput").value = "";
    document.getElementById("notesOutput").innerHTML = "";
}

function copyNotes() {
    const notes = document.getElementById("notesOutput").innerText;
    if (notes === "") {
        alert("No notes to copy!");
        return;
    }
    navigator.clipboard.writeText(notes);
    alert("Notes copied to clipboard!");
}

function saveNotes() {
    const notes = document.getElementById("notesOutput").innerHTML;
    if (notes === "") {
        alert("Generate notes before saving!");
        return;
    }

    let savedNotes = JSON.parse(localStorage.getItem("savedNotes")) || [];
    savedNotes.push(notes);
    localStorage.setItem("savedNotes", JSON.stringify(savedNotes));

    displaySavedNotes();
}

function displaySavedNotes() {
    const list = document.getElementById("savedNotesList");
    list.innerHTML = "";

    let savedNotes = JSON.parse(localStorage.getItem("savedNotes")) || [];

    savedNotes.forEach((note, index) => {
        const li = document.createElement("li");
        li.innerHTML = "Saved Note " + (index + 1);
        li.onclick = () => {
            document.getElementById("notesOutput").innerHTML = note;
        };
        list.appendChild(li);
    });
}

displaySavedNotes();
