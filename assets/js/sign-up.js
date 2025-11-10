var users = [
  {
    username: "ahmetsvnk",
    password: "123",
  },
];

const signup_username = document.getElementById("signup__username");
const signup_password = document.getElementById("signup__password");
const SIGNUP_USERNAME = document.getElementById("signupUsername");
const SIGNUP_PASSWORD = document.getElementById("signupPassword");
const signup_form = document.getElementById("sign-up");

function signUp(event) {
  event.preventDefault();

  const username = signup_username.value.trim().toLowerCase();
  const password = signup_password.value.trim().toLowerCase();

  if (!username) {
    controlMesaj(
      SIGNUP_USERNAME,
      signup_username,
      "Uyarı: Kullanıcı adı boş bırakılamaz!",
      "warning",
    )
  }

  else if (signup_username.value.trim().length < 2) {
    controlMesaj(
      SIGNUP_USERNAME,
      signup_username,
      "Uyarı: Kullanıcı adı en az 2 harften oluşmalıdır.",
      "warning",
    )
  }

  if (!password) {
    controlMesaj(
      SIGNUP_PASSWORD,
      signup_password,
      "Uyarı: Şifre boş bırakılamaz!",
      "warning",
    )
  }

  else if (signup_password.value.trim().length < 2) {
    controlMesaj(
      SIGNUP_PASSWORD,
      signup_password,
      "Uyarı: Şifre en az 2 harften oluşmalıdır.",
      "warning",
    )
  }

  else {
    const same_users = users.some(u => u.username === username || u.password === password);
    if (username.length >= 2 && password.length >= 2 && !same_users) {
      users.push({
        username: username,
        password: password,
      })

      console.log("Kayıt Oluşturuldu", users);
      signup_form.reset();
    }

    else {
      signup_username.value = "";
      signup_password.value = "";

      console.log("Daha önce Kayıt edilmiş");
    }
  }

  signup_username.addEventListener("input", () => {
    if (signup_username.value.trim().length >= 2) {
      clearMesaj(
        SIGNUP_USERNAME,
        signup_username,
      )
    }
  })

  signup_password.addEventListener("input", () => {
    if (signup_password.value.trim().length >= 2) {
      clearMesaj(
        SIGNUP_PASSWORD,
        signup_password,
      )
    }
  })
}
