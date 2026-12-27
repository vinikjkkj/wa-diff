__d(
  "MADAConfirmAssetsResume",
  [
    "SignalsIntegrityExternalSourceCategory",
    "WebStorage",
    "XFBSignalsIntegrityExternalSourceCategoryUtils.facebook",
    "goURI",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "mada_confirm_assets_resume",
      u = "mada_confirm_assets_switch",
      c = null;
    function d(e) {
      return e != null && e === c;
    }
    function m(e) {
      var t = new URL(window.location.href);
      for (var n of Object.entries(e)) {
        var o = n[0],
          a = n[1];
        typeof a == "string"
          ? t.searchParams.set(o, a)
          : t.searchParams.delete(o);
      }
      r("goURI")(t.toString(), !0);
    }
    function p(t) {
      var n = (e || (e = r("WebStorage"))).getSessionStorage();
      n != null && e.setItemGuarded(n, u, JSON.stringify(t));
    }
    function _() {
      var e = h(u),
        t = y(e == null ? void 0 : e.businessID),
        n = y(e == null ? void 0 : e.partnerType),
        r = y(e == null ? void 0 : e.resumeSurface);
      return t == null || n == null || r == null
        ? null
        : { businessID: t, partnerType: n, resumeSurface: r };
    }
    function f(t) {
      var n = (e || (e = r("WebStorage"))).getSessionStorage();
      n != null &&
        e.setItemGuarded(
          n,
          s,
          JSON.stringify(
            babelHelpers.extends({}, t, {
              dataSetCategories: t.dataSetCategories
                .map(function (e) {
                  return o(
                    "XFBSignalsIntegrityExternalSourceCategoryUtils.facebook",
                  ).toJSEnum(e);
                })
                .filter(Boolean)
                .map(String),
            }),
          ),
        );
    }
    function g() {
      var e = h(s);
      if (e == null) return null;
      var t = y(e.adAccountID),
        n = y(e.businessID),
        r = y(e.partnerType),
        o = y(e.resumeSurface);
      if (t == null || n == null || r == null || o == null) return null;
      var a = {
        adAccountID: t,
        businessID: n,
        dataSetCategories: C(e.dataSetCategories),
        dataSetID: y(e.dataSetID),
        dataSetNameToCreate: y(e.dataSetNameToCreate),
        isCapiOptIn: e.isCapiOptIn === !0,
        partnerType: r,
        preferNotOptInByDefault: e.preferNotOptInByDefault === !0,
        resumeSurface: o,
      };
      return ((c = a.adAccountID), a);
    }
    function h(t) {
      var n = (e || (e = r("WebStorage"))).getSessionStorage();
      if (n == null) return null;
      var o = n.getItem(t);
      if ((n.removeItem(t), o == null)) return null;
      var a;
      try {
        a = JSON.parse(o);
      } catch (e) {
        return null;
      }
      return typeof a != "object" || a == null ? null : a;
    }
    function y(e) {
      return typeof e == "string" ? e : null;
    }
    function C(e) {
      return Array.isArray(e)
        ? e
            .map(function (e) {
              return typeof e == "string"
                ? r("SignalsIntegrityExternalSourceCategory").cast(e)
                : null;
            })
            .map(function (e) {
              return e != null
                ? o(
                    "XFBSignalsIntegrityExternalSourceCategoryUtils.facebook",
                  ).fromJSEnum(e)
                : null;
            })
            .filter(Boolean)
        : [];
    }
    ((l.wasAdAccountJustUpgradedFromPAA = d),
      (l.reloadEventsManagerWithParams = m),
      (l.storeConfirmAssetsSwitchData = p),
      (l.readAndClearConfirmAssetsSwitchData = _),
      (l.storeConfirmAssetsResumeData = f),
      (l.readAndClearConfirmAssetsResumeData = g));
  },
  98,
);
