function getProducts(){
return JSON.parse(localStorage.getItem("products")) || [];
}

function saveProducts(products){
localStorage.setItem("products",JSON.stringify(products));
}

function addProduct(){

let name=document.getElementById("name").value;
let desc=document.getElementById("desc").value;
let price=document.getElementById("price").value;
let image=document.getElementById("image").files[0];

let reader=new FileReader();

reader.onload=function(){

let products=getProducts();

products.push({
name:name,
desc:desc,
price:price,
image:reader.result
});

saveProducts(products);

alert("Product Added");

window.location="index.html";

}

reader.readAsDataURL(image);

}

function loadProducts(){

let gallery=document.getElementById("gallery");

if(!gallery) return;

gallery.innerHTML="";

let products=getProducts();

products.forEach((p,i)=>{

gallery.innerHTML+=`

<div class="card">

<img src="${p.image}">

<h3>${p.name}</h3>

<p>${p.desc}</p>

<p class="price">₹ ${p.price}</p>

<button class="delete" onclick="deleteProduct(${i})">Delete</button>

</div>

`;

});

}

function deleteProduct(i){

let products=getProducts();

products.splice(i,1);

saveProducts(products);

loadProducts();

}

function searchProduct(){

let input=document.getElementById("search").value.toLowerCase();

let cards=document.querySelectorAll(".card");

cards.forEach(card=>{

let text=card.innerText.toLowerCase();

card.style.display=text.includes(input) ? "block":"none";

});

}

loadProducts();