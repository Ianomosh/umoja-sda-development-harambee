`use strict`;

let usersName = document.querySelector(`.name`).textContent = `Vienna`
const newbody = document.querySelector(`body`)
const colorchangeEl = document.querySelector(`.colorchange`)

let isMaroon = false
colorchangeEl.addEventListener(`click`, function(){
  // console.log(`background color changed`)  
  
  if(isMaroon){
   newbody.style.backgroundColor = `#ffffff`
   isMaroon = false          //this is white

  }else{
    newbody.style.backgroundColor = `#800000`
    isMaroon = true         //this is maroon    
    
  }

})