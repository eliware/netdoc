import edgeLine from "../edge-line.mjs";
import segmentLabel from "../segment-label.mjs";
import wirelessProfileSegments from "../wireless/profiles.mjs";

export default function buildSegmentEdges(interfaceNodeId, networkInterface, context) {
  const segmentIds = new Set([
    networkInterface.segmentId,
    ...(networkInterface.wireless?.broadcasts ?? []).map(({ segmentId }) => segmentId),
    ...wirelessProfileSegments(networkInterface, context),
  ]);
  const edges = [];
  for (const segmentId of segmentIds) {
    const segmentNodeId = context.objectNodeById.get(segmentId);
    if (segmentNodeId)
      edges.push(
        edgeLine(
          interfaceNodeId,
          segmentNodeId,
          segmentLabel(networkInterface, segmentId, context),
        ),
      );
  }
  return edges;
}
