__d(
  "WAWebBizBroadcastProAccountInsightsSearch",
  [
    "CometRelay",
    "WATimeUtils",
    "WAWebBizBroadcastProAccountInsightsQuery",
    "WAWebBizBroadcastProAccountInsightsWindow",
    "WAWebNoop",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
        "data",
        "viewer",
        "backing_waba",
        "account_insights",
        "mm_api_campaigns_insights",
      ],
      s = [
        "sent",
        "delivered",
        "read",
        "first_customer_reply",
        "quick_reply_clicks",
        "website_clicks",
        "amount_spent",
      ];
    function u(e) {
      var t = 0,
        n = null,
        r = null,
        a = {
          attempt: 0,
          days: o("WAWebBizBroadcastProAccountInsightsWindow")
            .DEFAULT_ACCOUNT_INSIGHTS_WINDOW_DAYS,
          hasNoActivity: !1,
          isDefaultWindowEmpty: !1,
          isSearching: !0,
          loadedQueryRef: null,
        },
        i = new Set();
      function l(e) {
        ((a = e(a)),
          i.forEach(function (e) {
            return e();
          }));
      }
      function s(n, i) {
        var s;
        (s = r) == null || s.unsubscribe();
        var c = a.loadedQueryRef,
          m = o("CometRelay").loadQuery(
            e,
            o("WAWebBizBroadcastProAccountInsightsQuery").accountInsightsQuery,
            babelHelpers.extends(
              {},
              o(
                "WAWebBizBroadcastProAccountInsightsWindow",
              ).getAccountInsightsWindow(n, o("WATimeUtils").unixTimeMs()),
            ),
            { fetchPolicy: "network-only" },
          );
        t += 1;
        var p = t;
        (l(function (e) {
          return {
            attempt: p,
            days: n,
            hasNoActivity: !1,
            isDefaultWindowEmpty: e.isDefaultWindowEmpty,
            isSearching: i,
            loadedQueryRef: m,
          };
        }),
          c == null || c.dispose(),
          (r = i
            ? d(m, function (e) {
                return u(p, n, e);
              })
            : null));
      }
      function u(e, n, r) {
        if (e === t) {
          var a = o("WAWebBizBroadcastProAccountInsightsWindow")
            .ACCOUNT_INSIGHTS_FALLBACK_ORDER[
            o(
              "WAWebBizBroadcastProAccountInsightsWindow",
            ).ACCOUNT_INSIGHTS_FALLBACK_ORDER.indexOf(n) + 1
          ];
          r
            ? l(function (e) {
                return babelHelpers.extends({}, e, { isSearching: !1 });
              })
            : a == null
              ? l(function (e) {
                  return babelHelpers.extends({}, e, {
                    hasNoActivity: !0,
                    isSearching: !1,
                  });
                })
              : (l(function (e) {
                  return babelHelpers.extends({}, e, {
                    isDefaultWindowEmpty: !0,
                  });
                }),
                s(a, !0));
        }
      }
      return {
        dispose: function () {
          var e, t, o;
          ((e = n) == null || e.unsubscribe(),
            (t = r) == null || t.unsubscribe(),
            (o = a.loadedQueryRef) == null || o.dispose());
        },
        getState: function () {
          return a;
        },
        load: s,
        observe: function (t) {
          n = d(t, function (e) {
            return u(
              0,
              o("WAWebBizBroadcastProAccountInsightsWindow")
                .DEFAULT_ACCOUNT_INSIGHTS_WINDOW_DAYS,
              e,
            );
          });
        },
        subscribe: function (t) {
          return (
            i.add(t),
            function () {
              i.delete(t);
            }
          );
        },
      };
    }
    function c(t) {
      var n = m(t, e);
      return typeof n != "object" || n == null
        ? null
        : s.some(function (e) {
            var t = n[e];
            return typeof t == "number" && t > 0;
          });
    }
    function d(e, t) {
      var n;
      return (n = e.source) == null
        ? void 0
        : n.subscribe({
            error: r("WAWebNoop"),
            next: function (n) {
              var e = c(n);
              e != null && t(e);
            },
          });
    }
    function m(e, t) {
      var n = e;
      for (var r of t) {
        if (typeof n != "object" || n == null) return null;
        n = n[r];
      }
      return n;
    }
    ((l.createAccountInsightsSearch = u), (l.readResponseActivity = c));
  },
  98,
);
