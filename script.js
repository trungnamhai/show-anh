// Lấy nút button
let btn__close = document.getElementById("close")
let btn__pre = document.getElementById("pre")
let btn__next = document.getElementById("next")
// Lấy ảnh
let img = document.querySelectorAll(".container img")
let bigImg = document.getElementById("bigImg")

// Lấy modal
let modal = document.querySelector(".modal")

btn__close.addEventListener("click", function(){
    modal.classList.remove("hien")
})

let currentIndex = 0;

img.forEach(function(oneImg, index){
    oneImg.addEventListener("click", function(){
        currentIndex = index;

        modal.classList.add("hien")
        bigImg.src = img[index].src

    })
})

btn__pre.addEventListener("click", function(){
    if(currentIndex > 0){
        bigImg.classList.add("change")
        
        setTimeout(function(){
        currentIndex--;
        bigImg.src = img[currentIndex].src
        bigImg.classList.remove("change")
    }, 400)
    }
})

    btn__next.addEventListener("click", function(){
    if(currentIndex < img.length-1){
        bigImg.classList.add("change")
    setTimeout(function(){
        currentIndex++;
        bigImg.src = img[currentIndex].src
        bigImg.classList.remove("change")
    }, 400)
    }
})

