__d(
  "isMAIBALWIFormDirectApplyEnabled",
  ["isMAIBALWIFormApplyEnabled", "qex", "readMAIBALWIFormSyncQEParam"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return (
        r("isMAIBALWIFormApplyEnabled")() &&
        o("readMAIBALWIFormSyncQEParam").readMAIBALWIFormSyncQEParam(
          function () {
            return r("qex")._("4891");
          },
        )
      );
    }
    l.default = e;
  },
  98,
);
