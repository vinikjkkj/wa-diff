__d(
  "readMAIBALWIFormSyncQEParam",
  ["FBLogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = !1;
    function s(t) {
      try {
        return t() === !0;
      } catch (t) {
        return (
          e ||
            ((e = !0),
            r("FBLogger")("maiba_lwi_form_sync", "qe_value_unavailable")
              .catching(r("getErrorSafe")(t))
              .warn("A form sync QE value never reached the client")),
          !1
        );
      }
    }
    function u() {
      e = !1;
    }
    ((l.readMAIBALWIFormSyncQEParam = s),
      (l.resetMAIBALWIFormSyncQEParamWarningForTest = u));
  },
  98,
);
