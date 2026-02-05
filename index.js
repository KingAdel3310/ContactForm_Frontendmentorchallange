const contactForm = document.getElementById("main-form");
const submit = document.getElementById("submit-form");
const success = document.querySelector("div.success");

const firstNameCont = document.querySelector("div.first-name");
const lastNameCont = document.querySelector("div.last-name");
const emailCont = document.querySelector("div.email");
const queryTypeConst = document.querySelector("div.query-type");
const messageConst = document.querySelector("div.message");
const contactConsentConst = document.querySelector(
  "div.contact-consent-container",
);

submit.addEventListener("click", (event) => {
  let validFields = [];
  const contactFormData = new FormData(contactForm);
  for (const ele of contactFormData) {
    const key = ele[0];
    const value = ele[1];
    if (key == "first-name") {
      if (!value) {
        firstNameCont.classList.add("error");
      } else {
        firstNameCont.classList.remove("error");
        validFields.push(key);
      }
    }
    if (key == "last-name") {
      if (!value) {
        lastNameCont.classList.add("error");
      } else {
        lastNameCont.classList.remove("error");
        validFields.push(key);
      }
    }
    if (key == "email") {
      if (
        !value ||
        !value.match("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$")
      ) {
        emailCont.classList.add("error");
      } else {
        emailCont.classList.remove("error");
        validFields.push(key);
      }
    }
    if (key == "query-type") {
      queryTypeConst.classList.remove("errror");
      validFields.push(key);
    }
    if (key == "message") {
      if (!value) {
        messageConst.classList.add("error");
      } else {
        messageConst.classList.remove("error");
        validFields.push(key);
      }
    }
    if (key == "contact-consent") {
      contactConsentConst.classList.remove("error");
      validFields.push(key);
    }
  }

  if (!validFields.find((val) => val == "query-type")) {
    queryTypeCont.classList.add("error");
  }
  if (!validFields.find((val) => val == "contact-consent")) {
    contactConsentCont.classList.add("error");
  }

  if (validFields.length == 6) {
    window.scroll({
      top: 0,
      behavior: "smooth",
    });

    setTimeout(() => {
      success.classList.add("submitted");
    }, 300);
    setTimeout(() => {
      success.classList.remove("submitted");
    }, 5000);
  }
});
