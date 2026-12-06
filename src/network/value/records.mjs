import validateNetworkAddressValues from "../../validate/network/address/collection.mjs";
import validateLoadBalancerAddressPoolRanges from "../load-balancing/address-pool/ranges.mjs";

export default function validateNetworkValues(records) {
  return [
    ...records.flatMap(validateNetworkAddressValues),
    ...validateLoadBalancerAddressPoolRanges(records),
  ];
}
