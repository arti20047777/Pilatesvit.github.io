const burger = document.querySelector(".burger");
const header = document.querySelector(".header__ul");

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    header.classList.toggle('active');
});


header.addEventListener('click',function(event){
    if (event.target.classList.contains("header__link")) {
      burger.classList.remove("active");
      header.classList.remove("active");
    }
});