/** 가운뎃점이 줄 맨 앞에 오거나 화살표 앞뒤 숫자가 갈라지지 않게 붙인다. */
export const keepTogether = (text: string) =>
  text.replaceAll("·", "\u2060·\u2060").replaceAll(" → ", "\u00a0→\u00a0");
