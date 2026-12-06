import { expect, test } from "@jest/globals";
import validateLoadBalancerAddressPoolRanges from "../../../../src/network/load-balancing/address-pool/ranges.mjs";

function validatePools(addressPools) {
  return validateLoadBalancerAddressPoolRanges([
    { file: "router.yaml", data: { id: 42n, networking: { loadBalancing: { addressPools } } } },
  ]);
}

test("accepts ordered address pool endpoints, including equal addresses", () => {
  expect(
    validatePools([
      { start: "192.0.2.10", end: "192.0.2.20" },
      { start: "2001:db8::1", end: "2001:db8::1" },
    ]),
  ).toEqual([]);
});

test("reports a reversed address pool range at its start field", () => {
  expect(validatePools([{ start: "192.0.2.20", end: "192.0.2.10" }])).toEqual([
    {
      file: "router.yaml",
      pointer: "/networking/loadBalancing/addressPools/0/start",
      code: "NETDOC_ADDRESS_POOL_RANGE_INVALID",
      severity: "error",
      objectId: 42n,
      message: "Address pool range start must not exceed its end.",
      suggestion: "Set start to an address that is less than or equal to end.",
    },
  ]);
});

test("reports address pool endpoints from different IP versions", () => {
  expect(validatePools([{ start: "192.0.2.10", end: "2001:db8::1" }])).toHaveLength(1);
});

test("leaves invalid or prefixed endpoints to address value validation", () => {
  expect(validatePools([{ start: "bad", end: "192.0.2.10" }])).toEqual([]);
  expect(validatePools([{ start: "192.0.2.10/24", end: "192.0.2.20/24" }])).toEqual([]);
  expect(validateLoadBalancerAddressPoolRanges([{ file: "empty.yaml", data: {} }])).toEqual([]);
});
