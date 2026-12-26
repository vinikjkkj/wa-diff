__d(
  "AdsPreemptiveErrorTourFixErrors",
  [
    "fbt",
    "AdAsyncRequestStatus",
    "AdsAdgroupDraftFragmentStore",
    "AdsCampaignDraftFragmentStore",
    "AdsCampaignGroupDraftFragmentStore",
    "AdsError",
    "AdsObjectTypeUtils",
    "AdsObjectTypes",
    "AdsPreemptiveErrorsList",
    "Arbiter",
    "gkx",
    "immutable",
    "requireWeak",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "ads.preemptive_error_tour.start",
      u;
    r("requireWeak")("adsAdgroupValidationErrorsSelectors", function (e) {
      u = e;
    });
    var c;
    r("requireWeak")("adsCampaignValidationErrorsSelectors", function (e) {
      c = e;
    });
    var d;
    r("requireWeak")("adsCampaignGroupValidationErrorsSelectors", function (e) {
      d = e;
    });
    var m = [
        r("AdsObjectTypes").CAMPAIGN_GROUP,
        r("AdsObjectTypes").CAMPAIGN,
        r("AdsObjectTypes").ADGROUP,
      ],
      p = s._(/*BTDS*/ "");
    function _(e) {
      var t, n, o;
      return e === r("AdsObjectTypes").CAMPAIGN_GROUP
        ? (t = d) == null
          ? void 0
          : t.combinedErrorsForCampaignGroupIDsSelector
        : e === r("AdsObjectTypes").CAMPAIGN
          ? (n = c) == null
            ? void 0
            : n.combinedErrorsForCampaignIDsSelector
          : e === r("AdsObjectTypes").ADGROUP
            ? (o = u) == null
              ? void 0
              : o.combinedErrorsForAdgroupIDsSelector
            : null;
    }
    function f(e) {
      var t;
      return ((t = e.path) != null ? t : [])
        .map(function (e) {
          return String(e);
        })
        .join(".");
    }
    function g(e) {
      return e === r("AdsObjectTypes").CAMPAIGN_GROUP
        ? r("AdsCampaignGroupDraftFragmentStore")
        : e === r("AdsObjectTypes").CAMPAIGN
          ? r("AdsCampaignDraftFragmentStore")
          : e === r("AdsObjectTypes").ADGROUP
            ? r("AdsAdgroupDraftFragmentStore")
            : null;
    }
    function h(e) {
      var t = e.adObjectID,
        n = e.error,
        r = e.objectType;
      return String(r) + ":" + String(t) + ":" + f(n);
    }
    function y(e) {
      var t,
        n,
        o,
        a = e.adObjectID,
        i = e.error,
        l = e.objectType,
        s = ((t = i.path) != null ? t : []).map(function (e) {
          return String(e);
        }),
        u = s[0],
        c = babelHelpers.arrayLikeToArray(s).slice(1),
        d = (n = g(l)) == null ? void 0 : n.get(a).getValue();
      if (u == null || d == null) return null;
      var m = (o = d.values.get(u)) == null ? void 0 : o.newValue;
      for (var p of c) {
        var _ = r("immutable").fromJS(m);
        m = _ instanceof r("immutable").Iterable ? _.get(p) : void 0;
      }
      return { value: r("immutable").fromJS(m) };
    }
    function C(e) {
      return (
        o("AdsPreemptiveErrorsList").PREEMPTIVE_ERRORS.has(e.key) &&
        (e.level == null ||
          e.level === r("AdsError").Level.WARN ||
          e.level === r("AdsError").Level.QUIET) &&
        f(e) !== ""
      );
    }
    function b(e) {
      var t = new Set(),
        n = [];
      for (var a of e)
        if (a.status !== r("AdAsyncRequestStatus").SUCCESS) {
          var i = a.ad_object_id,
            l = a.ad_object_type,
            s = l != null ? o("AdsObjectTypeUtils").fromObjectLevel(l) : null;
          if (!(i == null || s == null || !m.includes(s))) {
            var u = String(s) + ":" + String(i);
            t.has(u) ||
              (t.add(u), n.push({ adObjectID: String(i), objectType: s }));
          }
        }
      return n;
    }
    function v(e) {
      var t = [],
        n = function (r) {
          var n = e
              .filter(function (e) {
                return e.objectType === r;
              })
              .map(function (e) {
                var t = e.adObjectID;
                return t;
              }),
            o = _(r);
          if (n.length === 0 || o == null) return 1;
          o(n).forEach(function (e, n) {
            for (var o of e)
              C(o) && t.push({ adObjectID: n, error: o, objectType: r });
          });
        };
      for (var r of m) n(r);
      return t;
    }
    function S(e) {
      var t = [],
        n = function (n) {
          t.some(function (e) {
            return R(e, n);
          }) || t.push(n);
        };
      for (var r of v(e)) n(r);
      return t;
    }
    function R(e, t) {
      if (e.adObjectID !== t.adObjectID || e.objectType !== t.objectType)
        return !1;
      var n = f(e.error),
        r = f(t.error);
      return n === r
        ? !0
        : String(e.error.key) === String(t.error.key) &&
            (n.startsWith(r + ".") || r.startsWith(n + "."));
    }
    function L() {
      var e = new Map();
      return {
        isErrorResolved: function (n, o) {
          var t,
            a = n.adObjectID,
            i = n.error,
            l = n.objectType,
            s = _(l);
          if (s == null) return !1;
          var u = i.isServerError === !0,
            c = (t = s([a]).get(a)) != null ? t : [],
            d = c.some(function (e) {
              return (
                (!u || e.isServerError !== !0) &&
                C(e) &&
                R(n, { adObjectID: a, error: e, objectType: l })
              );
            });
          if (d) return !1;
          if (!u || o === !0) return !0;
          var m = h(n),
            p = y(n);
          return p != null && e.has(m) && !r("immutable").is(e.get(m), p.value);
        },
        trackServerErrorFields: function (n) {
          for (var t of n) {
            var r = h(t);
            if (!(t.error.isServerError !== !0 || e.has(r))) {
              var o = y(t);
              o != null && e.set(r, o.value);
            }
          }
        },
      };
    }
    function E(t, n) {
      r("Arbiter").inform(e, {
        errors: t,
        includeAllErrors: !0,
        isErrorResolved: n,
      });
    }
    function k(e, t, n) {
      var o = b(e);
      if (o.length === 0) return null;
      var a = S(o);
      if (a.length === 0 || !r("gkx")("30101")) return null;
      var i = L(),
        l = i.isErrorResolved,
        s = i.trackServerErrorFields;
      return (
        s(a),
        {
          label: p,
          onClick: function () {
            t();
            var e = S(o);
            s(e);
            var r = e.filter(function (e) {
              return !l(e);
            });
            if (r.length === 0) {
              n();
              return;
            }
            E(r, l);
          },
          testID: "publish_toast_fix_errors",
          use: "primary",
        }
      );
    }
    function I(e, t, n) {
      var a = o("AdsObjectTypeUtils").fromObjectLevel(n),
        i = b(e).filter(function (e) {
          return e.adObjectID === String(t) && e.objectType === a;
        });
      if (i.length === 0) return !1;
      var l = S(i);
      if (l.length === 0 || !r("gkx")("30101")) return !1;
      var s = L(),
        u = s.isErrorResolved,
        c = s.trackServerErrorFields;
      return (c(l), E(l, u), !0);
    }
    ((l.getFailedPublishAdObjects = b),
      (l.getPreemptiveErrorTourErrors = S),
      (l.createPreemptiveErrorTourErrorResolver = L),
      (l.startPreemptiveErrorTourForAllErrors = E),
      (l.getPreemptiveErrorTourFixErrorsCallToAction = k),
      (l.startPreemptiveErrorTourForFailedAdObject = I));
  },
  226,
);
