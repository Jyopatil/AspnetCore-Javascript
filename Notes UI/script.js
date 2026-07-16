const saveButton = document.querySelector("#btnSave");
const titleInput = document.querySelector("#title");
const descriptionInput = document.querySelector("#description");
const notesContainer = document.querySelector("#notesContainer");
const deleteButton = document.querySelector("#btnDelete");
function ClearForm() {
  titleInput.value = "";
  descriptionInput.value = "";
  deleteButton.classList.add("hidden");
}
function PopulateForm(id) {
  GetNoteById(id);

}

function GetNoteById(id) {
  fetch(`https://localhost:7258/api/Notes/${id}`)
    .then((data) => data.json())
    .then((response) => DisplayNoteInForm(response));
}

function DisplayNoteInForm(note) {
  titleInput.value = note.title;
  descriptionInput.value = note.description;
  deleteButton.classList.remove("hidden");
  deleteButton.setAttribute("data-id", note.id);
  saveButton.setAttribute("data-id", note.id);
}
function AddNote(title, description) {
  const body = {
    title: title,
    description: description,
    IsVisible: true,
  };

  fetch("https://localhost:7258/api/Notes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  })
    .then((data) => data.json())
    .then((response) => {
      ClearForm();
      GetAllNotes();
    });
}


function GetAllNotes() {
  fetch("https://localhost:7258/api/Notes")
    .then((data) => data.json())
    .then((response) => DisplayNotes(response));
}

function DisplayNotes(notes) {
  let allNotes = "";

  notes.forEach(note => {
   const noteElement = `
                        <div class="note" id="${note.id}">
                          <h3>${note.title}</h3>
                          <p>${note.description}</p>
                        </div>
                      `;
  allNotes += noteElement;
 

  });

   notesContainer.innerHTML = allNotes;  
   //add Event Listeners to all the notes
   document.querySelectorAll(".note").forEach(note => {
    note.addEventListener("click", function () {
    PopulateForm(note.id);
    });
   });
}

GetAllNotes();

saveButton.addEventListener("click", function () {
  const id = saveButton.getAttribute("data-id");
  if (id) {
    updateNote(id, titleInput.value, descriptionInput.value);
  } else {  
  
  AddNote(titleInput.value, descriptionInput.value);
  }
});

function deleteNote(id) {
  fetch(`https://localhost:7258/api/Notes/${id}`, {
    method: "DELETE",
  
    headers: {
      "Content-Type": "application/json",
    }
  
  })
  
    .then((response) => {
    ClearForm();
    GetAllNotes();
    });
} 

deleteButton.addEventListener("click", function () {
  const id = deleteButton.getAttribute("data-id");
  deleteNote(id);
});

function updateNote(id, title, description) {
  const body = {
    title: title,
    description: description,
    IsVisible: true,
  };

  fetch(`https://localhost:7258/api/Notes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  })
    .then((data) => data.json())
    .then((response) => {
      ClearForm();
      GetAllNotes();
    });
}

