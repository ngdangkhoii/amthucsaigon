const newsDetails = {
    "Khám phá phố ẩm thực Quận 4": "Tuyến đường Vĩnh Khánh tập trung nhiều quán ốc, hải sản nướng và món ăn vặt mở đến khuya, phù hợp đi nhóm bạn hoặc gia đình.",
    "Ẩm thực người Hoa ở Chợ Lớn": "Khu vực Quận 5 lưu giữ nhiều quán dimsum, mì vịt tiềm, sủi cảo gia truyền lâu năm với hương vị đặc trưng.",
    "Văn hóa cà phê bệt TP.HCM": "Cà phê bệt gắn với các mảng xanh trung tâm như khu vực Nhà thờ Đức Bà, công viên 30/4, tạo nên nhịp sống trẻ trung, gần gũi.",
    "Lễ hội Ẩm thực TP.HCM cuối năm": "Sự kiện giới thiệu món ngon vùng miền, trình diễn ẩm thực và các gian hàng đặc sản địa phương phục vụ người dân và du khách.",
    "Bí quyết pha nước mắm cơm tấm": "Cân bằng nước mắm ngon, đường, chanh hoặc giấm, tỏi ớt băm nhuyễn; có thể thắng nhẹ để tạo độ sánh vừa phải.",
    "Top 5 khu chợ đêm ăn uống nổi tiếng": "Gợi ý các điểm ăn tối - khuya quen thuộc như chợ Hồ Thị Kỷ, khu vực chợ Bến Thành và các tuyến phố ăn vặt lân cận."
};

const modalEl = document.getElementById("detailModal");
const detailModal = modalEl ? new bootstrap.Modal(modalEl) : null;

document.querySelectorAll(".product-card .btn-orange, .product-card .btn-outline-orange").forEach((btn) => {
    btn.addEventListener("click", function (e) {
        e.preventDefault();
        if (!detailModal) return;

        const card = this.closest(".product-card");
        const isNews = this.classList.contains("btn-outline-orange");
        const title = card.querySelector("h5").innerText.trim();
        const imgEl = card.querySelector("img");
        const imgSrc = imgEl ? imgEl.getAttribute("src") : "";
        const desc = card.querySelector("p:not(.price)").innerText.trim();

        document.getElementById("modalTitle").innerText = title;
        document.getElementById("modalImg").setAttribute("src", imgSrc);
        document.getElementById("modalDesc").innerText = desc;

        const controls = document.getElementById("productControls");
        const meta = document.getElementById("modalMeta");
        const extra = document.getElementById("modalExtra");

        if (isNews) {
            const dateEl = card.querySelector("small");
            meta.innerText = "Tin tức ẩm thực" + (dateEl ? " • " + dateEl.innerText.trim() : "");
            extra.innerText = newsDetails[title] || "";
            controls.classList.add("d-none");
        } else {
            const priceEl = card.querySelector(".price");
            meta.innerText = priceEl ? priceEl.innerText.trim() : "";
            extra.innerText = "";
            controls.classList.remove("d-none");
            document.getElementById("modalQty").value = 1;
            document.getElementById("modalMsg").innerText = "";
        }

        detailModal.show();
    });
});

function orderItem() {
    const qty = document.getElementById("modalQty").value;
    const title = document.getElementById("modalTitle").innerText;
    document.getElementById("modalMsg").innerText = 'Đã thêm ' + qty + ' phần "' + title + '" vào giỏ hàng!';
}