const projects = [
{
id: 1,
title: "Corporate Dashboard System",
description: "Pellentesque habitant morbi tristique senectus et netus.",
category: "Web design",
isFeatured: false,
date: "2024",
tags: ["HTML", "CSS", "JavaScript"],
image:" https://bootstrapmade.com/content/demo/Orbit/assets/img/portfolio/portfolio-2.webp",
},
{
id: 2,
title: "Smart Finance Application",
description: "Maecenas tempus tellus eget condimentum rhoncus.",
category: "Mobile App",
isFeatured: true,
date: "2024",
tags: ["Flutter", "Dart", "Firebase"],
image:"https://bootstrapmade.com/content/demo/Orbit/assets/img/portfolio/portfolio-4.webp",
},
{
id: 3,
title: "Fashion Label Identity",
description: "Donec quam felis ultricies nec pellentesque pretium.",
category: "branding",
isFeatured: false,
date: "2023",
tags: ["Photoshop", "Illustrator", "InDesign"],
image: "https://bootstrapmade.com/content/demo/Orbit/assets/img/portfolio/portfolio-6.webp",
},
];

const container = document.querySelector(".project-container");

projects.forEach(project => {

    container.innerHTML += `
        <div class="project-image bg-white rounded-2xl overflow-hidden shadow-md">

            <div class="relative overflow-hidden">

                <img
                    class="w-full h-64 object-cover"
                    src="${project.image.trim()}"
                    alt="${project.title}"
                >

                <span class="absolute top-5 left-5 bg-white text-sky-500 px-5 py-3 rounded-full font-semibold shadow">
                    ${project.category}
                </span>

            </div>

            <div class="content p-7">

                <h2 class="capitalize font-bold text-2xl text-gray-900 mb-3">
                    ${project.title}
                </h2>

                <p class="text-gray-500 text-lg">
                    ${project.description}
                </p>

                <hr class="my-5 text-gray-300">

                <div class="flex justify-between items-center">

                    <div class="flex gap-2">

                        ${project.tags.map(tag => `
                            <span class="bg-sky-100 text-sky-500 px-3 py-2 rounded-full text-sm">
                                ${tag}
                            </span>
                        `).join("")}

                    </div>

                    <span class="text-gray-400 font-bold">
                        ${project.date}
                    </span>

                </div>

            </div>
        </div>
    `;

});
