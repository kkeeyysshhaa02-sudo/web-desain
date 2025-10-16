const semua_button = document.querySelectorAll(".filter-btn");
const semua_gambar = document.querySelectorAll(".gambar");

semua_tombol.forEach((tombol_satuan) => {
    tombol_satuan.addEventListener("click", () => {
        semua_tombol.forEach((btn) => btn.classList.remove("active"));
        tombol_satuan.classList.add("active");
    });
});