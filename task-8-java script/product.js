const params = new URLSearchParams(window.location.search);

const productId = Number(params.get("id"));


const product = products.find(function(item) {
    return item.id === productId;
});


const container = document.getElementById("single-product");

if (product) {

    container.innerHTML = `
        <div class="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6">

            <img src="${product.image}"
                 alt="${product.name}"
                 class="w-full h-96 object-cover rounded-lg">

            <h1 class="text-3xl font-bold mt-5">
                ${product.name}
            </h1>

            <p class="text-gray-600 mt-3">
                ${product.description}
            </p>

            <p class="text-2xl font-bold mt-4">
                Price: ${product.price} EGP
            </p>

            <a href="index.html"
               class="inline-block bg-black text-white p-3 mt-5 rounded-lg">
                Back to Products
            </a>

        </div>
    `;

} else {

    container.innerHTML = `
        <h1 class="text-2xl text-red-500">
            Product Not Found!
        </h1>
    `;

}