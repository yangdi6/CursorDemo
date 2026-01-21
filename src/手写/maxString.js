function longestPalindrome(s) {
  if (s.length < 1) return "";

  let start = 0;
  let end = 0;

  for (let i = 0; i < s.length; i++) {
    // 检查奇数长度的回文
    const len1 = expandAroundCenter(s, i, i);
    // 检查偶数长度的回文
    const len2 = expandAroundCenter(s, i, i + 1);
    // 取较长的长度
    const len = Math.max(len1, len2);

    // 如果找到更长的回文，更新起始和结束位置
    if (len > end - start) {
      start = i - Math.floor((len - 1) / 2);
      end = i + Math.floor(len / 2);
    }
  }

  return s.substring(start, end + 1);
}

// 辅助函数：从中心向两边扩展，寻找回文
function expandAroundCenter(s, left, right) {
  while (left >= 0 && right < s.length && s[left] === s[right]) {
    left--;
    right++;
  }
  // 返回回文长度
  return right - left - 1;
}

// 示例使用
// console.log(longestPalindrome("babad")); // 输出 "bab" 或 "aba"
// console.log(longestPalindrome("cbbd")); // 输出 "bb"

function maxString(s) {
  if (s.length < 2) return s;
  let start = 0;
  let end = 0;
  for (let i = 0; i < s.length; i++) {
    // 基数处理
    let len1 = expandAroundCenterCopy(s, i, i);
    // 偶数处理
    let len2 = expandAroundCenterCopy(s, i, i + 1);

    let len = Math.max(len1, len2);

    if (len > end - start) {
      start = i - Math.floor((len - 1) / 2);
      end = i + Math.floor(len / 2);
    }
  }
  return s.substring(start, end + 1);
}
// 辅助函数 从中心点往两边扩散寻找

function expandAroundCenterCopy(s, left, right) {
  while (left >= 0 && right < s.length && s[left] === s[right]) {
    left--;
    right++;
  }
  return right - left - 1;
}

console.log(maxString("babad"));

function fn(s) {
  if (s.length < 2) return s;
  let start = 0;
  let end = 0;
  for (i = 0; i < s.length; i++) {
    // 基数
    let len1 = fn1(s, i, i);
    // 偶数
    let len2 = fn1(s, i, i + 1);
    let len = Math.max(len1, len2);
    if (len > end - start) {
      start = i - Math.floor((len - 1) / 2);
      end = i + Math.floor(len / 2);
    }
  }
  return s.substring(start, end + 1);
}

function fn1(s, left, right) {
  while (left >= 0 && right < s.length && s[left] === s[right]) {
    left--;
    right++;
  }
  return right - left - 1;
}
