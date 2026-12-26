__d(
  "adsCTVPlacementEligibilityDataStoreThunkSelector",
  [
    "LoadObject",
    "adsCreateSelector",
    "adsCreateStoreThunkSelector",
    "cr:35365",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e =
      n("cr:35365") == null
        ? r("adsCreateSelector")(
            [],
            function () {
              return function (e) {
                return r("LoadObject").withValue(null, {
                  creatorModuleID: i.id,
                });
              };
            },
            { name: i.id },
          )
        : r("adsCreateStoreThunkSelector")(n("cr:35365"), function (e) {
            return n("cr:35365").get(e);
          });
    l.default = e;
  },
  98,
);
