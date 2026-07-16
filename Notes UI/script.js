const saveButton = document.querySelector("#btnSave");
const titleInput = document.querySelector("#title");
const descriptionInput = document.querySelector("#description");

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
    .then((response) => console.log(response));
}

saveButton.addEventListener("click", function () {
  AddNote(titleInput.value, descriptionInput.value);
});
