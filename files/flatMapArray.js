__d(
  "flatMapArray",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t) {
      for (var n = [], r = 0; r < e.length; r++) {
        var o = t.call(e, e[r], r);
        if (Array.isArray(o)) n.push.apply(n, o);
        else if (o != null) {
          var a = new TypeError(
            'flatMapArray: Callback must return an array or null, received "' +
              o.toString() +
              '" instead',
          );
          throw (a.stack, a);
        }
      }
      return n;
    }
    i.default = e;
  },
  66,
);
