__d(
  "AdsPEFilterResultCountUtils",
  [
    "AdsGraphAPI",
    "AdsMgmtQPLLogger",
    "Promise",
    "adsMgmtDraftFilterValues",
    "promiseDone",
    "qpl",
    "stableStringify",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 2,
      u = 2,
      c = new Set([
        "CAMPAIGN_GROUP_DELIVERY_INFO",
        "CAMPAIGN_DELIVERY_INFO",
        "ADGROUP_DELIVERY_INFO",
        "CAMPAIGN_GROUP_DELIVERY_STATUS",
        "CAMPAIGN_DELIVERY_STATUS",
        "ADGROUP_DELIVERY_STATUS",
      ]),
      d = 1,
      m = 0,
      p = new Map(),
      _ = [],
      f = new Map();
    function g(e) {
      var t;
      return ((t = f.get(e)) != null ? t : 0) >= u;
    }
    function h(e) {
      var t,
        n = ((t = f.get(e)) != null ? t : 0) + 1;
      return (f.set(e, n), n);
    }
    function y() {
      f.clear();
    }
    function C(e, t) {
      var n = {},
        r = e == null ? void 0 : e.code;
      typeof r == "number" && (n.graph_api_error_code = r);
      var o = e == null ? void 0 : e.error_subcode;
      return (
        typeof o == "number" && (n.graph_api_error_subcode = o),
        t != null && (n.account_preview_rejection_count = t),
        n
      );
    }
    function b(e, t) {
      return r("stableStringify")([t, e.accountID, e.edge, e.apiParams]);
    }
    function v(e) {
      return e === "campaign"
        ? "campaignGroup"
        : e === "ad_set"
          ? "campaign"
          : e === "ad"
            ? "adgroup"
            : null;
    }
    function S(e) {
      return e == null
        ? !1
        : e.getValues().some(function (e) {
            var t = e.getValue();
            return (
              c.has(e.getField().name) &&
              Array.isArray(t) &&
              t.some(function (e) {
                return (
                  typeof e == "string" && r("adsMgmtDraftFilterValues").has(e)
                );
              })
            );
          });
    }
    function R(t, a, i) {
      var l = b(t, a),
        s = p.get(l);
      if (s != null) return s;
      var u = r("qpl")._(956835099, "2814"),
        c = d;
      d += 1;
      var m = t.countStrategy === "existence";
      (o("AdsMgmtQPLLogger").markerStart(u, void 0, c),
        o("AdsMgmtQPLLogger").markerAnnotate(
          u,
          {
            bool: { include_summary: !m },
            int: { graph_api_limit: m ? 1 : 0 },
            string: {
              ad_object_level: t.adObjectLevel,
              count_strategy: t.countStrategy,
              request_source: i,
            },
          },
          { instanceKey: c },
        ));
      var _ = function (t) {
          o("AdsMgmtQPLLogger").markerAnnotate(
            u,
            {
              bool: { has_results: t },
              string: { result_count_bucket: t ? "positive" : "zero" },
            },
            { instanceKey: c },
          );
        },
        f = function (t) {
          return (
            o("AdsMgmtQPLLogger").markerAnnotate(
              u,
              { string: { failure_reason: t } },
              { instanceKey: c },
            ),
            o("AdsMgmtQPLLogger").markerEnd(u, 3, void 0, c),
            { status: "request_error" }
          );
        },
        g;
      try {
        g = o("AdsGraphAPI")
          .get(a)
          .adaccount(t.accountID)
          .edge(t.edge)
          .get(t.apiParams)
          .then(function (e) {
            var t;
            if (m)
              return Array.isArray(e.data)
                ? (_(e.data.length > 0),
                  o("AdsMgmtQPLLogger").markerEnd(u, 2, void 0, c),
                  {
                    status: "success",
                    totalCount: e.data.length === 0 ? 0 : 1,
                  })
                : f("malformed_data");
            var n = (t = e.summary) == null ? void 0 : t.total_count;
            return typeof n != "number" || !Number.isFinite(n) || n < 0
              ? f("invalid_summary")
              : (_(n > 0),
                o("AdsMgmtQPLLogger").markerEnd(u, 2, void 0, c),
                { status: "success", totalCount: n });
          })
          .catch(function (e) {
            var n = C(e, i === "preview" ? h(t.accountID) : null);
            return (
              Object.keys(n).length > 0 &&
                o("AdsMgmtQPLLogger").markerAnnotate(
                  u,
                  { int: n },
                  { instanceKey: c },
                ),
              f("request_rejected")
            );
          });
      } catch (t) {
        g = (e || (e = n("Promise"))).resolve(f("request_threw"));
      }
      var y = g.then(
        function (e) {
          return (p.delete(l), e);
        },
        function (e) {
          throw (p.delete(l), e);
        },
      );
      return (p.set(l, y), y);
    }
    function L() {
      for (
        var e = function () {
            var e = _.shift();
            if (e == null) return { v: void 0 };
            if (!e.shouldStart() || g(e.scenario.accountID))
              return (e.resolve({ status: "request_error" }), 0);
            var t = p.get(b(e.scenario, e.sourceModuleID));
            if (t != null)
              return (
                r("promiseDone")(t, e.resolve, function () {
                  return e.resolve({ status: "request_error" });
                }),
                0
              );
            m += 1;
            var n = function (n) {
              ((m -= 1), e.resolve(n), L());
            };
            r("promiseDone")(
              R(e.scenario, e.sourceModuleID, "preview"),
              n,
              function () {
                return n({ status: "request_error" });
              },
            );
          },
          t;
        m < s && _.length > 0;
      )
        if (((t = e()), t !== 0 && t)) return t.v;
    }
    function E(t, r, o) {
      if (g(t.accountID))
        return (e || (e = n("Promise"))).resolve({ status: "request_error" });
      var a = p.get(b(t, r));
      return a != null
        ? o()
          ? a
          : (e || (e = n("Promise"))).resolve({ status: "request_error" })
        : new (e || (e = n("Promise")))(function (e) {
            (_.push({
              resolve: e,
              scenario: t,
              shouldStart: o,
              sourceModuleID: r,
            }),
              L());
          });
    }
    ((l.FILTER_RESULT_COUNT_CONCURRENCY = s),
      (l.resetFilteredResultCountPreviewBackoff = y),
      (l.getSupportedFilteredResultCountLevel = v),
      (l.hasDraftFilter = S),
      (l.requestFilteredResultCount = R),
      (l.scheduleFilteredResultCountRequest = E));
  },
  98,
);
