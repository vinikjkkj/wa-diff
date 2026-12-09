__d(
  "previousProfileIdForToastSessionStorage",
  ["WebStorage"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        get: function () {
          var t;
          return (t = (e || (e = r("WebStorage"))).getSessionStorage()) == null
            ? void 0
            : t.getItem("previous_profile_id");
        },
        remove: function () {
          var t;
          (t = (e || (e = r("WebStorage"))).getSessionStorage()) == null ||
            t.removeItem("previous_profile_id");
        },
        set: function (n) {
          (e || (e = r("WebStorage"))).setItemGuarded(
            e.getSessionStorage(),
            "previous_profile_id",
            n,
          );
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
