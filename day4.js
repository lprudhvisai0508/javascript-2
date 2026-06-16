let student = {name: "XXX",age:15};
let jsonData = json.stringify(student);
console.log(jsonData);
let objectData = json.parse(jsonData);
console.log(objectData);