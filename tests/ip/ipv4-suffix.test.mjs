import { expect, test } from "@jest/globals";
import ipv4SuffixToIpv6Groups from "../../src/ip/ipv4-suffix.mjs";

test("converts IPv4 suffixes to two IPv6 groups", () => {
  expect(ipv4SuffixToIpv6Groups("192.0.2.1")).toBe("c000:0201");
  expect(ipv4SuffixToIpv6Groups("192.0.0.255")).toBe("c000:00ff");
});
