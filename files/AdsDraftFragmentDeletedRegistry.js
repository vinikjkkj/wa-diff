__d(
  "AdsDraftFragmentDeletedRegistry",
  ["err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 100,
      s = 33,
      u =
        "suppressed: AdDraftFragment load skipped, already deleted by publish",
      c = 5e3,
      d = new Set();
    function m(e) {
      for (
        e.forEach(function (e) {
          (d.delete(e), d.add(e));
        });
        d.size > c;
      ) {
        var t = d.values().next().value;
        if (t == null) break;
        d.delete(t);
      }
    }
    function p(e) {
      return d.has(e);
    }
    function _() {
      var t = r("err")(u);
      return ((t.code = e), (t.error_subcode = s), (t.is_js_error = !0), t);
    }
    function f() {
      d.clear();
    }
    ((l.recordDeleted = m),
      (l.isDeleted = p),
      (l.buildDeletedError = _),
      (l.resetForTests = f));
  },
  98,
);
