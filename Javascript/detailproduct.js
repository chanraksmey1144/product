const urlParam = new URLSearchParams(window.location.search);
const Product_id = parseInt(urlParam.get("id"));
const categories = urlParam.get("categories");
let result = "";

console.log("Params:", urlParam);
console.log("Product ID:", Product_id);
console.log("Category:", categories);

fetch("../Product.json")
  .then(res => res.json())
  .then(data => {
    const Products = data[categories];
    const search = Products.find(p => p.id === Product_id);

    console.log("Products:", Products);
    console.log("Selected Product:", search);

    if (search) {
      result = `
      <div class="col-lg-6 d-flex justify-content-center align-items-center ">
        <div class="row">
          <div class="col-lg-6 justify-align-center mx-auto">
            <img src="/${search.image}" class="w-100 h-100" style="border-radius:20px; border:2px solid black; ">
          </div>  
          </div> 
          </div>  
          <div class="col-lg-6 d-block">
            <h3>Title: ${search.title}</h3>
            <h3>Price: ${search.Price}$</h3>
           
            <br>
            <button type="button" class="btn btn-primary" id="decrease">-</button>
            <span id="quantity">0</span>
            <button type="button" class="btn btn-primary" id="increase">+</button>
            <br><br>
            <h3>Total: <span id="total">0</span>$</h3>
            <button type="button" class="btn btn-danger" id="Pay"><a href="#confirmPayment">Pay now</a></button>
            <div id="totalsTable" class="mt-4"></div>
            <div id="QR" class="mt-3 text-center"></div>  
      </div>
      `;
      document.getElementById("detailproduct").innerHTML = result;
      let quantity=0;
      const price=parseFloat(search.Price);
      const qtySpan=document.getElementById("quantity");
      const totalSpan=document.getElementById("total");

      // Helper function to update totals table elsewhere
      function updateTotalsTable() {
        const totalsTable=document.getElementById("totalsTable");
        if (quantity === 0) {
          totalsTable.innerHTML= '';
          return;
        }

      }
      // Increase button
      document.getElementById("increase").addEventListener("click",()=>{
        quantity++;
        qtySpan.textContent=quantity;
        totalSpan.textContent=(quantity*price).toFixed(2);
        updateTotalsTable();
      });

      // Decrease button
      document.getElementById("decrease").addEventListener("click",()=>{
        if (quantity>0)quantity--;
        qtySpan.textContent=quantity;
        totalSpan.textContent=(quantity*price).toFixed(2);
        updateTotalsTable();
      });

      // Initialize totals table
      updateTotalsTable();
      // Pay button
    document.getElementById("Pay").addEventListener("click", () => {
      const orderData = {
         title: search.title,
         image: search.image,
         price: price,
         quantity: quantity,
         total: (quantity * price).toFixed(2)
  };

  // Save order data to localStorage
  localStorage.setItem("orderData", JSON.stringify(orderData));

  // Redirect to payment page
  window.location.href = "payment.html";

});


    }
  })
  .catch(error => {
    console.error(error);
  });
