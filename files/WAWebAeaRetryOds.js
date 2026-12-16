__d(
  "WAWebAeaRetryOds",
  ["WAWebODS"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      try {
        e: {
          if (e === "eligible") {
            r("WAWebODS").incr(
              "web.aea.retry.primary_before_delivery.eligible",
            );
            break e;
          }
          if (e === "blocked_range_evidence") {
            r("WAWebODS").incr(
              "web.aea.retry.primary_before_delivery.blocked_range_evidence",
            );
            break e;
          }
          if (e === "blocked_observed_key_change") {
            r("WAWebODS").incr(
              "web.aea.retry.primary_before_delivery.blocked_observed_key_change",
            );
            break e;
          }
          if (e === "blocked_identity_unknown") {
            r("WAWebODS").incr(
              "web.aea.retry.primary_before_delivery.blocked_identity_unknown",
            );
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        }
      } catch (e) {}
    }
    l.incrAeaPrimaryRetryOds = e;
  },
  98,
);
