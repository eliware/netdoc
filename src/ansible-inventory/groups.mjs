import buildOperatingSystemGroups from "./operating-system-groups.mjs";
import addGroup from "./group/add.mjs";
import normalizeGroupValue from "./group/value.mjs";

export default function buildAnsibleGroups(hosts) {
  const groups = new Map();
  for (const { machine, hostname } of hosts) {
    addGroup(groups, `netdoc_${machine.kind.replaceAll("-", "_")}`, machine.kind, hostname);
    for (const role of machine.roles ?? [])
      addGroup(groups, `netdoc_role_${normalizeGroupValue(role)}`, role, hostname);
    for (const application of machine.applications ?? [])
      addGroup(
        groups,
        `netdoc_application_${normalizeGroupValue(application.name)}`,
        application.name,
        hostname,
      );
  }
  return {
    ...Object.fromEntries([...groups].map(([name, group]) => [name, { hosts: group.hosts }])),
    ...buildOperatingSystemGroups(hosts),
  };
}
