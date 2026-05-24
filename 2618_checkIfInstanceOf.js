"use strict";
function checkIfInstanceOf(obj, classFunction) {
  try {
    while (obj !== null) {
      if (obj.constructor === classFunction) {
        return true;
      }

      obj = Object.getPrototypeOf(obj);
    }
    return false;
  } catch (e) {
    return false;
  }
}

// Dog -> Animal -> Life -> Object
class Life {}
class Animal extends Life {}
class Dog extends Animal {}

console.log(checkIfInstanceOf(new Dog(), Life));
