export function rotation(count: number, random = Math.random) {
  let bag: number[] = [];
  let last = -1;
  return () => {
    if (!bag.length) {
      bag = Array.from({ length: count }, (_, i) => i);
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [bag[i], bag[j]] = [bag[j]!, bag[i]!];
      }
      if (bag[count - 1] === last) {
        const j = Math.floor(random() * (count - 1));
        [bag[j], bag[count - 1]] = [bag[count - 1]!, bag[j]!];
      }
    }
    last = bag.pop()!;
    return { index: last, cycles: 2 + Math.floor(random() * 3) };
  };
}
