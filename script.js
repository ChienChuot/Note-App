//nav date display
const update = document.getElementById("navDate");
function currentTime() {
  update.textContent = new Date();
}
setInterval(currentTime, 1000);

//note app
//lay form
const form = document.getElementById("noteForm");
const noteTitleInput = document.getElementById("noteTitle");
const noteContentInput = document.getElementById("note");
const noteList = document.getElementById("noteList");
const errorDiv = document.getElementById("error");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  //luoc bo khoang trang
  const noteTitle = noteTitleInput.value.trim();
  const noteContent = noteContentInput.value.trim();
  errorDiv.textContent = "";

  if (!noteTitle || !noteContent) {
    errorDiv.textContent = "Vui lòng nhập đầy đủ tiêu đề và nội dung.";
    return;
  }

  //creat li
  const li = document.createElement("li");

  //tao div chua noi dung
  const noteContentDiv = document.createElement("div");
  const titleHead = document.createElement("h3");
  titleHead.textContent = noteTitle;
  const noteContentP = document.createElement("p");
  noteContentP.textContent = noteContent;

  noteContentDiv.appendChild(titleHead);
  noteContentDiv.appendChild(noteContentP);

  // Tạo nút xóa
  const delBtn = document.createElement("button");
  delBtn.textContent = "Xoá";

  // Gắn sự kiện click để xóa ghi chú
  delBtn.addEventListener("click", () => {
    li.remove(); // Cách tốt nhất để xóa phần tử
  });
  
  // Thêm nội dung và nút xóa vào li
  li.appendChild(noteContentDiv);
  li.appendChild(delBtn);

  // Thêm li vào danh sách ul
  noteList.appendChild(li);

  // Xóa nội dung trong form sau khi thêm
  noteTitleInput.value = "";
  noteContentInput.value = "";


});
