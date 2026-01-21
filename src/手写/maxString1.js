function maxString(s) {
  if (s.length < 2) return s;
  let start = 0;
  let end = 0;
  for (let i = 0; i < s.length; i++) {
    // 处理奇数
    let len1 = expandAroundCenterCopy(s, i, i);
    // 处理偶数
    let len2 = expandAroundCenterCopy(s, i, i + 1);

    let len = Math.max(len1, len2);

    if (len > end - start) {
      start = i - Math.floor((len - 1) / 2);
      end = i + Math.floor(len / 2);
    }
  }
  return s.substring(start, end + 1);
}

function expandAroundCenterCopy(s, left, right) {
  while (left >= 0 && right < s.length && s[left] === s[right]) {
    left--;
    right++;
  }
  return right - left - 1;
}

console.log(maxString("babad"));
