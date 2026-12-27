__d(
  "SignalsS2SSetUpSetScreenReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return n.settingsEntry != null
            ? { screen: n.screen, settingsEntry: n.settingsEntry }
            : { screen: n.screen };
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
