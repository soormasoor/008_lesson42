async function getPosts() {
  return (await fetch("https://jsonplaceholder.typicode.com/posts")).json();
}

async function getUsers() {
  return (await fetch("https://jsonplaceholder.typicode.com/users")).json();
}

async function printPosts() {
  const posts = await getPosts();
  const users = await getUsers();

  posts.forEach(({ userId, title, body }) => {
    const user = users.find(({ id }) => id === userId);
    console.log(user.name);
    console.log(title);
    console.log(body);
    console.log("-------------------");
  });
}
// printPosts();

async function printPostsOnlyFrom(id) {
  const posts = await getPosts();

  posts
    .filter(({ userId }) => id === userId)
    .forEach(({ userId, title, body }) => {
      console.log(title);
      console.log(body);
      console.log("-------------------");
    });
}
// printPostsOnlyFrom(1);

async function findLongestTitle() {
  const posts = await getPosts();

  const longest = posts
    .map(({ title }) => title)
    .sort((a, b) => b.length - a.length)[0];

  // console.log("Longest title:::", longest);

  return longest;
}
findLongestTitle();
