import { expect, test } from "@jest/globals";
import buildAnsibleHostVariables from "../../src/ansible-inventory/host-variables.mjs";

test("maps allowed machine fields into host variables", () => {
  const variables = buildAnsibleHostVariables(
    {
      kind: "physical-machine",
      name: "NAS",
      id: 42n,
      username: "root",
      roles: ["Storage Host", "backup"],
      operatingSystem: { name: "Debian GNU/Linux", version: "12.8" },
      applications: [
        {
          name: "nodejs",
          binds: [{ ip: "127.0.0.1", port: 8080n, proto: "tcp", description: "http" }],
          settings: { token: "private" },
        },
      ],
      interfaces: [{ addresses: [{ cidr: "192.0.2.1/24" }] }],
      notes: ["private note"],
      credentials: "private value",
    },
    true,
  );

  expect(variables).toEqual({
    netdoc_name: "NAS",
    netdoc_kind: "physical-machine",
    ansible_host: "NAS",
    ansible_user: "root",
    netdoc_id: "42",
    netdoc_roles: ["Storage Host", "backup"],
    netdoc_operating_system: { name: "Debian GNU/Linux", version: "12.8" },
    netdoc_applications: [
      {
        name: "nodejs",
        binds: [{ ip: "127.0.0.1", port: 8080, proto: "tcp", description: "http" }],
      },
    ],
  });
  expect(JSON.stringify(variables)).not.toContain("private");
});

test("omits the connection host and optional variables when values are absent", () => {
  expect(buildAnsibleHostVariables({ kind: "virtual-machine", name: "host" }, false)).toEqual({
    netdoc_name: "host",
    netdoc_kind: "virtual-machine",
  });
});

test("includes declared empty applications and an operating system without a version", () => {
  expect(
    buildAnsibleHostVariables(
      {
        kind: "physical-machine",
        name: "host",
        applications: [],
        operatingSystem: { name: "Alpine Linux" },
      },
      true,
    ),
  ).toEqual({
    netdoc_name: "host",
    netdoc_kind: "physical-machine",
    ansible_host: "host",
    netdoc_applications: [],
    netdoc_operating_system: { name: "Alpine Linux" },
  });
});
