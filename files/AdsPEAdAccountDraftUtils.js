__d(
  "AdsPEAdAccountDraftUtils",
  ["ExecutionEnvironment", "URI"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = "use_ad_account_draft";
    function c(t) {
      if (!(e || (e = r("ExecutionEnvironment"))).canUseDOM) return null;
      var n = new (s || (s = r("URI")))(window.location.href).getQueryData()[t];
      return n == null ? null : String(n);
    }
    function d() {
      return c(u) != null;
    }
    function m() {
      return c(u) === "1";
    }
    ((l.USE_PARAM = u),
      (l.hasAdAccountDraftParam = d),
      (l.isAdAccountDraftRequested = m));
  },
  98,
);
