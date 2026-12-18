import createDiagnostic from "../../../diagnostics.mjs";
import validateOverlayUnderlay from "./underlay.mjs";

const endpointKinds = ["physical-machine", "virtual-machine", "network-device"];

export default function validateOverlayEndpointInterfaces(endpoints, record, entitiesById) {
  return endpoints.flatMap((endpoint, index) => {
    if (endpoint.interfaceName === undefined) return [];
    const target = entitiesById.get(endpoint.nodeId);
    if (!target || target.invalid || !endpointKinds.includes(target.kind)) return [];
    const interfaces = target.record.data.interfaces ?? [];
    const networkInterface = interfaces.find((item) => item.name === endpoint.interfaceName);
    if (!networkInterface)
      return [
        createDiagnostic(
          record.file,
          `/encapsulation/endpoints/${index}/interfaceName`,
          record.data.id,
          `Interface name '${endpoint.interfaceName}' does not exist on the referenced object.`,
          "Use the name of an interface on the referenced object.",
        ),
      ];
    return validateOverlayUnderlay(networkInterface, endpoint, index, record, entitiesById);
  });
}
