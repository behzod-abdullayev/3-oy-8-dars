// 1-masala

// function palindrome (str) {
// let reversed = ""
// for (let i = str.length - 1; i >= 0; i--) {
// reversed += str[i]
// }
// return str.toLowerCase() === reversed.toLowerCase()
// }
// console.log(palindrome("level"));

// 2-masala

// function nums (num) {

// let ikkilik = []
// while (num > 0) {
//   ikkilik.unshift(num % 2)
//   num = Math.floor(num / 2)
// }
// return Number (ikkilik.join(""))
// }
// console.log(nums(47));

// 3-masala

// function swapElemanets (arr, a, b) {
// let temp = arr[a]
// arr[a] = arr[b]
// arr[b] = temp
// return arr
// }
// console.log(swapElemanets([1, 3, 5, 7, 9, 13, 15], 2, 6 ));

// 4-masala

// function letterFrecuency (str) {
// let result = {}
// for (let i = 0; i < str.length; i++) {
// let harf = str[i]
// if (result[harf]) {
//     result[harf]++
// }else {
//     result[harf] = 1
// }
// }
// return result
// }
// console.log(letterFrecuency("javascript"));

// 5-masala

// function isAnagram (a, b) {
// let sordedA = a.split("").sort().join("")
// let sordedB = b.split("").sort().join("")
// return sordedA === sordedB
// }
// console.log(isAnagram("silent", "listen"));

// 6-masala

// function longestUniqueSubstring(s) {
//   let start = 0;
//   let maxLen = 0;
//   let longest = "";

//   for (let end = 0; end < s.length; end++) {
//     for (let i = start; i < end; i++) {
//       if (s[i] === s[end]) {
//         start = i + 1;
//         break;
//       }
//     }
//     if (end - start + 1 > maxLen) {
//       maxLen = end - start + 1;
//       longest = s.slice(start, end + 1);
//     }
//   }
//   return longest;
// }
// console.log(longestUniqueSubstring("abcabcbb"));

// 7-masala

// function num(arr) {
//   let result1 = [];
//   for (let i = 0; i < arr.length; i++) {
//     for (let m = i; m < arr.length; m++) {
//       result1.push(arr.slice(i, m + 1));
//     }
//   }
//   let maxSum = -Infinity;
//   let biggestSum = [];
//   for (let i = 0; i < result1.length; i++) {
//     let currentArr = result1[i];
//     let sum = 0;
//     for (let j = 0; j < currentArr.length; j++) {
//       sum += currentArr[j];
//     }
//     if (sum > maxSum) {
//       maxSum = sum;
//       biggestSum = currentArr;
//     }
//   }
//   return biggestSum;
// }
// console.log(num([-2, 1, -3, 4, -1, 2, 1, -5, 4]));

// 8-masala

// function findTwoSum (arr, b) {
// let result = []
// let res1 = []
// for (let i = 0; i < arr.length; i++) {
// for (let m = i + 1; m < arr.length; m++) {
// if (arr[i] + arr[m] === b) {
//     res1.push(arr[i], arr[m])
//     result.push(res1)
//     res1 = []
// }
// }
// }
// return result
// }
// console.log(findTwoSum ([1, 2, 3, 5, 6, 8, 9], 10));

// 9-masala

// function num (arr) {
// let res1 = []
// let result = []
// for (let i = 0; i < arr.length; i++) {
// if (arr[i] < arr[i + 1]) {
//     res1.push(arr[i])
// } else {
//     res1.push(arr[i])
//     result.push(res1)
//     res1 = []
// }
// }
// let l = 0
// let res2 = []
// for (let m = 0; m < result.length; m++) {
// if (result[m].length > l) {
//     l = result[m].length
//  res2 = result[m]
// }
// }

// return res2
// }
// console.log(num([1, 4, 200, 2, 3, 8, 12, 1, 4, 5]));

// 10-masala

// function num (arr) {
// let plusSum = 0
// let minusSum = 0
// let result = {}
// for (let i = 0; i < arr.length; i++) {
// if (arr[i] > 0) {
//     plusSum += arr[i]
// } else {
//     minusSum += arr[i]
// }
// }
// return result = {positiveSum : plusSum , negativeSum : minusSum}
// }
// console.log(num ([1, 5, 8 ,-1, -5, 6, -10, -4, 3]));
