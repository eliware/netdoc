export default function ipv4SuffixToIpv6Groups(suffix) {
  const octets = suffix.split(".").map(Number);
  const high = (octets[0] * 256 + octets[1]).toString(16).padStart(4, "0");
  const low = (octets[2] * 256 + octets[3]).toString(16).padStart(4, "0");
  return `${high}:${low}`;
}
