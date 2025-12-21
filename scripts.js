const list = document.querySelector("ul");
const buttonShowAll = document.querySelector(".show-all");
const buttonDiscountAll = document.querySelector(".discount-all");
const buttonSumAll = document.querySelector(".button-sum-all");
const buttonFilter = document.querySelector(".button-filter");

function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
function showAll(productsArray) {
  let myLi = "";
  productsArray.forEach((product) => {
    myLi += `
    <li>
        <img src="${product.src}" alt="${product.name}" />
        <p>${product.name}</p>
        <p class="item-price">R$ ${formatCurrency(product.price)}</p>
      </li>
    `;
  });
  list.innerHTML = myLi;
}

function discountAll() {
  const newPrices = menuOptions.map((product) => ({
    ...product, // spread operator, copy all properties of product
    price: product.price * 0.9,
  }));
  showAll(newPrices);
}

function sumAllItens() {
  const total = menuOptions.reduce(
    (acumulator, atual) => acumulator + atual.price,
    0
  );
  list.innerHTML = `
  <li><p>
  O valor total dos laches é de R$ ${formatCurrency(total)}</p></li>`;
}

function filterItems() {
  const filterVegan = menuOptions.filter((product) => product.vegan);
  showAll(filterVegan);
}

buttonShowAll.addEventListener("click", () => showAll(menuOptions));
buttonDiscountAll.addEventListener("click", discountAll);
buttonSumAll.addEventListener("click", sumAllItens);
buttonFilter.addEventListener("click", filterItems);
