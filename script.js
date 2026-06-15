let a = document.getElementsByTagName("button")
let move = 0
let dir = 1
a[0].addEventListener("mouseover", function () {
    move = move + (100 * dir);
    a[0].style.marginLeft = move + "px"
    dir = dir * -1

})