import { expect, test } from "@jest/globals";
import addGroup from "../../../src/ansible-inventory/group/add.mjs";

test("adds hosts to a group with the same identity", () => {
  const groups = new Map();

  addGroup(groups, "netdoc_os_debian", "Debian", "host-one");
  addGroup(groups, "netdoc_os_debian", "Debian", "host-two");

  expect(groups.get("netdoc_os_debian")).toEqual({
    identity: "Debian",
    hosts: ["host-one", "host-two"],
  });
});

test("rejects distinct identities that use the same group name", () => {
  const groups = new Map();

  addGroup(groups, "netdoc_os_debian", "Debian", "host-one");

  expect(() => addGroup(groups, "netdoc_os_debian", "debian-gnu-linux", "host-two")).toThrow(
    'Distinct values produce the same Ansible group name "netdoc_os_debian".',
  );
});
