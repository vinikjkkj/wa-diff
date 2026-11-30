__d(
  "isMAIBALWIFormApplyEnabled",
  ["LWIMAIBACopilotGating", "qex", "readMAIBALWIFormSyncQEParam"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return (
        o("LWIMAIBACopilotGating").isCopilotEntryEnabled() &&
        o("readMAIBALWIFormSyncQEParam").readMAIBALWIFormSyncQEParam(
          function () {
            return r("qex")._("4691");
          },
        )
      );
    }
    l.default = e;
  },
  98,
);
