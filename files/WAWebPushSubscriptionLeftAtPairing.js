__d(
  "WAWebPushSubscriptionLeftAtPairing",
  ["WAWebODS"],
  function (t, n, r, o, a, i, l) {
    var e = new Map([
      [
        "record_missing.granted",
        function () {
          return r("WAWebODS").incr(
            "web.push_subscription.left_at_pairing.record_missing.permission_granted",
          );
        },
      ],
      [
        "record_missing.denied",
        function () {
          return r("WAWebODS").incr(
            "web.push_subscription.left_at_pairing.record_missing.permission_denied",
          );
        },
      ],
      [
        "record_missing.default",
        function () {
          return r("WAWebODS").incr(
            "web.push_subscription.left_at_pairing.record_missing.permission_default",
          );
        },
      ],
      [
        "record_other_endpoint.granted",
        function () {
          return r("WAWebODS").incr(
            "web.push_subscription.left_at_pairing.record_other_endpoint.permission_granted",
          );
        },
      ],
      [
        "record_other_endpoint.denied",
        function () {
          return r("WAWebODS").incr(
            "web.push_subscription.left_at_pairing.record_other_endpoint.permission_denied",
          );
        },
      ],
      [
        "record_other_endpoint.default",
        function () {
          return r("WAWebODS").incr(
            "web.push_subscription.left_at_pairing.record_other_endpoint.permission_default",
          );
        },
      ],
      [
        "record_same_endpoint.granted",
        function () {
          return r("WAWebODS").incr(
            "web.push_subscription.left_at_pairing.record_same_endpoint.permission_granted",
          );
        },
      ],
      [
        "record_same_endpoint.denied",
        function () {
          return r("WAWebODS").incr(
            "web.push_subscription.left_at_pairing.record_same_endpoint.permission_denied",
          );
        },
      ],
      [
        "record_same_endpoint.default",
        function () {
          return r("WAWebODS").incr(
            "web.push_subscription.left_at_pairing.record_same_endpoint.permission_default",
          );
        },
      ],
    ]);
    function s(t, n) {
      var r,
        o,
        a,
        i = u(t, n),
        l =
          (r = (o = window.Notification) == null ? void 0 : o.permission) !=
          null
            ? r
            : "default";
      (a = e.get(i + "." + l)) == null || a();
    }
    function u(e, t) {
      return t == null
        ? "record_missing"
        : t === e
          ? "record_same_endpoint"
          : "record_other_endpoint";
    }
    l.countPushSubscriptionLeftAtPairing = s;
  },
  98,
);
