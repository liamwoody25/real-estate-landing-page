const imageTrack = document.querySelector('.listing-track')
const imageCarousel = document.querySelector('.listing-cards')
const nextBtn = document.querySelector('.right-arrow');
const previousBtn = document.querySelector('.left-arrow')
const burgerToggle = document.querySelector('.ham-burger')





// this function is to make the cards slide forward
function moveToNextImage(){
  imageTrack.style.transform = `translateX(-11%)`
}

// this function is to make the image cards slide back to the previous card image
function moveToLastImage() {
  imageTrack.style.transform = `translateX(0%)`
}


// this event listner listens for the right arrow button when it is being clicked on
nextBtn.addEventListener('click', function(){
  moveToNextImage()
})


// this event listner listens for the left arrow button when it is being clicked on 
previousBtn.addEventListener('click', function(){
  moveToLastImage()
})

burgerToggle.addEventListener('click', function(){
  if (burgerToggle.classList.toggle('active')){
    
  }
})