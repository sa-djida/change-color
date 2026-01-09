 const button= document.querySelector("#btn" )
 const box= document.querySelector("#div" )
let letters = '0123456789ABCDEF'
  let color = '#'
let i

button.addEventListener("click" , function() 
 {
  let ccolor = ""
    for (var i = 0; i < 6; i++) {
       ccolor += letters[Math.floor(Math.random() * 16)]
    
    
  }
  box.style.backgroundColor = color + ccolor
 console.log(color)
 console.log(ccolor)

})

