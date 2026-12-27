__d(
  "PartnerIntegrationFBConvServiceInstanceTypeEnum",
  ["$InternalEnum"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("$InternalEnum").Mirrored([
      "AWS_ECS",
      "AWS_EKS",
      "AWS_LCS",
      "GCP_CLOUD_RUN",
      "GCP_GKE",
      "MPC",
      "NOT_SET",
    ]);
    function l(t) {
      return t === e.GCP_GKE || t === e.GCP_CLOUD_RUN;
    }
    ((i.PartnerIntegrationFBConvServiceInstanceTypeEnum = e),
      (i.isGCPInstanceType = l));
  },
  66,
);
