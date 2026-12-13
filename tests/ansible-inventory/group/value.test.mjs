import { expect, test } from "@jest/globals";
import normalizeGroupValue from "../../../src/ansible-inventory/group/value.mjs";

test("normalizes group values to lowercase underscore names", () => {
  expect(normalizeGroupValue("Debian GNU/Linux 12.8")).toBe("debian_gnu_linux_12_8");
});
