let params = new URLSearchParams(window.location.search);
let id = params.get("id");
fetch(`https://fakestoreapi.com/products/${id}`)
.then(response => {
    if (!response.ok) {
        throw new Error("Product not found");
    }
    return response.json();
})
.then(data => {

    document.getElementById("productTitle").innerHTML = data.title;
})
