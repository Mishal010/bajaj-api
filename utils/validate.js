export const isIntArray = (arr) => {
  return (
    Array.isArray(arr) &&
    arr.length > 0 &&
    arr.every((n) => Number.isInteger(Number(n)))
  );
};
