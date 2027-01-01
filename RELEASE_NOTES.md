# Release Notes

## 27.0.0 — 2027-01-01

### Changed

- Set the package version to 27.0.0 and update `@eliware/common` and `@eliware/test` to 27.0.0.
- Refresh outdated dependencies and update the project license label to lowercase `eliware`.
- Support Enterprise Linux only and remove Windows-specific support and test references.
- Use notification-only Knit workflows for pushes and version tags. Keep no deployment targets.
- Keep CLI behavior compatible with the existing inventory format.

### Fixed

- Convert embedded IPv4 suffixes into IPv6 groups through a focused helper.

## 20.1.0 — 2026-12-18

### Changed

- Update `@eliware/common` and `@eliware/test` to 20.1.0.
- Remove the NAS deployment target. Push events run only the development deployment.

### Fixed

- Reject invalid CIDR prefixes and IDs written as floating-point values.
- Reject unsupported object kinds and malformed interfaces without crashing validation.
- Reject cyclic YAML aliases and omit source lines from YAML parse errors.
- Validate access-point references across the full signed 64-bit ID range.

## 19.0.0 — 2026-12-12

### Changed

- Describe its CLI features in the package summary and keywords.

## 17.0.0 — 2026-12-06

### Changed

- Upgrade `@eliware/common` and `@eliware/test` to 17.0.0.
- Set the package version to 17.0.0 and update repository directives to 17.0.
- Refactor Ansible host selection and operating-system grouping into focused modules.
- Remove generic Operations and release approval instructions from user documentation.
- Add examples for CIDR and inclusive address pool ranges.

### Fixed

- Reject load-balancer address ranges with reversed endpoints or different IP versions.

## 15.2.3 — 2026-11-28

### Changed

- Update `@eliware/common` to 15.2.0 and refresh locked dependency versions.
- Set the package version to 15.2.3.

### Fixed

- Serialize application listener ports as JSON numbers in Ansible inventory output.

## 15.2.2 — 2026-11-27

### Added

- Record declared applications and network listeners on physical and virtual machines.
- Add Ansible application groups and expose application names and listeners as host variables.
- Validate application names, duplicate names, listener addresses, ports, protocols, and descriptions.

### Changed

- Document application inventory fields and Ansible output.
- Refine repository guidance and keep detailed command instructions in the CLI guide.
- Move MAC address normalization and wireless profile checks into focused modules.
- Set the package version to 15.2.2 and refresh locked dependency versions.

### Fixed

- Report repeated MAC and overlapping IP addresses on segments inferred from wireless client profiles.
- Keep conflicted address ranges in validation so later overlapping assignments also fail.

## 15.2.1 — 2026-11-25

### Added

- Accept an inventory path as an argument to Ansible commands. Do not require an environment variable.

### Changed

- Require an IPv4 address for each BGP router ID. Accept IPv4 or IPv6 addresses for BGP peers.
- Show device IDs with addresses for load-balancer targets in Mermaid graphs.
- Organize Ansible, DHCP, graph, and validation code into focused modules with matching tests.
- Set the package version to 15.2.1 and refresh `@types/node` to 26.6.11.

### Fixed

- Check wireless profile segments when validating VXLAN endpoint underlays and duplicate interface addresses.

## 15.2.0 — 2026-11-25

### Added

- Add `netdoc ansible inventory` to export validated machine inventory for Ansible.
- Add a NAS target to the Knit deployment checks.

### Changed

- Set the package version to 15.2.0 and update `@eliware/test` to 15.2.0.
- Split graph, validation, and wireless reference code into focused modules with matching tests.
- Use default exports for implementation modules.
- Allow only `.env.example` files in Git.

## 15.0.2 — 2026-10-27

### Changed

- Update `@eliware/common` and `@eliware/test` to 15.0.1.
- Organize DHCP and load-balancing address collection into focused modules.
- Keep load-balancer address collection separate from policy address collection.

## 15.0.1 — 2026-10-24

### Added

- Add mixed WPA2/WPA3 modes for personal and enterprise wireless networks.
- Add VXLAN segment fields for VNI, UDP port, MTU, encryption, underlay, and endpoints.
- Add graph links for listeners, load-balancer targets, wireless profiles, address pools, VRRP interfaces, and matched tunnel endpoints.
- Require `lastReviewed` on every inventory object.

### Changed

- Use `lastReviewed` for freshness reports. Remove per-source dates.
- Expand the end-user guide with Layer 2 ports, wireless, storage, VXLAN, graph, and validation details.
- Organize graph and validation code into focused modules with matching tests.

### Fixed

- Check VXLAN endpoint references and underlay interface segments.
- Preserve full 64-bit wireless controller IDs and parse scoped IPv6 addresses.
- Escape Mermaid delimiters in object and interface labels.
- Reject network prefixes in BGP router IDs and peer addresses.
- Record allowed DHCP lease/reservation pairs so later conflicts are found.
- Check virtual address ranges against other assignment types and allow repeated virtual ranges.

## 15.0.0 — 2026-10-24

### Added

- Add a report command that marks inventory source age as current or stale.
- Add a Mermaid topology command for network inventory.
- Add JSON output for validation results.
- Add Layer 2 port schemas for access ports, trunk ports, VLANs, PVIDs, and internal router ports.
- Add wireless schemas for SSIDs, radios, client profiles, management state, and controller references.
- Add DNS names linked to interface addresses.
- Add configured MTU values with positive 32-bit byte limits on interfaces.
- Add schema and validator checks for network references, interface addresses, port modes, and VLAN assignments.
- Add checks for wireless references, unique profiles, unique radio entries, and unique DNS names.

### Changed

- Set the package version to 15.0.0 and update the eliware test and common packages to v15.
- Use the Snowflake generator from `@eliware/common`.
- Group source modules and matching tests by responsibility.
- Use the canonical npm publishing workflow and fetch full Git history in CI.
- Load schemas from the published `specs/schema/` folder.
- Expand the CLI guide and end-user documentation.
- Align package metadata, repository directives, documentation, and workflows with eliware conventions.

### Fixed

- Reject imprecise schema integers and invalid network address values.
- Validate route targets, gateway hosts, network membership, and segment address ranges.
- Find conflicting interface addresses and MAC addresses on each segment.
- Validate wireless network references and address conflicts.
- Use correct IPv6 address expansion and compression.
- Clarify inventory source age limits and report invalid command arguments consistently.
- Clarify that invalid `checkedOn` dates stop the freshness report during validation.

## 12.0.0 — 2026-10-13

### Added

- Add a CLI guide for installation, commands, validation, errors, and package contents.
- Add published specification files and load schemas from `specs/schema/`.

### Changed

- Use `@eliware/test` v12 for project checks and package validation.
- Use v12 of `@eliware/common` and `@eliware/snowflake`.
- Include `specs/` in the published package.
- Apply the eliware repository conventions to project files and workflows.
- Set the Knit deployment path to `/eliware/netdoc` and the timeout to five minutes.
- Write end-user documentation in direct language.
- Split validator and schema code into focused modules with matching tests.
- Keep complete test coverage for the validator modules.

### Fixed

- Skip follow-on reference errors for records with schema errors.
- Normalize MAC addresses before NetDoc checks DHCP lease and reservation pairs.
- Check trunk PVID segments for untagged VLAN use.
- Reject CIDR prefixes in load balancer pool range endpoints.
- Find overlapping network ranges on each segment.
- Allow distinct host addresses inside the same subnet.
- Tighten checks for NAT values, IDs, interfaces, segments, and network values.

## 11.0.0 — 2026-10-09

### Added

- Add YAML schemas for physical machines, virtual machines, network devices, and network segments.
- Add schema rules for IDs, references, hardware, storage, and interfaces.
- Add network fields for routes, BGP, tunnels, firewall, NAT, address pools, DHCP, and Layer 2 announcements.
- Add fields for access mode, trunk mode, VLANs, PVIDs, and internal interfaces.
- Add a read-only `netdoc` command for help, version, YAML checks, and Snowflake IDs.
- Add `-n COUNT` to print multiple Snowflake IDs in one command.
- Check YAML syntax and object schemas before cross-file checks.
- Check positive signed 64-bit IDs and unique IDs across objects and interfaces.
- Check object, interface, machine-host, and network-peer references.
- Check reciprocal interface links and local interface names.
- Check interface membership, segment links, VLANs, tagged segments, and PVIDs.
- Check duplicate IP and MAC addresses on each network segment.
- Check interface addresses against segment networks. Check network prefixes and gateways.
- Report each error with its file and YAML path. Add an object ID and correction hint when known.
- Keep validation read-only. Do not connect to networks or write inventory files.
- Add user guidance and tests for the schemas and CLI.
