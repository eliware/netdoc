import { expect, test } from "@jest/globals";
import buildAnsibleHosts from "../../src/ansible-inventory/hosts.mjs";

test("selects machine records and assigns hostnames", () => {
  const result = buildAnsibleHosts([
    { data: { kind: "physical-machine", name: "NAS" } },
    { data: { kind: "virtual-machine", name: "worker-1" } },
    { data: { kind: "network-device", name: "switch" } },
  ]);

  expect(
    result.hosts.map(({ machine, hostname, uniqueName }) => ({
      name: machine.name,
      hostname,
      uniqueName,
    })),
  ).toEqual([
    { name: "NAS", hostname: "NAS", uniqueName: true },
    { name: "worker-1", hostname: "worker-1", uniqueName: true },
  ]);
});

test("uses IDs for case-insensitive duplicate names", () => {
  const result = buildAnsibleHosts([
    { data: { kind: "physical-machine", name: "Host", id: 1n } },
    { data: { kind: "virtual-machine", name: "host", id: 2n } },
  ]);

  expect(
    result.hosts.map(({ machine, hostname, uniqueName }) => [machine.name, hostname, uniqueName]),
  ).toEqual([
    ["Host", "Host_1", false],
    ["host", "host_2", false],
  ]);
});

test("rejects duplicate machine names when a record lacks an ID", () => {
  expect(() =>
    buildAnsibleHosts([
      { data: { kind: "physical-machine", name: "Host", id: 1n } },
      { data: { kind: "virtual-machine", name: "host" } },
    ]),
  ).toThrow('Machine name "host" collides and the record has no ID.');
});

test("rejects hostnames that collide after adding record IDs", () => {
  expect(() =>
    buildAnsibleHosts([
      { data: { kind: "physical-machine", name: "Host", id: 9n } },
      { data: { kind: "virtual-machine", name: "host", id: 10n } },
      { data: { kind: "physical-machine", name: "Host_9" } },
    ]),
  ).toThrow('Generated inventory hostname "Host_9" is not unique.');
});

test("returns no hosts for records without machine kinds", () => {
  expect(buildAnsibleHosts([{ data: { kind: "network-device", name: "switch" } }])).toEqual({
    hosts: [],
    hostvars: Object.create(null),
  });
});
