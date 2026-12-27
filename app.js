const saveBtn = document.getElementById("saveBtn");
const noteInput = document.getElementById("noteInput");
const savedNote = document.getElementById("savedNote");

// tampilkan catatan jika sudah ada
if (localStorage.getItem("catatan")) {
  savedNote.textContent = localStorage.getItem("catatan");
}

saveBtn.addEventListener("click", () => {
  const isiCatatan = noteInput.value;

  localStorage.setItem("catatan", isiCatatan);
  savedNote.textContent = isiCatatan;

  alert("Catatan berhasil disimpan!");
});