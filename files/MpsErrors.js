__d(
  "MpsErrors",
  ["WmiErrorDomain"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = { initialised_twice: {}, invariant: {}, used_before_init: {} },
      s = {
        all_sources_failed: { retryable: !0, severity: "mustfix" },
        backup_enqueue_failed: { retryable: !0, severity: "mustfix" },
        bridge_unreachable: { retryable: !0, severity: "warn" },
        download_failed: { retryable: !0, severity: "mustfix" },
        eb_fetch_timeout: { retryable: !0, severity: "warn" },
        entity_decryption_failed: { retryable: !1, severity: "mustfix" },
        infra: { retryable: !0, severity: "warn" },
        payload_incomplete: { retryable: !1, severity: "warn" },
        protobuf_malformed: { retryable: !1, severity: "warn" },
        purge_failed: { retryable: !0, severity: "mustfix" },
        read_failed: { retryable: !0, severity: "mustfix" },
        receiver_fetch_malformed: { retryable: !1, severity: "warn" },
        store_init_failed: { retryable: !1, severity: "mustfix" },
        ui_update_failed: { retryable: !1, severity: "mustfix" },
        unsupported_payload: { retryable: !1, severity: "warn" },
        write_failed: { retryable: !0, severity: "mustfix" },
        xma_invalid: { retryable: !1, severity: "warn" },
      },
      u = o("WmiErrorDomain").defineErrorDomain("mps", {
        bug: e,
        infra: s,
        infraFallback: "infra",
      });
    l.MpsErrors = u;
  },
  98,
);
