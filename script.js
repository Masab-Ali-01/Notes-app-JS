let addBtn = document.querySelector(".add-note-btn");
let noteMenue = document.querySelector(".add-note-menue");
let close = document.querySelector(".close");
let heading = document.querySelector(".add-heading");
let body = document.querySelector(".add-body");
let save = document.querySelector(".submit");
let notesContainer = document.querySelector(".notes-container");


let staticElements = `<div class="head">NOTES</div>
<div class="add-note">
<button class="add-note-btn">Add</button>
</div>`

displayNotes();


function addEventListeners() {
    addBtn = document.querySelector(".add-note-btn");
    addBtn.addEventListener("click", () => {
        heading.value = "";
        body.value = "";
        noteMenue.classList.add("show");
        noteMenue.classList.remove("hidden");
    })

    close.addEventListener("click", () => {
        noteMenue.classList.add("hidden");
        noteMenue.classList.remove("show");
        heading.value = "";
        body.value = "";
    })

    save.addEventListener("click", () => {
        let noteHead = heading.value;
        let notebody = body.value;
        localStorage.setItem(noteHead, notebody);
        noteMenue.classList.add("hidden");
        noteMenue.classList.remove("show");
        displayNotes();
    })

    let deletenote = document.querySelectorAll(".delete");
    deletenote.forEach(e => {
        e.addEventListener("click", (e) => {
            let key = e.target.previousElementSibling.textContent;
            localStorage.removeItem(key);
            displayNotes();
        })
        let allnote = document.querySelectorAll(".note");
        let displayHead = document.querySelector(".display-head");
        let displaybody = document.querySelector(".display-body");
        allnote.forEach(e => {
            e.addEventListener("click", () => {
                displayHead.innerHTML = "";
                displaybody.innerHTML = "";
                let head = e.children[0].textContent;
                displayHead.innerHTML = head;
                displaybody.innerHTML = localStorage.getItem(head);
            })
        })
    })
}

function displayNotes() {
    notesContainer.innerHTML = staticElements;
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
        keys.push(localStorage.key(i));
    }

    // Display notes in order (oldest first, newest last)
    keys.forEach(key => {
        notesContainer.innerHTML += `<div class="note">
                    <h3 class="heading">${key}</h3>
                    <button class="delete">Delete</button>
                </div>`;
    });

    addEventListeners()
}

addEventListeners();

let allnote = document.querySelectorAll(".note");
let displayHead = document.querySelector(".display-head");
let displaybody = document.querySelector(".display-body");
allnote.forEach(e => {
    e.addEventListener("click", () => {
        displayHead.innerHTML = "";
        displaybody.innerHTML = "";
        let head = e.children[0].textContent;
        displayHead.innerHTML = head;
        displaybody.innerHTML = localStorage.getItem(head);
    })
})
