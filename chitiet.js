const goHome = document.getElementById("backhome");
goHome.addEventListener("click", () => {
  window.location.href = "index.html";
});

const dulieu = JSON.parse(localStorage.getItem("dulieuTrangChu"));

const detailContainer = document.getElementById("noidung");

if (dulieu) {
  detailContainer.innerHTML = `
    <h1>${dulieu.name}</h1>
    <img src="${dulieu.image}" style="width:300px">
    <p>${dulieu.description}</p>
  `;
}

