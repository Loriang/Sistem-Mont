// MENU
function toggleMenu(){
  document.getElementById("menu").classList.toggle("active");
}

// TELEFON
function callPhone(){
  window.location.href = "tel:+38344202934";
}

// FILTER
function filterProjects(type){
  let cards = document.querySelectorAll(".card");

  cards.forEach(card=>{
    if(type === "all"){
      card.style.display = "block";
    } else {
      card.style.display = card.classList.contains(type) ? "block" : "none";
    }
  });
}

// MODAL IMAGE
function openModal(img){
  document.getElementById("modal").style.display = "flex";
  document.getElementById("modal-img").src = img.src;
}

function closeModal(){
  document.getElementById("modal").style.display = "none";
}

// SCROLL ANIMATION
window.addEventListener("scroll", ()=>{
  document.querySelectorAll(".fade").forEach(el=>{
    let top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      el.classList.add("show");
    }
  });
});