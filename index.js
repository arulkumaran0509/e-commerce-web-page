//reg page js//
window.onload = function() {
    document.getElementById('regForm').addEventListener('submit',function(event){
    event.preventDefault();
    const username=document.getElementById('username').value;
    const email=document.getElementById('email').value;
    const phone=document.getElementById('phone').value;
    const address=document.getElementById('address').value;
    const password=document.getElementById('password').value;


    localStorage.setItem('registeredUser',username);
    localStorage.setItem('registeredmail',email);
    localStorage.setItem('registeredNo:',phone);
    localStorage.setItem('registeredAddress',address);
    localStorage.setItem('registerPassword',password);
    window.location.href="login.html"
    });
}

//login page js//
    document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const enteredUsername = document.getElementById('email').value;
    const registeredUsername = localStorage.getItem('registeredmail');
    const enteredPassword=document.getElementById('password').value;
    const registeredPassword=localStorage.getItem('registerPassword');
// == ===
    if (enteredUsername === registeredUsername && enteredPassword===registeredPassword) {
         window.location.href = 'category.html';
    } else {
        alert(' error ');
    }
});

//search bar product//
function searchProducts() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let cards = document.querySelectorAll(".product-card");

  cards.forEach(card => {
    let title = card.querySelector("h3, h4").innerText.toLowerCase();
    if (title.includes(input)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

