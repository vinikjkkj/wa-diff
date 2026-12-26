__d(
  "UnicodeBidiGlobalDirection",
  ["Locale", "UnicodeBidiDirection", "UnicodeBidiGlobalDirectionCore"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    ((r("UnicodeBidiGlobalDirectionCore").initDir = function () {
      r("UnicodeBidiGlobalDirectionCore").setDir(
        o("Locale").isRTL()
          ? o("UnicodeBidiDirection").RTL
          : o("UnicodeBidiDirection").LTR,
      );
    }),
      (l.default = r("UnicodeBidiGlobalDirectionCore")));
  },
  98,
);
