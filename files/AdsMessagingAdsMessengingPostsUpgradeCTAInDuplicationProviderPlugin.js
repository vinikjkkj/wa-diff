__d(
  "AdsMessagingAdsMessengingPostsUpgradeCTAInDuplicationProviderPlugin",
  [
    "AdsExistingPostCTAUtils",
    "AdsMessengingPostsUpgradeCTAInDuplicationDataManager",
    "LoadObjectMap",
    "isFalsey",
    "promiseDone",
    "promiseLoadObjects",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        initialState: function (t) {
          return r("LoadObjectMap").create(function (e) {
            var n = new Map(),
              a = new Map();
            if (
              (e.forEach(function (e) {
                var t = o(
                  "AdsExistingPostCTAUtils",
                ).maybeGetPostIDFromObjectStoryID(e);
                r("isFalsey")(t) || a.set(e, t);
              }),
              a.size > 0)
            ) {
              var i = r(
                "AdsMessengingPostsUpgradeCTAInDuplicationDataManager",
              ).getPostsUpgraded(Array.from(a.values()));
              a.forEach(function (e, t) {
                n.set(
                  t,
                  i.then(function (t) {
                    return t[e];
                  }),
                );
              });
            }
            r("promiseDone")(r("promiseLoadObjects")(n), function (e) {
              t(function (t) {
                return t.merge(e);
              });
            });
          });
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
