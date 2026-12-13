import inventoryError from "../errors.mjs";

export default function addGroup(groups, name, identity, hostname) {
  const existing = groups.get(name);
  if (existing && existing.identity !== identity)
    throw inventoryError(`Distinct values produce the same Ansible group name "${name}".`);
  if (existing) existing.hosts.push(hostname);
  else groups.set(name, { identity, hosts: [hostname] });
}
