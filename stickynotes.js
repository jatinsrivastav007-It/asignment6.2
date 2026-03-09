let notes = JSON.parse(localStorage.getItem("notes")) || [];

function showNotes(){

    let notesDiv = document.getElementById("notes");
    notesDiv.innerHTML = "";

    notes.forEach((note,index)=>{

        notesDiv.innerHTML += `
        <div class="note">
            ${note}
            <br><br>
            <button onclick="deleteNote(${index})">Delete</button>
        </div>
        `;

    });
}

function addNote(){

    let input = document.getElementById("noteInput");

    if(input.value === "") return;

    notes.push(input.value);

    localStorage.setItem("notes", JSON.stringify(notes));

    input.value="";

    showNotes();
}

function deleteNote(index){

    notes.splice(index,1);

    localStorage.setItem("notes", JSON.stringify(notes));

    showNotes();
}

showNotes();