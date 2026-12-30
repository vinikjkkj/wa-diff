__d(
  "LaminarRefetchProvider",
  ["invariant", "AdsDataAtomShared", "Laminar", "LaminarProvider"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t, n, a, i, l) {
      var u = o("LaminarProvider").create(e, n, a, i, l),
        c = null,
        d = function (t) {
          (c != null || s(0, 5463), c.dispatch({ reducer: t }));
        },
        m = function () {
          return u.select(r("AdsDataAtomShared").getAlteredState());
        },
        p = Object.assign(
          m,
          babelHelpers.extends({}, u, {
            refetch: function (n) {
              return t(d, n);
            },
          }),
        );
      return (
        (c = o("Laminar").__createAction(
          function () {
            return [
              o("Laminar").__createReducer(
                {
                  reduce: function (t, n) {
                    return n.reducer(t);
                  },
                },
                u,
                {},
                n + "QuerySetStateReducer",
              ),
            ];
          },
          function () {
            return [];
          },
          n + "QuerySetStateAction",
          void 0,
          void 0,
          l,
        )),
        p
      );
    }
    l.create = e;
  },
  98,
);
