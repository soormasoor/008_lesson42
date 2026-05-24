"use strict";
async function getData() {
  return (await fetch("https://jsonplaceholder.typicode.com/todos")).json();
}

async function countCompleted() {
  const data = await getData();

  const res = data.filter((t) => t.completed).length;

  //   console.log("Completed:::", res);
  return res;
}
countCompleted();

async function countNotCompleted() {
  const data = await getData();
  const completed = await countCompleted();

  const res = data.length - completed;
  //   console.log("Not Completed:::", res);

  return res;
}
countNotCompleted();

async function printFirst10Completed() {
  const data = await getData();
  const completed = data.filter((t) => t.completed).slice(0, 10);
  // .forEach((t) => console.log(t));
}
printFirst10Completed();

async function userWithMostCompleted() {
  const data = await getData();

  const counts = data.reduce((acc, todo) => {
    if (todo.completed) {
      acc[todo.userId] = (acc[todo.userId] || 0) + 1;
    }
    return acc;
  }, {});

  let maxUser = null;
  let maxCount = 0;

  for (const [userId, count] of Object.entries(counts)) {
    if (count > maxCount) {
      maxCount = count;
      maxUser = userId;
    }
  }

  //   console.log(`User ${maxUser} has the most completed tasks (${maxCount})`);
}
userWithMostCompleted();

async function todoTitles() {
  const data = await getData();
  const res = data.map((t) => t.title);

  //   console.log(res);
}
todoTitles();
