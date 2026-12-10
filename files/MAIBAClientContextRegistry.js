__d(
  "MAIBAClientContextRegistry",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = null;
    function l(t, n) {
      var r = { getter: t, scope: n };
      return (
        (e = r),
        function () {
          e === r && (e = null);
        }
      );
    }
    function s() {
      var t, n;
      return (t = (n = e) == null ? void 0 : n.getter) != null ? t : null;
    }
    function u() {
      var t, n;
      return (t = (n = e) == null ? void 0 : n.scope) != null ? t : null;
    }
    ((i.registerMAIBAClientContextGetter = l),
      (i.getRegisteredMAIBAClientContextGetter = s),
      (i.getRegisteredMAIBAClientContextScope = u));
  },
  66,
);
