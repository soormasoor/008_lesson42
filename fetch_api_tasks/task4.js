"use strict";
const API_URL = "https://jsonplaceholder.typicode.com/posts";

// get
async function getPosts() {
  const response = await fetch(API_URL);
  const posts = await response.json();

  //   console.log(posts);
  return posts;
}
getPosts();

// post
async function createPost(title, body, userId) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      body,
      userId,
    }),
  });

  const result = await response.json();

  //   console.log(result);
  return result;
}
createPost("Fetch", "POST request", 1);

// put
async function updatePost(id, updatedData) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedData),
  });

  const result = await response.json();

  //   console.log(result);
  return result;
}
updatePost(1, {
  id: 1,
  title: "Updated Title",
  body: "Updated Body",
  userId: 1,
});

// delete
async function deletePost(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  //   console.log("Deleted:", response.status);

  return response.status;
}
deletePost(1);
