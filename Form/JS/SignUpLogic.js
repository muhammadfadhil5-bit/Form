const form = document.getElementById('signupForm');

form.addEventListener('submit', async function (event) {
    event.preventDefault();

    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const konfirmasi = document.getElementById('konfirmasi').value.trim();
    const alamat = document.getElementById('alamat_lengkap').value.trim();
    const tempat_lahir = document.getElementById('tempat_lahir').value.trim();
    const tanggal_lahir = document.getElementById('tanggal_lahir').value.trim();
    
    if (!nama,!email || !password || !konfirmasi || !alamat || !tempat_lahir || !tanggal_lahir) {
        alert('Harap isi semua biodata anda !')
        return;
    }

    if (password !== konfirmasi) {
        alert('Password dan konfirmasi password tidak cocok!');
        return;
    }

    const hashedPassword =await hashPassword(password);

    const userData = {
        nama: nama,
        email: email,
        password: hashedPassword,
        alamat: alamat,
        tempat_lahir: tempat_lahir,
        tanggal_lahir: tanggal_lahir,
        isLogged: false
    };

    localStorage.setItem('user', JSON.stringify(userData))

    alert('Akun Anda berhasil dibuat!');

    form.reset();

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);

    async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}
}
);
