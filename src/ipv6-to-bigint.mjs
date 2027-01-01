import ipv4SuffixToIpv6Groups from "./ip/ipv4-suffix.mjs";

export default function ipv6ToBigInt(address) {
  address = address.split("%")[0];
  if (address.includes(".")) {
    const lastColon = address.lastIndexOf(":");
    address = `${address.slice(0, lastColon)}:${ipv4SuffixToIpv6Groups(address.slice(lastColon + 1))}`;
  }
  const halves = address.split("::");
  const left = halves[0] ? halves[0].split(":") : [];
  const right = halves.length > 1 && halves[1] ? halves[1].split(":") : [];
  const groups = [...left, ...Array(8 - left.length - right.length).fill("0"), ...right];
  return groups.reduce((value, group) => (value << 16n) | BigInt(`0x${group}`), 0n);
}
