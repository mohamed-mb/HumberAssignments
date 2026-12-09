function addElement(item){

    if (!item) {
        return;
    }
  const listHtml = `<li> ${item} </li>`
  console.log("Button clicked:", listHtml);
  lstContainer.innerHTML += listHtml;

  if (input) {
      input.value = "";
      input.focus();
    }
}


const input = document.querySelector("#textInput");
const addButton = document.querySelector("#addBtn");
const lstContainer = document.querySelector("#lstContainer");
addButton?.addEventListener("click", (event) => {
  const value = input?.value.trim() ?? "";
   addElement(value)
  });
const clrBtn = document.querySelector("#clrBtn");
clrBtn?.addEventListener("click", (event) => {
  lstContainer.innerHTML = ""
   if (input) {
      input.value = "";
      input.focus();
    }
  });


