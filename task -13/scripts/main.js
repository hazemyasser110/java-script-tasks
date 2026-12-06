import { sendRequest } from "./api.js";
import { renderPostsCard } from "./ui.js";

const postsCotnainer = document.querySelector("#postsContainer");
const searchInput = document.querySelector("#searchInput");
const filterType = document.querySelector("#filterType");
const tagFilter = document.querySelector("#tagFilter");
const resetBtn = document.querySelector("#resetBtn");


let allUsers = [];

async function getUserWithPostsAndComments() {

    const { users } = await sendRequest("users?limit=0");
    const { posts } = await sendRequest("posts?limit=0");
    const { comments } = await sendRequest("comments?limit=0");

    const userWithPosts = users.map((user) => ({

        ...user,

        posts: posts
            .filter((post) => post.userId == user.id)
            .map((post) => ({

                ...post,

                comments: comments.filter(
                    (comment) => comment.postId == post.id
                ),

            })),

    }));

    allUsers = userWithPosts;

    displayTags();

    renderPostsCard(allUsers, postsCotnainer);
}

function displayTags() {

    let tags = [];

    allUsers.forEach((user) => {

        user.posts.forEach((post) => {

            (post.tags || []).forEach((tag) => {

                if (!tags.includes(tag)) {
                    tags.push(tag);
                }

            });

        });

    });

    tagFilter.innerHTML = `<option value="all">All Tags</option>`;

    tags.forEach((tag) => {

        tagFilter.innerHTML += `
            <option value="${tag}">${tag}</option>
        `;

    });

}

function searchAndFilter() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const selectedType = filterType.value;

    const selectedTag = tagFilter.value;

    const filteredUsers = allUsers.map((user) => {

        
        const userMatch =
            `${user.firstName} ${user.lastName}`
                .toLowerCase()
                .includes(searchValue) ||

            (user.maidenName || "")
                .toLowerCase()
                .includes(searchValue) ||

            user.email.toLowerCase().includes(searchValue);

        
        const filteredPosts = user.posts.map((post) => {

            const postMatch =
                post.title.toLowerCase().includes(searchValue) ||
                post.body.toLowerCase().includes(searchValue);

    
            const filteredComments = post.comments.filter((comment) => {

                return (
                    (comment.body || "")
                        .toLowerCase()
                        .includes(searchValue) ||

                    (comment.user?.fullName || "")
                        .toLowerCase()
                        .includes(searchValue) ||

                    (comment.user?.username || "")
                        .toLowerCase()
                        .includes(searchValue)
                );

            });

            const commentMatch = filteredComments.length > 0;

           
            const tagMatch =
                selectedTag === "all" ||
                (post.tags || []).includes(selectedTag);

         
            let searchMatch = false;

            if (searchValue === "") {

                searchMatch = true;

            } else if (selectedType === "all") {

                searchMatch =
                    userMatch ||
                    postMatch ||
                    commentMatch;

            } else if (selectedType === "users") {

                searchMatch = userMatch;

            } else if (selectedType === "posts") {

                searchMatch = postMatch;

            } else if (selectedType === "comments") {

                searchMatch = commentMatch;

            }

          
            if (searchMatch && tagMatch) {

                return {
                    ...post,

                    comments:
                        selectedType === "comments" ||
                        (selectedType === "all" && commentMatch && !userMatch && !postMatch)
                            ? filteredComments
                            : post.comments,
                };

            }

            return null;

        }).filter((post) => post !== null);

        return {
            ...user,
            posts: filteredPosts,
        };

    }).filter((user) => user.posts.length > 0);

    renderPostsCard(filteredUsers, postsCotnainer);

}

function resetFilters() {

    searchInput.value = "";

    filterType.value = "all";

    tagFilter.value = "all";

    renderPostsCard(allUsers, postsCotnainer);

}

searchInput.addEventListener("input", searchAndFilter);

filterType.addEventListener("change", searchAndFilter);

tagFilter.addEventListener("change", searchAndFilter);

resetBtn.addEventListener("click", resetFilters);
getUserWithPostsAndComments();