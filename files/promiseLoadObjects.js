__d(
  "promiseLoadObjects",
  ["LoadObject", "Promise"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      return new (e || (e = n("Promise")))(function (e) {
        var n = new Map();
        function o() {
          n.size === t.size && e(n);
        }
        var a = function () {
          var e = l[0],
            t = l[1];
          t.then(function (t) {
            (n.set(e, r("LoadObject").withValue(t, { creatorModuleID: i.id })),
              o());
          }).catch(function (t) {
            (n.set(e, r("LoadObject").withError(t, { creatorModuleID: i.id })),
              o());
          });
        };
        for (var l of t) a();
      });
    }
    l.default = s;
  },
  98,
);
