import { expect, test } from "@jest/globals";
import inventoryError from "../../src/ansible-inventory/errors.mjs";

test("creates an Ansible inventory data error", () => {
  expect(inventoryError("Invalid inventory value.")).toMatchObject({
    message: "Invalid inventory value.",
    code: "NETDOC_ANSIBLE_INVENTORY_DATA",
  });
});
