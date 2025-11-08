let result="";
let resultT_shirt="";
let resultJeans ="";
let   resultShoes="";
fetch("Product.json")
.then(res=>res.json())
.then(data=>{
    data.Products.forEach((value=>{
        result+=`
         <div class="col-lg-3 col-md-4 col-sm-6 col-12 mt-4" onclick="window.location.href='/page/detailproduct.html?id=${value.id}&categories=Products'">
           <div class="card">

                <img src="${value.image}" alt="${value.name}" class="card-img-top">
               
                <div class="card-body bg-secondary">
                    <h4 class="card-title">${value.Price} $</h4>
                    <p class="card-text">${value.title}</p>
                    <a href="/page/detailproduct.html?id=${value.id}" class="btn btn-primary">Buy now</a>
                </div>
                  </div>
         </div>

        `
    }));
    data.T_shirt.forEach((value=>{
        resultT_shirt +=`
        <div class="col-lg-3 mt-4  col-md-4 col-sm-6 col-12" onclick="window.location.href='/page/detailproduct.html?id=${value.id}&categories=T_shirt'">
           <div class="card">

                <img src="${value.image}" alt="${value.name}" class="card-img-top bg-secondary">
                
                <div class="card-body bg-secondary">
                    <h4 class="card-title">${value.Price} $</h4>
                    <p class="card-text">${value.title}</p>
                    <a href="/page/detailprodcut.html?id=${value.id}" class="btn btn-primary">Buy now</a>
                </div>
             </div>
         </div>

        `
    
    }));
     data.Jeans.forEach((value=>{
        resultJeans +=`
        <div class="col-lg-3 mt-4  col-md-4 col-sm-6 col-12" onclick="window.location.href='/page/detailproduct.html?id=${value.id}&categories=Jeans'">
           <div class="card">

                <img src="${value.image}" alt="${value.name}" class="card-img-top">
                <div class="card-body">
                    <h4 class="card-title">${value.Price} $</h4>
                    <p class="card-text">${value.title}</p>
                    <a href="/page/detailprodcut.html?id=${value.id}" class="btn btn-primary">Buy now</a>
                </div>
            </div>
         </div>

        `
    
    }));
    data.Shoes.forEach((value=>{
        resultShoes+=`
         <div class="col-lg-3 mt-4  col-md-4 col-sm-6 col-12" onclick="window.location.href='/page/detailproduct.html?id=${value.id}&categories=Shoes'">
           <div class="card">
                <img src="${value.image}" alt="${value.name}" class="card-img-top">
                <div class="card-body">
                    <h4 class="card-title">${value.Price} $</h4>
                    <p class="card-text ">${value.title}</p>
                    <a href="/page/detailprodcut.html?id=${value.id}" class="btn btn-primary">Buy now</a>
                </div>
             </div>
         </div>

        `
    }));

    document.getElementById("result").innerHTML=result;
    document.getElementById("resultT-shirt").innerHTML=resultT_shirt;
    document.getElementById("resultJeans").innerHTML=resultJeans;
    document.getElementById("resultShoes").innerHTML=resultShoes

})
.catch(error=>{
    console.error(error);
})