const hashChar = [
  { char: "a", hash: "6a" },
  { char: "b", hash: "8b" },
  { char: "c", hash: "4c" },
  { char: "d", hash: "0d" },
  { char: "e", hash: "5e" },
  { char: "f", hash: "0f" },
  { char: "g", hash: "4g" },
  { char: "h", hash: "3h" },
  { char: "i", hash: "2i" },
  { char: "j", hash: "8j" },
  { char: "k", hash: "7k" },
  { char: "l", hash: "0l" },
  { char: "m", hash: "3m" },
  { char: "n", hash: "3n" },
  { char: "o", hash: "7o" },
  { char: "p", hash: "5p" },
  { char: "q", hash: "3q" },
  { char: "r", hash: "1r" },
  { char: "s", hash: "2s" },
  { char: "t", hash: "1t" },
  { char: "u", hash: "1u" },
  { char: "v", hash: "4v" },
  { char: "w", hash: "6w" },
  { char: "x", hash: "1x" },
  { char: "y", hash: "5y" },
  { char: "z", hash: "4z" },
];

const hashPassword = (password) => {
  let hashPassword = "";
  password.split("").forEach((char) => {
    for (let i = 0; i < hashChar.length; i++) {
      if (hashChar[i].char === char.toLowerCase()) {
        hashPassword += hashChar[i].hash;
        break;
      } else if (char.toLowerCase().search(/[a-z]/) !== -1) {
        continue;
      } else {
        hashPassword += char;
        break;
      }
    }
  });
  return hashPassword;
};

const comparePassword = (password, hashPass) => {
  const pass = hashPassword(password) === hashPass ? true : false;
  return pass;
};

const unhashPassword = (hashedPassword) => {
  let originalPassword = "";
  let i = 0;
  
  while (i < hashedPassword.length) {
    let found = false;
    
    // ตรวจสอบว่าอักขระถัดไป 2 ตัวตรงกับรูปแบบแฮชหรือไม่
    if (i + 1 < hashedPassword.length) {
      const possibleHash = hashedPassword.substring(i, i + 2);
      
      for (const item of hashChar) {
        if (item.hash === possibleHash) {
          originalPassword += item.char;
          i += 2;
          found = true;
          break;
        }
      }
    }
    
    // หากไม่ใช่รูปแบบแฮช ให้เพิ่มอักขระนั้นลงไปโดยตรง
    if (!found) {
      originalPassword += hashedPassword[i];
      i++;
    }
  }
  
  return originalPassword;
};

export { hashPassword, comparePassword, unhashPassword };
