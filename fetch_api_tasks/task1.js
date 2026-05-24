"use strict";
// fetch("https://jsonplaceholder.typicode.com/users")
//   .then((r) => r.json())
//   .then(console.log);

async function getUsers() {
  return (await fetch("https://jsonplaceholder.typicode.com/users")).json();
}

// async function printData() {
//   const users = await getUsers();
//   console.log(users);
// }
// printData();

// async function printUsernames() {
//   const users = await getUsers();
//   console.log("All Usernames:::");
//   users.forEach((u) => {
//     console.log(u.name);
//   });
// }
// printUsernames();

// async function printUsernamesStartingWith(char) {
//   char = char.toLowerCase();

//   const users = await getUsers();
//   console.log(`Usernames starting with ${char}:::`);
//   users
//     .map((u) => u.name)
//     .filter((n) => n[0].toLowerCase() === char)
//     .forEach((n) => console.log(n));
// }
// printUsernamesStartingWith("c");

// async function printCompanyNames() {
//   const users = await getUsers();

//   users
//     .map((u) => u.company.name)
//     .forEach((c) => {
//       console.log(c);
//     });
// }
// printCompanyNames();

// async function countTotalUsers() {
//   const users = await getUsers();
//   console.log("Total Users:::", users.length);
// }
// countTotalUsers();

async function sortUsersAlphabetically() {
  const users = await getUsers();
  console.log("Users Sorted Alphabetically:::");
  users
    .map((u) => u.name)
    .sort()
    .forEach((n) => console.log(n));
}
sortUsersAlphabetically();
