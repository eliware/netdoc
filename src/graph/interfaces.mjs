import edgeLine from "./edge-line.mjs";
import buildConnectionEdges from "./interface/connections.mjs";
import buildSegmentEdges from "./interface/segments.mjs";

export default function buildInterfaceEdges(context) {
  const edges = [];
  for (const [recordIndex, record] of context.records.entries()) {
    for (const [interfaceIndex, networkInterface] of (record.data.interfaces ?? []).entries()) {
      const interfaceNodeId = `interface_${recordIndex}_${interfaceIndex}`;
      const objectNodeId = context.objectNodeByRecord.get(record);
      edges.push(edgeLine(objectNodeId, interfaceNodeId, "interface", "-.->"));
      edges.push(...buildSegmentEdges(interfaceNodeId, networkInterface, context));
      edges.push(...buildConnectionEdges(interfaceNodeId, networkInterface, context));
    }
  }
  return edges;
}
