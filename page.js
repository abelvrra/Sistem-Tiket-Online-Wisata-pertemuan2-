// LOGIN FUNCTION
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.querySelector("input[type='email']").value;
  const password = document.querySelector("input[type='password']").value;

  const userData = JSON.parse(localStorage.getItem("akun"));

  if(!userData){
    alert("Akun belum terdaftar!");
    return;
  }

  if(email === userData.email && password === userData.password){
    localStorage.setItem("user", email);
    alert("Login berhasil!");
    window.location.href = "dashboardpage.html";
  } else {
    alert("Email atau password salah!");
  }
});

// REGISTER FUNCTION
const registerForm = document.getElementById("registerForm");
if(registerForm && window.location.pathname.includes("register")){
  registerForm.addEventListener("submit", function(e){
    e.preventDefault();

    const nama = document.querySelector("input[type='text']").value;
    const email = document.querySelector("input[type='email']").value;
    const password = document.querySelector("input[type='password']").value;

    if(nama === "" || email === "" || password === ""){
      alert("Semua data harus diisi!");
      return;
    }

    // simpan akun
    const akun = { nama, email, password };
    localStorage.setItem("akun", JSON.stringify(akun));

    // auto login
    localStorage.setItem("user", email);
    alert("Registrasi berhasil!");
    window.location.href = "sukses_registerpage.html";
  });
}

// BELI TIKET FUNCTION
function beliTiket(nama) {
  let tiket = JSON.parse(localStorage.getItem("tiket")) || [];

  tiket.push({
    nama: nama,
    tanggal: new Date().toLocaleDateString()
  });

  localStorage.setItem("tiket", JSON.stringify(tiket));
  alert("Tiket " + nama + " berhasil dibeli!");
}

// CEK LOGIN (PROTEKSI DASHBOARD)
if(window.location.pathname.includes("dashboard")){
  const user = localStorage.getItem("user");

  if(!user){
    alert("Silakan login terlebih dahulu!");
    window.location.href = "loginpage.html";
  }
}