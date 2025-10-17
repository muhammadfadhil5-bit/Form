// Jalankan setelah seluruh dokumen siap
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("LoginForm");

    // 🟢 Tambahkan async agar bisa pakai await di dalamnya
    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        // Ambil nilai dari input form
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        // Ambil data user dari localStorage
        const storedUser = JSON.parse(localStorage.getItem("user"));

        // Jika user belum pernah daftar
        if (!storedUser) {
            alert("Akun belum terdaftar!");
            return;
        }

        // Cek apakah email cocok
        if (email !== storedUser.email) {
            alert("Email tidak ditemukan!");
            return;
        }

        // 🔹 Hash password yang dimasukkan saat login
        const inputHash = await hashPassword(password);

        // 🔹 Bandingkan hash input dengan hash yang tersimpan di localStorage
        if (storedUser.password === inputHash) {
            storedUser.isLogged = true;
            localStorage.setItem("user", JSON.stringify(storedUser));

            alert("Login berhasil!");
            window.location.href = "home.html";
        } else {
            alert("Kata sandi salah!");
        }
    });
});

// 🔐 Fungsi untuk hash password menggunakan SHA-256
async function hashPassword(password) {
    const encoder = new TextEncoder(); // ubah string ke format byte
    const data = encoder.encode(password); // encode password jadi byte array
    const hashBuffer = await crypto.subtle.digest("SHA-256", data); // hasil hash binary
    const hashArray = Array.from(new Uint8Array(hashBuffer)); // ubah ke array angka
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, "0")).join(""); // ubah ke format heksadesimal
    return hashHex; // hasil akhir string hash
}