__d(
  "AdsInsightsAttributionWindows",
  [
    "AccountAttributionEvent",
    "AdsInsightsAttributionWindow",
    "AdsInsightsAttributionWindowConfig",
    "adsMemoizeWithArgs",
    "getObjectValues",
    "justknobx",
    "memoize",
    "memoizeStringOnly",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = r("memoize")(function () {
        return r("getObjectValues")(r("AdsInsightsAttributionWindow"));
      });
    function d() {
      return ["1d_attention", "7d_attention", "28d_attention"];
    }
    function m() {
      return ["28d_click", "1d_view"];
    }
    function p() {
      return r("AdsInsightsAttributionWindowConfig").clickThroughWindows;
    }
    function _(e) {
      return r("nullthrows")(f(e));
    }
    function f(e) {
      return D()[e];
    }
    function g() {
      return r("AdsInsightsAttributionWindowConfig").defaultWindow;
    }
    function h() {
      return ["1d_ev", "1d_ev_all_conversions", "1d_ev_first_conversion"];
    }
    function y() {
      return r("AdsInsightsAttributionWindowConfig").inlineWindow;
    }
    function C() {
      return [
        "skan_click",
        "skan_click_second_postback",
        "skan_click_third_postback",
        "skan_view",
        "skan_view_second_postback",
        "skan_view_third_postback",
      ];
    }
    function b() {
      return [
        "incrementality",
        "incrementality_all_conversions",
        "incrementality_first_conversion",
      ];
    }
    function v() {
      return [
        "1d_click",
        "7d_click",
        "28d_click",
        "1d_view",
        "1d_ev",
        "1d_click_all_conversions",
        "7d_click_all_conversions",
        "28d_click_all_conversions",
        "1d_view_all_conversions",
        "1d_ev_all_conversions",
        "incrementality_all_conversions",
      ];
    }
    function S() {
      return [
        "1d_click_first_conversion",
        "7d_click_first_conversion",
        "28d_click_first_conversion",
        "1d_view_first_conversion",
        "1d_ev_first_conversion",
        "incrementality_first_conversion",
      ];
    }
    function R() {
      return [
        "1d_click_all_conversions",
        "7d_click_all_conversions",
        "28d_click_all_conversions",
      ];
    }
    function L() {
      return [
        "1d_click_first_conversion",
        "7d_click_first_conversion",
        "28d_click_first_conversion",
      ];
    }
    function E() {
      var e = [r("AdsInsightsAttributionWindowConfig").defaultWindow];
      return e.sort();
    }
    function k() {
      return r("AdsInsightsAttributionWindowConfig").viewThroughWindows;
    }
    function I() {
      return ["1d_view_all_conversions"];
    }
    function T() {
      return ["1d_view_first_conversion"];
    }
    function D() {
      return r("AdsInsightsAttributionWindowConfig").windowValues;
    }
    function x(e) {
      switch (e.event_type) {
        case r("AccountAttributionEvent").CLICK_THROUGH:
          switch (e.window_days) {
            case 1:
              return "1d_click";
            case 7:
              return "7d_click";
            case 28:
              return "28d_click";
            default:
              return null;
          }
        case r("AccountAttributionEvent").VIEW_THROUGH:
          switch (e.window_days) {
            case 1:
              return "1d_view";
            case 7:
              return "7d_view";
            case 28:
              return "28d_view";
            default:
              return null;
          }
        case r("AccountAttributionEvent").ENGAGED_VIDEO_VIEW:
          switch (e.window_days) {
            case 1:
              return "1d_ev";
            default:
              return null;
          }
        default:
          return null;
      }
    }
    var $ =
      ((e = {}),
      (e["1d_click"] = {
        event_type: (s = r("AccountAttributionEvent")).CLICK_THROUGH,
        window_days: 1,
      }),
      (e["7d_click"] = { event_type: s.CLICK_THROUGH, window_days: 7 }),
      (e["28d_click"] = { event_type: s.CLICK_THROUGH, window_days: 28 }),
      (e["1d_view"] = { event_type: s.VIEW_THROUGH, window_days: 1 }),
      (e["7d_view"] = { event_type: s.VIEW_THROUGH, window_days: 7 }),
      (e["28d_view"] = { event_type: s.VIEW_THROUGH, window_days: 28 }),
      (e["1d_ev"] = { event_type: s.ENGAGED_VIDEO_VIEW, window_days: 1 }),
      e);
    function P(e) {
      var t;
      return (t = $[e]) != null ? t : null;
    }
    function N(e) {
      var t = [],
        n = e == null ? void 0 : e.attribution_spec;
      return (
        n != null &&
          n.forEach(function (e) {
            var n = x(e);
            n && t.push(n);
          }),
        t.length === 0 ? m() : t
      );
    }
    var M = r("adsMemoizeWithArgs")(
        function (e) {
          return N(e);
        },
        function (e) {
          var t;
          return (t = e == null ? void 0 : e.account_id) != null ? t : "";
        },
        i.id,
      ),
      w = (u = r("memoizeStringOnly"))(function (e) {
        return d()
          .map(function (e) {
            return e;
          })
          .includes(e);
      }),
      A = u(function (e) {
        return p()
          .map(function (e) {
            return e;
          })
          .includes(e);
      }),
      F = u(function (e) {
        return R()
          .map(function (e) {
            return e;
          })
          .includes(e);
      }),
      O = u(function (e) {
        return L()
          .map(function (e) {
            return e;
          })
          .includes(e);
      }),
      B = u(function (e) {
        return e === r("AdsInsightsAttributionWindowConfig").defaultWindow;
      }),
      W = u(function (e) {
        return h()
          .map(function (e) {
            return e;
          })
          .includes(e);
      }),
      q = u(function (e) {
        return v()
          .map(function (e) {
            return e;
          })
          .includes(e);
      }),
      U = u(function (e) {
        return S()
          .map(function (e) {
            return e;
          })
          .includes(e);
      }),
      V = u(function (e) {
        return c().indexOf(e) !== -1;
      }),
      H = u(function (e) {
        return k()
          .map(function (e) {
            return e;
          })
          .includes(e);
      }),
      G = u(function (e) {
        return I()
          .map(function (e) {
            return e;
          })
          .includes(e);
      }),
      z = u(function (e) {
        return T()
          .map(function (e) {
            return e;
          })
          .includes(e);
      }),
      j = u(function (e) {
        return C()
          .map(function (e) {
            return e;
          })
          .includes(e);
      }),
      K = u(function (e) {
        return b()
          .map(function (e) {
            return e;
          })
          .includes(e);
      });
    function Q() {
      return r("justknobx")._("5492") ? ["custom"] : ["28d_passback"];
    }
    var X = u(function (e) {
        return ["custom", "28d_passback"].includes(e);
      }),
      Y = u(function (e) {
        return e !== "dda";
      }),
      J = r("adsMemoizeWithArgs")(
        function (e) {
          var t = [];
          for (var n of e) {
            var r = x(n);
            r && t.push(r);
          }
          return t;
        },
        function (e) {
          return e.join(",");
        },
        i.id,
      ),
      Z = [
        "default",
        "1d_ev",
        "1d_ev_all_conversions",
        "1d_ev_first_conversion",
        "1d_view",
        "1d_view_all_conversions",
        "1d_view_first_conversion",
        "1d_click",
        "1d_click_all_conversions",
        "1d_click_first_conversion",
        "7d_click",
        "7d_click_all_conversions",
        "7d_click_first_conversion",
        "28d_click",
        "28d_click_all_conversions",
        "28d_click_first_conversion",
        "skan_view",
        "skan_view_second_postback",
        "skan_view_third_postback",
        "skan_click",
        "skan_click_second_postback",
        "skan_click_third_postback",
        "incrementality",
        "incrementality_all_conversions",
        "incrementality_first_conversion",
        "28d_passback",
        "custom",
      ];
    ((l.getIDs = c),
      (l.getAttentionIDs = d),
      (l.getFacebookDefaultIDs = m),
      (l.getDays = _),
      (l.getDefault = g),
      (l.getInline = y),
      (l.getSkanIDs = C),
      (l.getIncrementalityIDs = b),
      (l.getDefaultWindows = E),
      (l.getWindowfromAttributionSpec = x),
      (l.getAttributionSpecFromWindow = P),
      (l.getDefaultWindowfromAccount = N),
      (l.getDefaultWindowfromAccountCached = M),
      (l.isAttention = w),
      (l.isClick = A),
      (l.isAllClick = F),
      (l.isFirstClick = O),
      (l.isDefault = B),
      (l.isEVC = W),
      (l.isAllConversion = q),
      (l.isFirstConversion = U),
      (l.isValid = V),
      (l.isView = H),
      (l.isAllView = G),
      (l.isFirstView = z),
      (l.isSKAN = j),
      (l.isIncrementality = K),
      (l.getPassbackIDs = Q),
      (l.isPassback = X),
      (l.isSupportedForExport = Y),
      (l.getDefaultAttributionWindows = J),
      (l.SUPPORTED_ATTRIBUTION_WINDOWS = Z));
  },
  98,
);
