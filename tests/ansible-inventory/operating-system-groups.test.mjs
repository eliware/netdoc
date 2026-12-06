import { expect, test } from "@jest/globals";
import buildOperatingSystemGroups from "../../src/ansible-inventory/operating-system-groups.mjs";

test("normalizes operating system names and versions into groups", () => {
  expect(
    buildOperatingSystemGroups([
      {
        hostname: "NAS",
        machine: { operatingSystem: { name: "Debian GNU/Linux", version: "12.8" } },
      },
      { hostname: "worker-1", machine: { operatingSystem: { name: "Alpine Linux" } } },
      { hostname: "switch", machine: {} },
    ]),
  ).toEqual({
    netdoc_os_debian_gnu_linux_12_8: { hosts: ["NAS"] },
    netdoc_os_alpine_linux: { hosts: ["worker-1"] },
  });
});

test("rejects distinct operating systems that normalize to the same group", () => {
  expect(() =>
    buildOperatingSystemGroups([
      {
        hostname: "one",
        machine: { operatingSystem: { name: "Debian GNU/Linux" } },
      },
      {
        hostname: "two",
        machine: { operatingSystem: { name: "debian-gnu-linux" } },
      },
    ]),
  ).toThrow('Distinct values produce the same Ansible group name "netdoc_os_debian_gnu_linux".');
});
