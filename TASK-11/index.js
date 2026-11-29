
let container = document.getElementById("productsContainer");

fetch("https://fakestoreapi.com/products")

.then(response => {

    if (!response.ok) {
        throw new Error("Something went wrong");
    }

    return response.json();

})

.then(data => {

    data.forEach(product => {

        container.innerHTML += `

            <div class="product-card bg-white p-5 rounded-3xl shadow-lg">

                <div class="relative bg-gray-100 rounded-3xl h-64 p-5">

                    <img
                        src="${product.image}"
                        alt="${product.title}"
                        class="w-full h-full object-contain"
                    >

                </div>

                <div class="mt-6">

                    <div class="flex justify-between items-center gap-2">

                        <h1 class="font-medium text-xl">
                            ${product.title}
                        </h1>

                        <span class="text-gray-500 whitespace-nowrap flex items-center justify-between gap-2">

                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">

                                <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z"/>

                            </svg>

                            ${product.rating.rate}

                        </span>

                    </div>

                    <p class="text-gray-500 mt-3 line-clamp-2">
                        ${product.description}
                    </p>

                    <div class="flex justify-between items-center mt-8">

                        <h2 class="font-bold text-2xl">
                            $${product.price}
                        </h2>

                        <div class="flex gap-2">

                            <button class="border-2 border-teal-700 text-teal-700 rounded-full px-5 py-3">
                                Add to cart
                            </button>

                            <button onclick="viewProduct(${product.id})"
                                class="border-2 border-teal-700 text-teal-700 rounded-full px-5 py-3">
                                View Product
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        `;

    });

})



// View Product Function

function viewProduct(id) {

    window.location.href = `product.html?id=${id}`;

}
