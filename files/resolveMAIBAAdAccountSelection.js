__d(
  "resolveMAIBAAdAccountSelection",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = { account_status: null, currency: null, id: null, name: null };
    function l(t) {
      var n = t.accounts,
        r = t.currentAdAccountId,
        o = t.fetchedAdAccount,
        a = t.isUserLoggedInToAdAccount,
        i = t.lwiDefaultAdAccount,
        l = t.shouldFallbackToRandomAccount,
        s = t.threadLinkedAdAccountId,
        u = n.length === 1 ? n[0] : null,
        c = r != null ? r : s;
      if (a && r != null)
        return {
          adAccount: {
            account_status: o.account_status,
            currency: o.currency,
            id: r,
            name: o.name,
          },
          source: "logged_in",
        };
      if (u != null)
        return {
          adAccount: babelHelpers.extends({}, u),
          source: "single_account",
        };
      if ((i == null ? void 0 : i.id) != null && r == null)
        return {
          adAccount: babelHelpers.extends({}, i),
          source: "lwi_default",
        };
      if (c != null && o.name != null)
        return {
          adAccount: {
            account_status: o.account_status,
            currency: o.currency,
            id: c,
            name: o.name,
          },
          source: "explicit_or_thread",
        };
      if (l) {
        var d = n.at(0);
        return {
          adAccount: {
            account_status: d == null ? void 0 : d.account_status,
            currency: d == null ? void 0 : d.currency,
            id: d == null ? void 0 : d.id,
            name: d == null ? void 0 : d.name,
          },
          source: "fallback",
        };
      }
      return { adAccount: e, source: "none" };
    }
    i.default = l;
  },
  66,
);
