import { expect, test } from "@jest/globals";
import convertBigIntsForValidation from "../../src/validation/value-conversion.mjs";

test("converts nested BigInts and preserves other values", () => {
  const date = new Date("2026-01-01T00:00:00Z");
  expect(
    convertBigIntsForValidation({ id: 9223372036854775807n, values: [7n, null], date }),
  ).toEqual({
    id: 1,
    values: [7, null],
    date,
  });
  expect(
    convertBigIntsForValidation({ segmentIds: [9007199254740993n, 9007199254740994n] }),
  ).toEqual({
    segmentIds: [1, 2],
  });
  expect(convertBigIntsForValidation({ wirelessNetworkId: 9007199254740993n })).toEqual({
    wirelessNetworkId: 1,
  });
  expect(convertBigIntsForValidation({ accessPointId: 9007199254740993n })).toEqual({
    accessPointId: 1,
  });
  expect(convertBigIntsForValidation({ controllerId: 9007199254740993n })).toEqual({
    controllerId: 1,
  });
  expect(convertBigIntsForValidation({ underlaySegmentId: 9007199254740993n })).toEqual({
    underlaySegmentId: 1,
  });
  expect(convertBigIntsForValidation({ overlaySegmentIds: [9007199254740993n] })).toEqual({
    overlaySegmentIds: [1],
  });
  expect(convertBigIntsForValidation({ segmentIds: [7n, 7n] })).toEqual({ segmentIds: [1, 1] });
  expect(convertBigIntsForValidation({ value: 9007199254740993n })).toEqual({
    value: "9007199254740993",
  });
  expect(convertBigIntsForValidation("value")).toBe("value");
});
