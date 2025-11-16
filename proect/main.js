

// let obb = document.querySelector('.parent')

// let cart = [];

// function div1(pro) {
//     return `
//     <div class="mini">
//       <div class="img">
//        <img class="img1" src="${pro.image}" alt="">
//        <button class="cart-btn">${pro.btn}</button>
//        <p class="txt">${pro.text}</p>
//        <p class="txt1">${pro.textP}</p>
//        </div>
//     </div>
//     `
// }



// function div2(bot) {
//    let items = [ ]
//    bot.map((pro)=>{
//     items.push(div1(pro))
//    })
//    obb.innerHTML= items.join('')
// }
// div2(Allobb)

const obb = document.querySelector('.parent');
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function div1(pro) {
  return `
    <div class="mini">
      <div class="img">
        <img class="img1" src="${pro.image}" alt="${pro.text}">
        <button class="cart-btn">${pro.btn}</button>
        <p class="txt">${pro.text}</p>
        <p class="txt1">${pro.textP}</p>
      </div>
    </div>
  `;
}

function div2(bot) {
  obb.innerHTML = bot.map(div1).join('');
}
div2(Allobb);

// 🟢 Добавляем в корзину при клике на картинку
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('img1')) {
    const img = e.target.src;
    const name = e.target.parentElement.querySelector('.txt').textContent;
    const price = e.target.parentElement.querySelector('.txt1').textContent;

    const product = { image: img, text: name, textP: price };
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));

    alert(`${name} добавлен(а) в корзину 🛒`);
  }
});


