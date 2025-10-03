
let persons = [
  { name: 'John', age: 23, city: 'Boston' },
  { name: 'Alice', age: 19, city: 'New York' },
  { name: 'Bob', age: 30, city: 'Chicago' },
  { name: 'Eve', age: 25, city: 'Miami' },
  { name: 'Tom', age: 22, city: 'Dallas' }
];

persons.groupName = 'A';
persons.teacher = 'Joan Doe';
persons.year = 2023;


console.log("=== persons масив ===");
for (let i = 0; i < persons.length; i++) console.log(persons[i]);
for (let p of persons) console.log(p);
for (let key in persons) console.log(key, persons[key]);


let defaults = { mode: 'test', debugLevel: 'error', logFolder: 'root' };
let userSetting = { mode: 'production', debugLevel: 'trace' };

let settings1 = Object.assign({}, defaults, userSetting);
let settings2 = { ...defaults, ...userSetting };
let settings3 = {};
for (let key in defaults) settings3[key] = defaults[key];
for (let key in userSetting) settings3[key] = userSetting[key];

console.log("=== Об'єднання об'єктів ===");
console.log(settings1, settings2, settings3);


let person = persons[0]; 
Object.defineProperty(person, 'birthYear', {
  get: function() {
    return new Date().getFullYear() - this.age;
  },
  enumerable: true
});
console.log("=== birthYear ===");
console.log(person.birthYear);


let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combined1 = arr1.concat(arr2);
let combined2 = [...arr1, ...arr2];
console.log("=== Об'єднання масивів ===");
console.log(combined1, combined2);


let personsText = persons.map(p =>
  `${p.name} from ${p.city} born in ${new Date().getFullYear() - p.age}`
);
console.log("=== personsText ===");
console.log(personsText);


let olderThan20 = persons.filter(p => p.age > 20);
console.log("=== olderThan20 ===");
console.log(olderThan20);


let { name, city } = person;
let name2 = person.name
let city2 = person.city
console.log("=== Деструктуризація ===");
console.log(name, city);

let [firstPerson] = persons;
console.log(firstPerson);


function getUserData(name) {
  let user = persons.find(p => p.name === name);
  if (!user) throw new Error('Unable to find user');
  return user;
}

function showUserInfo(name) {
  console.log('Loading');
  try {
    let user = getUserData(name);
    console.log(user);
  } catch (err) {
    console.log(err.message);
  }
  console.log('Loading finished');
}

console.log("=== showUserInfo ===");
showUserInfo('John');
showUserInfo('Mike');


function stringToArray(str) {
  return str.split('');
}
console.log("=== stringToArray ===");
console.log(stringToArray("Hello"));


function reverseWord(word) {
  return word.split('').reverse().join('');
}
console.log("=== reverseWord ===");
console.log(reverseWord("Hello"));


function isJSFile(filename) {
  return filename.endsWith('.js');
}
console.log("=== isJSFile ===");
console.log(isJSFile("script.js"));
console.log(isJSFile("style.css"));


function sentenceToWords(sentence) {
  return sentence.split(' ');
}
console.log("=== sentenceToWords ===");
console.log(sentenceToWords("Hello world from Boston"));


function replaceWord(text, oldWord, newWord) {
  return text.replace(oldWord, newWord);
}
console.log("=== replaceWord ===");
console.log(replaceWord("I live in Boston", "Boston", "Chicago"));
