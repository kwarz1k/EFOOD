const menu = [
    {name: "Cheeseburger With Salad", price: "$18.00", button: "Add to Cart", img: "./photo/burger1.png"},
    {name: "Beef Burger", price: "$15.00", button: "Add to Cart", img: "./photo/burger2.png"},
    {name: "Royel Cheeseburger", price: "$16.00", button: "Add to Cart", img: "./photo/burger3.png"},
    {name: "Black Gambugrer ", price: "$14.00", button: "Add to Cart", img: "./photo/burger4.png"},
    {name: "Chicken Burger", price: "$15.00", button: "Add to Cart", img: "./photo/burger5.png"},
];

const menuDiv = document.getElementById('list');
menuDiv.innerHTML = menu.map(
    item => `<div class="dela">
                <img src="${item.img}">
                <p>${item.name}</p>
                <p>${item.price}</p>
                <button class="sperma1">${item.button}</button>
            </div>`,
    ).join('');