function noRepeat(s) {  
  for (const char of s) {
    if (s.indexOf(char) === s.lastIndexOf(char)) {
      return char;
    }
  }
​
  return "";
}
​