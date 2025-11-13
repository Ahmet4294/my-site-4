function openTab(event, names) {
  const link = document.querySelectorAll(".buttons__link");
  const property = document.querySelectorAll(".property");

  for (let i = 0; i < property.length; i++) {
    property[i].style.display = "none";
  }

  for (let i = 0; i < link.length; i++)  {
    link[i].classList.remove("active");
  }

  document.getElementById(names).style.display = "block";
  document.getElementById(names).classList.add("active");
  event.currentTarget.classList.add("active");

  clearMesaj(
    SIGNUP_USERNAME,
    signup_username,
  )

  clearMesaj(
    SIGNUP_PASSWORD,
    signup_password,
  )

  clearMesaj(
    LOGIN_USERNAME,
    login_username,
  )

  clearMesaj(
    LOGIN_PASSWORD,
    login_password,
  )

  signup_form.reset();
  login_form.reset();
}
