__d(
  "EBBridgedAPIHandler",
  ["EBAPI", "EBMinosErrors", "WmiWireRoute"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      getContactEpochHead: function () {
        return r("EBAPI").getContactEpochHead.apply(r("EBAPI"), arguments);
      },
      getMessageKeys: function (t) {
        return o("WmiWireRoute").wmiWireRoute(
          o("EBMinosErrors").EBMinosErrors,
          "getMessageKeys",
          t,
          function (e) {
            return r("EBAPI")
              .getMessageKeys(e)
              .then(function (e) {
                return e.success ? e.value : null;
              });
          },
          "message_keys_failed",
        );
      },
      isEbEnabledEbSwitch: function () {
        return r("EBAPI").isEbEnabledEbSwitch();
      },
    };
    l.ebapi = e;
  },
  98,
);
