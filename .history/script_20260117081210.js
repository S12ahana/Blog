function addComment(id) {
    let name = document.getElementById("name" + id).value;
    let message = document.getElementById("message" + id).value;
    let list = document.getElementById("commentList" + id);

    if (name === "" || message === "") {
        alert("Please fill both fields!");
        return;
    }

    let div = document.createElement("div");
    div.classList.add("comment-item");
    div.innerHTML = `<b>${name}</b><br>${message}`;

    list.appendChild(div);

    document.getElementById("name" + id).value = "";
    document.getElementById("message" + id).value = "";
}

function saveBlog() {
    let title = document.getElementById("blogTitle").value;
    let content = document.getElementById("blogContent").value;
    let image = document.getElementById("blogImage").files[0];

    if (!title || !content) {
        alert("Please fill all fields!");
        return;
    }

    let reader = new FileReader();
    reader.onload = function() {
        let blogData = {
            title: title,
            content: content,
            image: reader.result,
            date: new Date().toLocaleDateString()
        };

        let blogs = JSON.parse(localStorage.getItem("blogs")) || [];
        blogs.push(blogData);
        localStorage.setItem("blogs", JSON.stringify(blogs));

        alert("Blog Published Successfully!");
        window.location.href = "index.html";
    }

    if (image) {
        reader.readAsDataURL(image);
    } else {
        reader.onload();  
    }
}

document.getElementById("searchInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchBlogs();
    }
});
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchBlogs();
    }
});
function searchBlogs() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.getElementsByClassName("blog-card");

    for (let i = 0; i < cards.length; i++) {
        let title = cards[i].querySelector("h2").innerText.toLowerCase();
        let description = cards[i].querySelector("p").innerText.toLowerCase();

        if (title.includes(input) || description.includes(input)) {
            cards[i].style.display = "";  // Show matching blog
        } else {
            cards[i].style.display = "none";  // Hide others
        }
    }
}

function addComment(id) {
    let name = document.getElementById("name" + id).value;
    let message = document.getElementById("message" + id).value;
    let commentList = document.getElementById("commentList" + id);

    if (name.trim() === "" || message.trim() === "") {
        alert("Please enter both name and comment!");
        return;
    }

  
    let commentDiv = document.createElement("div");
    commentDiv.classList.add("comment");

    // Add content
    commentDiv.innerHTML = `
        <strong>${name}</strong>
        <p>${message}</p>
        <button class="delete-btn" onclick="this.parentElement.remove()">Delete</button>
    `;

    commentList.appendChild(commentDiv);

    // Clear inputs
    document.getElementById("name" + id).value = "";
    document.getElementById("message" + id).value = "";
}



