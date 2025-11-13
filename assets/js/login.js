const login_username = document.getElementById("login__username");
const login_password = document.getElementById("login__password");
const mesaj = document.getElementById("mesaj");
const LOGIN_USERNAME = document.getElementById("loginUser");
const LOGIN_PASSWORD = document.getElementById("loginPassword");
const error = '<i class="fa-solid fa-circle-xmark"></i>';
const check_icon = "<span id='check'>&#10003;</span>";
const icon = '<i class="fa-solid fa-triangle-exclamation"></i>';
const login_form = document.getElementById("login");


function login(event) {
  event.preventDefault();

  const username = login_username.value.trim().toLowerCase();
  const password = login_password.value.trim().toLowerCase();

  const found_username = users.find(u => u.username === username);
  const found_password = users.find(u => u.password === password);

  if (!username) {
    controlMesaj(
      LOGIN_USERNAME,
      login_username,
      "Uyarı: Kullanıcı adı boş bırakılamaz!",
      "warning"
    )
  }

  else if (username.length < 2) {
    controlMesaj (
      LOGIN_USERNAME,
      login_username,
      "Uyarı: Kullanıcı adı en az 2 harften oluşmalıdır.",
      "warning",
    )
  }

  else if (users.length === 0 || !found_username && !found_password) {
    controlMesaj(
      LOGIN_USERNAME,
      login_username,
      "Uyarı: Kullanıcı adı bulunamadı, Lütfen Kayıt olun!",
      "warning",
    )
  }

  else if (!found_username && found_password) {
    controlMesaj(
      LOGIN_USERNAME,
      login_username,
      "Hata: Kullanıcı adı Yanlış",
      "error",
    )
  }

  if (!password) {
    controlMesaj(
      LOGIN_PASSWORD,
      login_password,
      "Uyarı: Şifre boş bırakılamaz!",
      "warning",
    )
  }

  else if (password.length < 2) {
    controlMesaj(
      LOGIN_PASSWORD,
      login_password,
      "Uyarı: Şifre en az 2 harften oluşmalıdır.",
      "warning"
    )
  }

  else if (users.length === 0 || !found_password && !found_username) {
    controlMesaj(
      LOGIN_PASSWORD,
      login_password,
      "Uyarı: Şifre bulunamadı, Lütfen Kayıt olun!",
      "warning",
    )
  }

  else if (!found_password && found_username) {
    controlMesaj(
      LOGIN_PASSWORD,
      login_password,
      "Hata: Şifre Yanlış",
      "error",
    )
  }

  for(let user of users) {
    if (user.username === username && user.password === password) {
      mesaj.innerHTML = "Giriş yapabilirsin" + check_icon;
      mesaj.classList.add("active");

      clearMesaj(
        LOGIN_USERNAME,
        login_username,
      )

      clearMesaj(
        LOGIN_PASSWORD,
        login_password,
      )

      login_form.reset();

      setTimeout(() => {
        if (found_username.username === "ahmetsvnk" && found_password.password === "123") {
          console.log(found_username, "giriş yaptı");
          window.location.href = "https://facebook.com/ahmetsvnk";
        }
        else {
          console.log(found_username, "giriş yaptı");
        }
        mesaj.classList.remove("active");
      }, 1000);
      break;
    }
  }

  login_username.addEventListener("input", () => {
    if (login_username.value.trim().length >= 2) {
      clearMesaj(
        LOGIN_USERNAME,
        login_username,
      )
    }
  })

  login_password.addEventListener("input", () => {
    if (login_password.value.trim().length >= 2) {
      clearMesaj(
        LOGIN_PASSWORD,
        login_password,
      )
    }
  })
}

function controlMesaj(element, input, message, type) {
  const iconType = type === "error" ? error : icon;
  element.innerHTML = iconType + message;

  [element, input].forEach((remove) => {
    remove.classList.remove("warning", "error");
    remove.classList.add(type);
  })
}

function clearMesaj(element, input) {
  [element, input].forEach((kaldır) => {
    kaldır.classList.remove("warning", "error");
    kaldır.innerHTML = "";
  })
}
