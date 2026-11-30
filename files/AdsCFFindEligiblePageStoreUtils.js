__d(
  "AdsCFFindEligiblePageStoreUtils",
  [
    "AdsAccountStore",
    "AdsDataAtom",
    "AdsInterfacesLogger",
    "AdsLoadStateUtils_LEGACY",
    "AdsPageStore",
    "ApiPagePaths",
    "CurrentBusinessUser",
    "getByPath",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      (e || (e = r("AdsDataAtom"))).isDispatching() &&
        (e || (e = r("AdsDataAtom"))).waitFor([
          r("AdsPageStore").getDispatchToken(),
        ]);
      var n = r("AdsPageStore").getLoadObject(t);
      return o("AdsLoadStateUtils_LEGACY").isLoading(n)
        ? null
        : n == null
          ? void 0
          : n.getValue();
    }
    function u(e) {
      return r("getByPath")(e, r("ApiPagePaths").IS_PUBLISHED, !1);
    }
    function c(e, t) {
      var n = r("getByPath")(e, r("ApiPagePaths").USERPERMISSIONS.DATA, []);
      return n.some(function (e) {
        return e.business && e.business.id === t;
      });
    }
    function d(e, t, n) {
      return !!(!t || c(e, t) || (n != null && n !== t && c(e, n)));
    }
    function m(e, t, n) {
      var o,
        a = r("CurrentBusinessUser").business_id,
        i =
          (o = r("AdsAccountStore").getSelectedAccount()) == null ||
          (o = o.getValue()) == null ||
          (o = o.business) == null
            ? void 0
            : o.id,
        l = r("AdsAccountStore").getSelectedAccountID(),
        m = Array.from(e.values()).filter(function (e) {
          return u(e);
        }).length,
        _ = Array.from(e.keys()),
        f = "none",
        g = null;
      if (t) {
        var h = s(t);
        if (!h) return null;
        if (u(h) && (n || d(h, a, i)))
          return (
            (f = "candidate_accepted"),
            (g = t),
            p(l, a, g, t, f, m, _),
            h
          );
        f = "candidate_rejected";
      }
      var y = [];
      e.forEach(function (e) {
        u(e) && y.push(e);
      });
      var C =
          i != null
            ? y.find(function (e) {
                return c(e, i);
              })
            : null,
        b =
          C != null
            ? C
            : y.find(function (e) {
                return d(e, a, i);
              }),
        v = y.length === 1 ? y[0] : null;
      return (
        b
          ? ((f =
              t != null
                ? "fallback_business_context"
                : "first_valid_business_context"),
            (g = b == null ? void 0 : b.id))
          : v
            ? ((f = "fallback_first_published"),
              (g = v == null ? void 0 : v.id))
            : (f = "no_eligible_page"),
        p(l, a, g, t, f, m, _),
        b != null ? b : v
      );
    }
    function p(e, t, n, o, a, i, l) {
      r("AdsInterfacesLogger").log({
        eventName: "page_defaulting_result",
        data: {
          ad_account_id: e,
          page_id: n,
          old_value: o,
          source: a,
          message: JSON.stringify({
            business_id: t,
            published_page_count: i,
            all_page_ids: l.slice(0, 20),
            source: a,
          }),
        },
      });
    }
    ((l.getPage = s), (l.findEligiblePage = m));
  },
  98,
);
