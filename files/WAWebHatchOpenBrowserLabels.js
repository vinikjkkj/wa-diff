__d(
  "WAWebHatchOpenBrowserLabels",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t,
        n =
          (t = e.browserTaskConfirmation) == null
            ? void 0
            : t.actionLabel.trim(),
        r = s._(/*BTDS*/ "");
      if (n != null && n !== "") return { pill: n, plain: n };
      var o =
        e.payloadType === "browser_checkout" ||
        e.payloadType === "stripe_link_checkout";
      return { pill: o ? s._(/*BTDS*/ "") : r, plain: r };
    }
    l.hatchOpenBrowserLabels = e;
  },
  226,
);
