var popupoverlay = document.querySelector(".popup")
var popupbox = document.querySelector(".popup-display")
var addpopupbtn = document.getElementById("add-popup-btn")

addpopupbtn.addEventListener("click", function()
{
    popupoverlay.style.display="block"
    popupbox.style.display="block"
}) 

var cancelquote = document.getElementById("cancel-quote")

cancelquote.addEventListener("click",function(event)
{
    event.preventDefault();
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})

var container = document.querySelector(".container")
var addquote = document.getElementById("add-quote")
var title = document.getElementById("title-input")
var author = document.getElementById("author-input")
var quotes = document.getElementById("quote-input")
// var deletebutton = document.querySelector(".del-btn")

// deletebutton.addEventListener("click", function(event)
// {
//     event.target.closest('div').remove();
// })

addquote.addEventListener("click", function(event)
{
    event.preventDefault();
    var div = document.createElement("div")
    div.setAttribute("class","quotes-container")
    div.innerHTML=`<h2>${title.value}</h2><h5>${author.value}</h5><p>${quotes.value}</p><button onclick='deletebutton(event)'>Delete</button>`
    container.append(div)

    title.value=''
    author.value=''
    quotes.value=''

    popupoverlay.style.display="none"
    popupbox.style.display="none"
})

function deletebutton(event)
{
    event.target.closest('div').remove();
}

