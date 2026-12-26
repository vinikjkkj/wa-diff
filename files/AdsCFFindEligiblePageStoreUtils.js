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
      var t = r("AdsPageStore").getCached(e);
      return o("AdsLoadStateUtils_LEGACY").isLoaded(t) ? t : null;
    }
    function c(e) {
      return r("getByPath")(e, r("ApiPagePaths").IS_PUBLISHED, !1);
    }
    function d(e, t) {
      var n = r("getByPath")(e, r("ApiPagePaths").USERPERMISSIONS.DATA, []);
      return n.some(function (e) {
        return e.business && e.business.id === t;
      });
    }
    function m(e, t, n) {
      return !!(
        t == null ||
        t === "" ||
        d(e, t) ||
        (n != null && n !== t && d(e, n))
      );
    }
    function p(e, t, n) {
      var o,
        a = r("CurrentBusinessUser").business_id,
        i =
          (o = r("AdsAccountStore").getSelectedAccount()) == null ||
          (o = o.getValue()) == null ||
          (o = o.business) == null
            ? void 0
            : o.id,
        l = r("AdsAccountStore").getSelectedAccountID(),
        u = Array.from(e.values()).filter(function (e) {
          return c(e);
        }).length,
        p = Array.from(e.keys()),
        f = "none",
        g = null;
      if (t != null && t !== "") {
        var h = s(t);
        if (!h) return null;
        if (c(h) && (n === !0 || m(h, a, i)))
          return (
            (f = "candidate_accepted"),
            (g = t),
            _(l, a, g, t, f, u, p),
            h
          );
        f = "candidate_rejected";
      }
      var y = [];
      e.forEach(function (e) {
        c(e) && y.push(e);
      });
      var C =
          i != null
            ? y.find(function (e) {
                return d(e, i);
              })
            : null,
        b =
          C != null
            ? C
            : y.find(function (e) {
                return m(e, a, i);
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
        _(l, a, g, t, f, u, p),
        b != null ? b : v
      );
    }
    function _(e, t, n, o, a, i, l) {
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
    ((l.getPage = s), (l.getCachedPage = u), (l.findEligiblePage = p));
  },
  98,
);
