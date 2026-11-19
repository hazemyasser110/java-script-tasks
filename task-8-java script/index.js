const products = [
    {
        id: 1,
        name: "T-Shirt",
        price: 250,
        image: "https://images.openai.com/static-rsc-4/72_QycN66hPn6CJsGqzN1R5jIEVDLUZqq9t2UIUTHHsgeBgpjl0fJ-5cetvWS3l3YZDYsah0qIP2phEon59hp2QnYGevQrOcYCfoWRMdfsQ3PxnGtqNx800SsaWMlh4GS9-o00Ak4xtfepa31pEGx1x-7k98yyXHqNGPp4261mgZd-Pe32OV3O9d8AuIXgg_?purpose=fullsize",
        description: "Cotton T-Shirt"
    },
    {
        id: 2,
        name: "Jeans",
        price: 500,
        image: "https://images.openai.com/static-rsc-4/J_Hgp_xXlbJ0eLE1pX_SO3ZUlRjggialLieuZzDP_JQjgeLwGoQp7EzuxS5MtscHrfBz25hoDSNEPwTfPefKVxwxQE1URoaOsg4hzFoXmI8egsuttxE203KkyYIrn2j75wg2VlOjJDBwpvIeM-R4CiexXCLxX7Vn-7tWve0y3Ua8NuA8PxHaFHdYwlXLjlEa?purpose=fullsize",
        description: "Blue Jeans"
    },
    {
        id: 3,
        name: "Shoes",
        price: 800,
        image: "blob:https://chatgpt.com/f363f968-2e44-4bc8-8eda-97945d0da53c",
        description: "Sport Shoes"
    }
];

const container = document.getElementById("products-container");

products.forEach(function(product) {

    container.innerHTML += `
        <div class="bg-white shadow-lg rounded-xl overflow-hidden p-4">

            <img src="${product.image}"
                 alt="${product.name}"
                 class="w-full h-64 object-cover">

            <h2 class="text-xl font-bold mt-3">
                ${product.name}
            </h2>

            <p class="text-gray-600">
                ${product.description}
            </p>

            <p class="text-lg font-bold mt-2">
                Price: ${product.price} EGP
            </p>

            <a href="product.html?id=${product.id}"
               class="block text-center bg-black text-white p-3 mt-4 rounded-lg">
                View Product
            </a>

        </div>
    `;

});
