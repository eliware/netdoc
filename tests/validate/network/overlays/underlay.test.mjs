import { expect, test } from "@jest/globals";
import validateOverlayUnderlay from "../../../../src/validate/network/overlays/underlay.mjs";

const endpoint = { interfaceName: "eth0" };
const record = { file: "overlay.yaml", data: { encapsulation: { underlaySegmentId: 2n } } };

test("accepts an unspecified underlay or an interface without segment assignments", () => {
  const unspecified = { ...record, data: { encapsulation: {} } };
  expect(validateOverlayUnderlay({ segmentId: 3n }, endpoint, 0, unspecified, new Map())).toEqual(
    [],
  );
  expect(validateOverlayUnderlay({}, endpoint, 0, record, new Map())).toEqual([]);
});

test("accepts direct and broadcast segment assignments", () => {
  expect(validateOverlayUnderlay({ segmentId: 2n }, endpoint, 0, record, new Map())).toEqual([]);
  const wireless = { broadcasts: [{ segmentId: 2n }] };
  expect(validateOverlayUnderlay({ wireless }, endpoint, 0, record, new Map())).toEqual([]);
});

test("reports an interface outside the underlay", () => {
  const diagnostics = validateOverlayUnderlay({ segmentId: 3n }, endpoint, 4, record, new Map());
  expect(diagnostics).toHaveLength(1);
  expect(diagnostics[0].pointer).toBe("/encapsulation/endpoints/4/interfaceName");
  expect(diagnostics[0].message).toContain("eth0");
});
