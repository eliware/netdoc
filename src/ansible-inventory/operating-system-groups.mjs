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

function addGroup(groups, name, identity, hostname) {
  const existing = groups.get(name);
  if (existing && existing.identity !== identity)
    throw inventoryError(`Distinct values produce the same Ansible group name "${name}".`);
  if (existing) existing.hosts.push(hostname);
  else groups.set(name, { identity, hosts: [hostname] });
}

function normalizeGroupValue(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function inventoryError(message) {
  const error = new Error(message);
  error.code = "NETDOC_ANSIBLE_INVENTORY_DATA";
  return error;
}
