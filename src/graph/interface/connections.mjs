import edgeLine from "../edge-line.mjs";

export default function buildConnectionEdges(interfaceNodeId, networkInterface, context) {
  const peerId = networkInterface.connectsTo;
  if (peerId === undefined) return [];
  const peer = context.interfaceById.get(peerId);
  if (!peer) return [];
  const key = [interfaceNodeId, peer.nodeId].sort().join(":");
  if (context.connectionKeys.has(key)) return [];
  context.connectionKeys.add(key);
  return [
    edgeLine(
      interfaceNodeId,
      peer.nodeId,
      `${networkInterface.name} ↔ ${peer.networkInterface.name}`,
      "---",
    ),
  ];
}
