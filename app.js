const products = 
[
{
    name: "Gaming Headphones",
    price: "Rs 4,999",
    img: "https://i.ibb.co/N85C3RP/boost-echo-rgb-gaming-headset-price-in-pakistan-2-19643-0-050224030632891.webp"
  },
  {
    name: "Smart Watch",
    price: "Rs 2,999",
    img: "https://i.ibb.co/JRgq3XmZ/images.jpg"
  },
  {
    name: "Sports Shoes",
    price: "Rs 3,499",
    img: "https://i.ibb.co/zhxdyJvD/image.jpg"
  },
  {
    name: "Jersy",
    price: "Rs 1,999",
    img: "https://i.ibb.co/S7r07Lg5/images-1.jpg"
  }
];


const container = document.getElementById("productContainer");

products.forEach((item) => {
  container.innerHTML += `
    <div class="card">
      <img src="${item.img}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p class="price">${item.price}</p>
      <a href="#" class="btn">Buy Now</a>
    </div>
  `;
});
