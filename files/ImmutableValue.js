__d(
  "ImmutableValue",
  ["invariant", "isNode"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "_DONT_EVER_TYPE_THIS_SECRET_KEY",
      u = Math.random(),
      c = (function () {
        function e(t) {
          t === e.$1 || s(0, 5608);
        }
        return (
          (e.mergeAllPropertiesInto = function (t, n) {
            for (var e = n.length, r = 0; r < e; r++) Object.assign(t, n[r]);
          }),
          (e.deepFreezeRootNode = function (n) {
            if (!r("isNode")(n)) {
              Object.freeze(n);
              for (var t in n)
                Object.prototype.hasOwnProperty.call(n, t) &&
                  e.recurseDeepFreeze(n[t]);
              Object.seal(n);
            }
          }),
          (e.recurseDeepFreeze = function (n) {
            if (!(r("isNode")(n) || !e.shouldRecurseFreeze(n))) {
              Object.freeze(n);
              for (var t in n)
                Object.prototype.hasOwnProperty.call(n, t) &&
                  e.recurseDeepFreeze(n[t]);
              Object.seal(n);
            }
          }),
          (e.shouldRecurseFreeze = function (n) {
            return typeof n == "object" && !(n instanceof e) && n !== null;
          }),
          e
        );
      })();
    ((c.$1 = u), (c[e] = u), (l.default = c));
  },
  98,
);
