import addGroup from "./group/add.mjs";
import normalizeGroupValue from "./group/value.mjs";

export default function buildOperatingSystemGroups(hosts) {
  const groups = new Map();
  for (const { machine, hostname } of hosts) {
    const operatingSystem = machine.operatingSystem;
    if (operatingSystem === undefined) continue;
    const version = operatingSystem.version;
    const groupName = `netdoc_os_${normalizeGroupValue(operatingSystem.name)}${
      version === undefined ? "" : `_${normalizeGroupValue(version)}`
    }`;
    const identity = JSON.stringify([operatingSystem.name, version ?? null]);
    addGroup(groups, groupName, identity, hostname);
  }
  return Object.fromEntries([...groups].map(([name, group]) => [name, { hosts: group.hosts }]));
}
