function saveID() {
  const data = {
    lastname: document.getElementById("lastname").value,
    firstname: document.getElementById("firstname").value,
    regnum: document.getElementById("regnum").value,
    birth: document.getElementById("birth").value
  };

  localStorage.setItem("citizenID", JSON.stringify(data));
  showID();
}

function showID() {
  const saved = localStorage.getItem("citizenID");
  if (!saved) return;

  const d = JSON.parse(saved);
  document.getElementById("result").innerHTML =
    `Овог: ${d.lastname}<br>
     Нэр: ${d.firstname}<br>
     Регистр: ${d.regnum}<br>
     Төрсөн огноо: ${d.birth}`;
}

showID();
window.addEventListener("load", () => {
  document.querySelectorAll(".animate").forEach(el => {
    el.style.animationPlayState = "running";
  });
});
