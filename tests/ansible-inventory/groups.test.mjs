import { expect, test } from "@jest/globals";
import buildAnsibleGroups from "../../src/ansible-inventory/groups.mjs";

test("builds normalized groups from machine types, systems, roles, and applications", () => {
  expect(
    buildAnsibleGroups([
      {
        hostname: "NAS",
        machine: {
          kind: "physical-machine",
          roles: ["Storage Host", "backup"],
          applications: [{ name: "nodejs", binds: [] }],
          operatingSystem: { name: "Debian GNU/Linux", version: "12.8" },
        },
      },
      {
        hostname: "nas backup",
        machine: {
          kind: "physical-machine",
          roles: ["Storage Host"],
          applications: [{ name: "node-js", binds: [] }],
          operatingSystem: { name: "Debian GNU/Linux", version: "12.8" },
        },
      },
      {
        hostname: "worker-1",
        machine: {
          kind: "virtual-machine",
          roles: [],
          operatingSystem: { name: "Alpine Linux" },
        },
      },
      { hostname: "switch", machine: { kind: "network-device" } },
    ]),
  ).toEqual({
    netdoc_physical_machine: { hosts: ["NAS", "nas backup"] },
    netdoc_os_debian_gnu_linux_12_8: { hosts: ["NAS", "nas backup"] },
    netdoc_role_storage_host: { hosts: ["NAS", "nas backup"] },
    netdoc_role_backup: { hosts: ["NAS"] },
    netdoc_application_nodejs: { hosts: ["NAS"] },
    netdoc_application_node_js: { hosts: ["nas backup"] },
    netdoc_virtual_machine: { hosts: ["worker-1"] },
    netdoc_os_alpine_linux: { hosts: ["worker-1"] },
    netdoc_network_device: { hosts: ["switch"] },
  });
});

test("rejects distinct roles that normalize to the same group", () => {
  expect(() =>
    buildAnsibleGroups([
      { hostname: "one", machine: { kind: "physical-machine", roles: ["Web-App"] } },
      { hostname: "two", machine: { kind: "physical-machine", roles: ["web app"] } },
    ]),
  ).toThrow('Distinct values produce the same Ansible group name "netdoc_role_web_app".');
});

test("replaces non-ASCII letters with underscores during normalization", () => {
  expect(
    buildAnsibleGroups([
      { hostname: "one", machine: { kind: "physical-machine", roles: ["Róuter"] } },
    ]),
  ).toEqual({
    netdoc_physical_machine: { hosts: ["one"] },
    netdoc_role_r_uter: { hosts: ["one"] },
  });
});
