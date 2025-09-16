let sentences = ["I love JS", "JS is fun"];
let words = []; // مصفوفة فاضية للكلمات

for (let i = 0; i < sentences.length; i++) {
  let parts = sentences[i].split(" "); // نفصل الجملة إلى كلمات
  words = words.concat(parts);         // نضيفها للمصفوفة الرئيسية
}

console.log(words);

let text = ["hello","world","js"];
for(let i=0; i<text.length ;i++){
  let word = text[i]
  let lastLetter = word[word.length-1]
  console.log(word)
  console.log(lastLetter)
}
let wordJoin= text.join("-")
console.log(wordJoin)

let nums = [10,20,30,40,50,60];
let reveresing = nums.reverse()
let numSlice = reveresing.slice(0,4)
console.log(numSlice)

let fruits = ["Apple", "Banana","Orange","Mango"];
 fruits.splice(1,1,"Grap","Cherry")
console.log(fruits)
 fruits.push("Peach")
console.log(fruits)
fruits.pop()
console.log(fruits)

let colors = ["red","green","blue"];
colors.unshift("grey")
console.log(colors)
colors.shift()
console.log(colors)
let inc =colors.includes("red")
console.log(inc)

let cities = ["Damascus","Aleppo","Latakia"];
cities.sort()
console.log(cities);
let ind = cities.indexOf("Damascus")
console.log(ind)

let string = "JavaScript is fun but challenging when you want to master it quickly";
let splitString = string.split(" ")
console.log("1:",splitString);

let filtering = splitString.filter(word =>word.length>2)
console.log("2:",filtering)

let sliceString = filtering.slice(0,5)
console.log("3:",sliceString)

let reveresString = sliceString.reverse()
console.log("4:",reveresString)

reveresString.unshift("Hello")
console.log("5:",reveresString)

reveresString.push("World")
console.log("6:",reveresString)

let includesStr = reveresString.includes("fun")
console.log("7:",includesStr)

let joinStr= reveresString.join("-")
console.log("8:",joinStr)

let sortStr= splitString.sort()
console.log("9:",sortStr)