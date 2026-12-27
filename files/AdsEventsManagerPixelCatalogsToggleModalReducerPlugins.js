__d(
  "AdsEventsManagerPixelCatalogsToggleModalReducerPlugins",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, n, { isModalShown: !0 });
        },
      },
      l = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            catalogs: [],
            isModalShown: !1,
          });
        },
      };
    ((i.onModalOpen = e), (i.onModalClose = l));
  },
  66,
);
