const list = document.getElementById('albumsList');
let offset = 0;
const step = 300; 

document.getElementById('next').addEventListener("click",  () => {
  offset -= step;
  list.style.transform = `translateX(${offset}px)`;
});

document.getElementById('prev').onclick = () => {
  if (offset < 0) offset += step;
  list.style.transform = `translateX(${offset}px)`;
};


const form=document.getElementById("musicForm");
if(form){
 form.addEventListener("submit",function(e){
e.preventDefault();

const email=form.querySelector("input[type=`email`]").value;
const phone=form.querySelector("input[type=`tel`]").value;

if(!email.includes("@")){
    alert("Ошибка email");
    return;
}
if (phone.length<10){
    alert("Ошибка :такого телефона не существует!")
    return;
}
let inputField = document.getElementById("input");
   if (inputField.value === "") { alert("Поле ввода не должно быть пустым"); }
  let emailField = document.getElementById("email");
 let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; if (!emailPattern.test(emailField.value)) { alert("Некорректный email-адрес"); }

alert("Заявка отправлена!");
form.reset();
    });
}

 

