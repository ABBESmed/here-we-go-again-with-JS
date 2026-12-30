const userJsonString = '{"username" : "mohammed"}';
const userObject = JSON.parse(userJsonString);
console.log(userObject);

const jsonString = JSON.stringify(userObject);
console.log(jsonString);