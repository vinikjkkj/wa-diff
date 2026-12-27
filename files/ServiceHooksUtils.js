__d(
  "ServiceHooksUtils",
  ["WhatsAppBizxPlatformTypeConfig"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t) {
      var e, n;
      return (e =
        (n = o("WhatsAppBizxPlatformTypeConfig").getPlatformConfig(t)) == null
          ? void 0
          : n.addPhoneSource) != null
        ? e
        : "OTHER";
    };
    l.getQuerySource = e;
  },
  98,
);
