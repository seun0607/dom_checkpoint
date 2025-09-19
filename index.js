//basket card// 
const inc = document.getElementById('increase')
inc.addEventListener ('click', ()=>{
    quantity.textContent = parseInt(quantity.textContent) + 1
})


const dec = document.getElementById('decrease')
const quantity = document.getElementById('quantity')
dec.addEventListener('click', ()=> {
   if(quantity.textContent > 0)
        quantity.textContent = parseInt(quantity.textContent) - 1  
        
    
})


const trash = document.getElementById('trash');
const card = document.getElementById('card');

trash.addEventListener('click', () => {
    card.style.display = 'none';
    if(card.style.display === 'none'){
       parseInt(total.textContent) - parseInt(basketPrice)
    }
    
})

const heart = document.getElementById('heart')
heart.addEventListener('click', ()=> {
    if (heart.style.color === "red") {
    heart.style.color = "black";
  } else {
    heart.style.color = "red";
  }


})


//socks card//

const inc2 = document.getElementById('increase2')
inc2.addEventListener('click', ()=> {
    quantity2.textContent = parseInt(quantity2.textContent) + 1
})

const dec2 = document.getElementById('decrease2')
const quantity2 = document.getElementById('quantity2')
dec2.addEventListener('click', ()=> {
      if(quantity2.textContent > 0)
        quantity2.textContent = parseInt(quantity2.textContent) - 1  
        

})

const trash2 = document.getElementById('trash2')
const card2 = document.getElementById('card2')
trash2.addEventListener('click', ()=> {
    card2.style.display = 'none';
    
})

const heart2 = document.getElementById('heart2')
heart2.addEventListener('click', ()=> {
    if (heart2.style.color === "red") {
    heart2.style.color = "black";
  } else {
    heart2.style.color = "red";
  }


})

//BAG CARD//

const inc3 = document.getElementById('increase3')
inc3.addEventListener('click', ()=> {
    quantity3.textContent = parseInt(quantity3.textContent) + 1
    
})

const dec3 = document.getElementById('decrease3')
const quantity3 = document.getElementById('quantity3')
dec3.addEventListener('click', ()=> {
      if(quantity3.textContent > 0)
        quantity3.textContent = parseInt(quantity3.textContent) - 1  
        

})

const trash3 = document.getElementById('trash3')
const card3 = document.getElementById('card3')
trash3.addEventListener('click', ()=> {
    card3.style.display = 'none';
    
})

const heart3 = document.getElementById('heart3')
heart3.addEventListener('click', ()=> {
    if (heart3.style.color === "red") {
    heart3.style.color = "black";
  } else {
    heart3.style.color = "red";
  }


})


//total price//

const bp = document.getElementById('basketPrice')



// const total = document.getElementById('total')
// total.textContent = parseInt(total.textContent) + parseInt(basketPrice.textContent) + parseInt(socksPrice.textContent) + parseInt(bagPrice.textContent)








