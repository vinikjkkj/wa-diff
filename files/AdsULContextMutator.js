__d(
  "AdsULContextMutator",
  ["AdsULToggleBase", "ErrorGuard", "emptyFunction"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function (t) {
        function n(n) {
          var o;
          return (
            (o = t.call(this, n) || this),
            (o.$AdsULContextMutator$p_1 = (e || (e = r("ErrorGuard"))).guard(
              n.contextDataFn || r("emptyFunction").thatReturnsNull,
            )),
            o
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var o = n.prototype;
        return (
          (o.getContextDataFn = function () {
            return this.$AdsULContextMutator$p_1;
          }),
          (o.getContextData = function () {
            var e = this.getContextDataFn();
            return e();
          }),
          (o.mutate = function (t, n, r) {
            if (!this.isEnabled()) return r;
            var e = this.getContextData();
            return babelHelpers.extends({}, r, e);
          }),
          n
        );
      })(r("AdsULToggleBase"));
    l.default = s;
  },
  98,
);
