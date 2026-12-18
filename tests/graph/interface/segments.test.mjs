import { expect, test } from "@jest/globals";
import createGraphContext from "../../../src/graph/context.mjs";
import buildSegmentEdges from "../../../src/graph/interface/segments.mjs";

test("links known segments once across direct and wireless assignments", () => {
  const networkInterface = {
    name: "radio0",
    segmentId: 1n,
    wireless: { broadcasts: [{ segmentId: 1n, wirelessNetworkId: 3n }] },
  };
  const context = createGraphContext([
    { data: { kind: "network-segment", id: 1n } },
    { data: { kind: "wireless-network", id: 3n, name: "example" } },
  ]);
  expect(buildSegmentEdges("interface_0_0", networkInterface, context)).toEqual([
    "interface_0_0 -->|radio0 / broadcast example| object_0",
  ]);
});

test("skips segments without graph nodes", () => {
  expect(buildSegmentEdges("interface_0_0", { segmentId: 9n }, createGraphContext([]))).toEqual([]);
});
