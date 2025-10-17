document.addEventListener("DOMContentLoaded", function () {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser || storedUser.isLogged === false) {
        alert("Silakan login terlebih dahulu!");
        window.location.href = "index.html";
        return;
    }

    document.getElementById('nama').textContent = storedUser.nama || "-";
    document.getElementById('alamat').textContent = storedUser.alamat || "-";
    document.getElementById('tempat_lahir').textContent = storedUser.tempat_lahir || "-";
    document.getElementById('tanggal_lahir').textContent = storedUser.tanggal_lahir || "-";


    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            storedUser.isLogged = false;
            localStorage.setItem("user", JSON.stringify(storedUser));
            alert("Anda telah logout!");
            window.location.href = "index.html";
            return;
        });
    }
});
