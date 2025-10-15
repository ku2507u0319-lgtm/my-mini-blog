const postsContainer = document.getElementById("blog-posts");
const addBtn = document.getElementById("addPost");
const input = document.getElementById("postContent");

addBtn.addEventListener("click", () => {
  const content = input.value.trim();
  if (content) {
    const post = document.createElement("div");
    post.classList.add("post");
    post.innerHTML = `<p>${content}</p>`;
    postsContainer.prepend(post);
    input.value = "";
  } else {
    alert("Write something first!");
  }
});
