const products = [
    {
        id: 1,
        name: "Single Couch",
        price: "$19.00",
        category: "premium",
        imgURL: "./assets/images/exam (1).jpg",
    },
    {
        id: 2,
        name: "Waiting bench",
        price: "$30.00",
        category: "deluxe",
        imgURL: "./assets/images/6cig8SQrk5-8622982_4.jpg",
    },
    {
        id: 3,
        name: "Relax Chair",
        price: "$17.00",
        category: "deluxe",
        imgURL: "./assets/images/9vdRJxUuH9-pierce-ward-bentwood-chair-1-xl.jpg",
    },
    {
        id: 4,
        name: "Single Stool",
        price: "$10.00",
        category: "semi-deluxe",
        imgURL: "./assets/images/sHMGnMgN9q-pierce-ward-swivel-vanity-stool-1-xl.jpg",
    },

]

const newName = document.getElementById("nameInp").value;
const newPrice = document.getElementById("priceInp").value;
const newCatergory = document.getElementById("categoryInp").value;
const submitBtn = document.getElementById("submitBtn");

const addProduct = () => {
    products.push({
        name : newName,
        price: newPrice,
        category: newCatergory,
        id: Date.now()
    })
 }

submitBtn.addEventListener("click",addProduct)

const productArea = document.getElementById("productArea").value += products.forEach((p) => {
    `
                    <div class="card" style="width: 18rem;">
                        <img src="${p.imgURL}" class="card-img-top" alt="..." id="imgURL">
                        <div class="card-body">
                            <h5 class="card-title" id="name">${p.name}</h5>
                            <p class="card-text">Price : ${p.price}</p>
                            <button href="#" class="btn btn-primary">add to favourites</button>
                        </div>
                    </div>
    `
    console.log(p);
})