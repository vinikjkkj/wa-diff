__d(
  "memoizeLastByArgs",
  ["shallowArrayEqual"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = null,
        o = function () {
          for (
            var t = n, o = arguments.length, a = new Array(o), i = 0;
            i < o;
            i++
          )
            a[i] = arguments[i];
          if (t != null && r("shallowArrayEqual")(a, t.args)) return t.ret;
          var l = e.apply(void 0, a);
          return (
            n == null ? (n = { args: a, ret: l }) : ((n.args = a), (n.ret = l)),
            l
          );
        };
      return o;
    }
    l.default = e;
  },
  98,
);
