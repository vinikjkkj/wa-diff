__d(
  "adsCFIsQuickCreateModeEnabledSelector",
  ["AdsCFApplicationStore", "AdsCFApplicationUtils", "adsCreateStoreSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateStoreSelector")(
        [r("AdsCFApplicationStore")],
        function () {
          return o("AdsCFApplicationUtils").isQuickCreateMode(
            r("AdsCFApplicationStore").getState().creationExperienceMode,
          );
        },
        { name: i.id },
      ),
      s = e;
    l.default = s;
  },
  98,
);
