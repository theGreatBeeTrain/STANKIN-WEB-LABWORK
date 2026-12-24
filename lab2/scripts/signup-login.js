
const pageBody = document.querySelector("body");
const popupSignup = document.querySelector(".popup_type_signup");
const popupLogin = document.querySelector(".popup_type_login");
const signupButtons = document.querySelectorAll(".signup-button");
const loginButtons = document.querySelectorAll(".login-button");
const signupButtonConfirm = popupSignup.querySelector('.signup-button-confirm');
const loginButtonConfirm = popupLogin.querySelector('.login-button-confirm');

import * as PC from "./popup_controls.js";
import { getSHA256Hash } from "./hash.js";

// Проверка на существование юзера
async function userCheck(checkType, param) {
  let r;
  console.log(param);
  await fetch(`http://127.0.0.1:3000/api/users/${checkType}/${param}`, {
    method: 'GET',
    headers: { 'Content-type': 'application/json; charset=UTF-8' }
  })
  .then((response) => response.json())
  .then((users) => {
    r = users.length;
    console.log(r);
  });
  return r;
};

// Отправить запрос на созддание юзера
async function createUser(email, pass, name, gender, role) {
  let r = 0;
  await fetch(`http://127.0.0.1:3000/api/users`, {
    method: 'POST',
    headers: { 'Content-type': 'application/json; charset=UTF-8' },
    body: JSON.stringify({
      "email":email,
      "pass":pass,
      "gender":gender,
      "name":name,
      "role":"user",
    })
  })
  .then((response) => response.json())
  .then((data) => {
    r = data.length;
  });
  return r;
};



// Основные Скрипты

PC.createPopupOpeners(signupButtons, popupSignup);
PC.createPopupOpeners(loginButtons, popupLogin);

PC.createPopupClosers(popupSignup);
PC.createPopupClosers(popupLogin);

// Регистрация
signupButtonConfirm.addEventListener("click", (evt) => {
    evt.preventDefault();
    const allInputs = popupSignup.querySelectorAll('.popup__input');
    const inputPassword = popupSignup.querySelector('.popup__input_type_password');
    const inputPasswordRepeat = popupSignup.querySelector('.popup__input_type_password-repeat');

    let isValid = true;
    allInputs.forEach((inpt) => {isValid = (isValid && inpt.validity.valid)});
    //console.log(isValid);
    if (!isValid) {
      alert("Неправильная форма!");
      return;
    }
    if (inputPassword.value != inputPasswordRepeat.value) {
      alert('Пароли должны совпадать!');
      return;
    } 
    const inputEmail = popupSignup.querySelector('.popup__input_type_email');
    const inputName = popupSignup.querySelector('.popup__input_type_nickname');
    const inputGender = popupSignup.querySelector('.popup__input_type_gender');
    userCheck("email", inputEmail.value)
    .then((result1) => {
    if (result1) {
      alert('Эта почта уже зарегистрирована!');
      return;
    }
    userCheck("name", inputName.value)
    .then((result2) => {
    if (result2) {
      alert('Пользователь с этим именем уже существует!');
      return;
    }
    
    console.log("Всё ништяк, создаём пользователя...");
    getSHA256Hash(inputPassword.value).then((pwHashed) => {
      createUser(
        inputEmail.value,
        pwHashed,
        inputName.value,
        inputGender.value,
        "user"
      )
      .then(() => {
        alert("Пользователь успешно создан!");
        PC.closePopup(popupSignup);
      })
      .catch((err) => {
        console.log(err);
        alert("Пользователь успешно создан!");
        PC.closePopup(popupSignup);
      });
    });
    })
    .catch((err) => {console.log("Произошла", err)})
    });

;});

loginButtonConfirm.addEventListener("click", (evt) => {
    evt.preventDefault();
    console.log("hellooooo");
    const allInputs = popupLogin.querySelectorAll('.popup__input');
    const inputEmail = popupLogin.querySelector('.popup__input_type_email');
    const inputPassword = popupLogin.querySelector('.popup__input_type_password');
    let isValid = true;
    allInputs.forEach((inpt) => {
        isValid = (isValid && inpt.validity.valid);
    });
    if (!isValid) {
      alert("Неправильная форма!");
      return;
    }

    userCheck("email", inputEmail.value)
    .then((result1) => {
      console.log(result1);
      if (!result1) {
        alert(`Пользователя с логином "${inputEmail.value}" не cуществует!`);
        return;
      };
        console.log('test');
        getSHA256Hash(inputPassword.value)
        .then((passwordHash) => {
            const b1 = inputEmail.value.toString() + "/hash/" + passwordHash;
            console.log(b1);
            userCheck("email", b1)
            .then((result2) => {
              console.log(result2);
                if (!result2) {
                    alert(`Неверный пароль!`);
                    return;
                }
                else
                  alert(`Успешный вход!`);
            });
        });

    })
    

  
});