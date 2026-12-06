import createDiagnostic from "../../../diagnostics.mjs";
import parseAddress from "../../../ip-addresses.mjs";

export default function validateLoadBalancerAddressPoolRanges(records) {
  return records.flatMap((record) => {
    const pools = record.data.networking?.loadBalancing?.addressPools ?? [];
    return pools.flatMap((pool, index) => {
      if (typeof pool.start !== "string" || typeof pool.end !== "string") return [];
      const start = parseAddress(pool.start);
      const end = parseAddress(pool.end);
      if (!start || !end || pool.start.includes("/") || pool.end.includes("/")) return [];

      const pointer = `/networking/loadBalancing/addressPools/${index}/start`;
      if (start.version !== end.version)
        return [
          createDiagnostic(
            record.file,
            pointer,
            record.data.id,
            "Address pool range endpoints must use the same IP version.",
            "Use IPv4 for both endpoints or IPv6 for both endpoints.",
          ),
        ];
      if (start.integer > end.integer)
        return [
          createDiagnostic(
            record.file,
            pointer,
            record.data.id,
            "Address pool range start must not exceed its end.",
            "Set start to an address that is less than or equal to end.",
          ),
        ];
      return [];
    });
  });
}
