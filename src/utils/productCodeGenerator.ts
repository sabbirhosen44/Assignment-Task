import bcrypt from "bcrypt";

function getLongestIncreasingSubstrings(name: string): {
  substrings: string[];
  startIndex: number;
  endIndex: number;
} {
  const lowerName = name.toLowerCase().replace(/\s/g, "");
  let maxLength = 0;
  const substringMap: { [key: number]: string[] } = {};

  for (let i = 0; i < lowerName.length; i++) {
    let current = lowerName[i] || "";
    let length = 1;

    for (let j = i + 1; j < lowerName.length; j++) {
      const currentChar = lowerName[j];
      const prevChar = lowerName[j - 1];

      if (currentChar && prevChar && currentChar > prevChar) {
        current += currentChar;
        length++;
      } else {
        break;
      }
    }

    if (length > maxLength) {
      maxLength = length;
      substringMap[maxLength] = [current];
    } else if (length === maxLength && maxLength > 1) {
      const existingSubstrings = substringMap[maxLength] || [];
      if (!existingSubstrings.includes(current)) {
        existingSubstrings.push(current);
        substringMap[maxLength] = existingSubstrings;
      }
    }
  }

  const substrings = substringMap[maxLength] || [];
  const concatenated = substrings.join("");

  const startIndex = concatenated ? lowerName.indexOf(substrings[0] || "") : 0;
  const endIndex = startIndex + concatenated.length - 1;

  return { substrings, startIndex, endIndex };
}

export async function generateProductCode(
  productName: string,
): Promise<string> {
  const hash = await bcrypt.hash(productName, 10);
  const hashPrefix = hash.replace(/[^a-zA-Z0-9]/g, "").substring(0, 8);

  const { substrings, startIndex, endIndex } =
    getLongestIncreasingSubstrings(productName);
  const concatenated = substrings.join("");

  return `${hashPrefix}-${startIndex}${concatenated}${endIndex}`;
}
