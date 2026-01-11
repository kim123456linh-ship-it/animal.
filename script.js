const ds = [ // tạo mảng tên ds
  {
    name: "đà lạt", //tên vật
    folder: "./images/da_lat_1.jpg", //thư mục ảnh
    imgcount: 3, //số ảnh có trong thư mục
    prefix: "da_lat_1", //tiền tố ảnh
    nguon: "./images/da_lat_1/da_lat_1.jpg", //nguồn ảnh ban đầu
  },

  {
    name: "nha trang",
    folder: "./images/nha_trang_1.jpg",
    imgcount: 3,
    prefix: "nha_trang_1",
    nguon: "./images/nha_trang_1/nha_trang_1.jpg",
  },

  {
    name: "vũng tàu",
    folder: "./images/vung_tau_1.jpg",
    imgcount: 3,
    prefix: "vung_tau_1",
    nguon: "./images/vung_tau_1/vung_tau_1.jpg",
  }
];

const Animalcontainer = document.getElementById("animalList");//thêm card, sửa nội dung
const danhsachcontainer = document.getElementById("danhsach");//hiển thị danh sách hình ảnh động vật

//duyệt từng phần tử trong mảng ds, mỗi lần lặp lại 
ds.forEach(animal => { // tạo thẻ
  const card = document.createElement("div");//tạo 1 thẻ div mới
  card.classList.add("animal-card"); // animal-card để cùng tên bên html

  // nội dung trong thẻ
  card.innerHTML = `
    <img src="${animal.nguon}" alt="${animal.name}">
    <div class="animal-name"> ${animal.name}</div>
  `;

  //gắn sự kiện click cho mỗi thẻ card, khi click vào thẻ sẽ hiện thông báo
  card.addEventListener("click", () => {
    loadGallery(animal);
    alert("đã có sự kiện click");
  });

  //khai báo hàm loadGallery để tải và hiển thị ảnh
  function loadGallery(animal) {
    danhsachcontainer.innerHTML = "";

    for (let i = 1; i <= animal.imgcount; i++) {
      const img = document.createElement("img");
      img.src = `${animal.folder}/${animal.prefix}_${i}.jpg`;
      img.alt = `${animal.name} ${i}`;
      danhsachcontainer.appendChild(img);//xóa ảnh cũ trong ds ảnh, tránh bị cộng dồn
    }
  }
//đưa card vào khu vực hiển thị chính
  Animalcontainer.appendChild(card);
});

