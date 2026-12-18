import createDiagnostic from "../../../diagnostics.mjs";
import wirelessProfileSegmentIds from "../../wireless/profile/segment-ids.mjs";

export default function validateOverlayUnderlay(
  networkInterface,
  endpoint,
  index,
  record,
  entitiesById,
) {
  const underlaySegmentId = record.data.encapsulation.underlaySegmentId;
  const segmentIds = [
    networkInterface.segmentId,
    ...(networkInterface.wireless?.broadcasts ?? []).map(({ segmentId }) => segmentId),
    ...wirelessProfileSegmentIds(networkInterface, entitiesById),
  ].filter((id) => id !== undefined);
  if (
    underlaySegmentId === undefined ||
    segmentIds.length === 0 ||
    segmentIds.includes(underlaySegmentId)
  )
    return [];
  return [
    createDiagnostic(
      record.file,
      `/encapsulation/endpoints/${index}/interfaceName`,
      record.data.id,
      `Interface '${endpoint.interfaceName}' does not use the referenced underlay segment.`,
      "Use an interface on the referenced underlay segment.",
    ),
  ];
}
