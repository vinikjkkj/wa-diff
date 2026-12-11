__d(
  "WAWebCustomerManagerProfilePagesQpl",
  [
    "WAWebCustomerManagerProfileApiQplCategory",
    "WAWebCustomerManagerQplAttempt",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 6e4,
      s = 12e4;
    function u(e) {
      var t = e.firstPageNumber,
        n = e.isFullScan,
        r = e.isScopedSearch,
        o = null,
        a = !1,
        i = t,
        l = 0,
        s = null,
        u = null;
      return {
        pageRequested: function () {
          var e;
          a || ((a = !0), (o = d(n || r ? "all_pages" : "requested_plan")));
          var t = m(i, (e = o) == null ? void 0 : e.instanceKey);
          return (
            (i += 1),
            (l += 1),
            function (e) {
              var n = p(t, e);
              (s == null && (s = n), (l -= 1), l === 0 && (u == null || u()));
            }
          );
        },
        walkSettled: function (t, n) {
          var e = o;
          ((o = null),
            e != null &&
              ((u = function () {
                ((u = null), c(e, n, s != null ? s : t != null ? _(t) : null));
              }),
              l === 0 && u()));
        },
      };
    }
    function c(e, t, n) {
      t
        ? (e.annotate == null ||
            e.annotate({ responseCompleteness: "unknown" }),
          e.end("cancelled"))
        : n != null
          ? f(e, n)
          : (e.annotate == null ||
              e.annotate({ responseCompleteness: "complete" }),
            e.end("success"));
    }
    function d(e) {
      var t = o(
        "WAWebCustomerManagerQplAttempt",
      ).startCustomerManagerQplAttempt(
        r("qpl")._(450247057, "3848"),
        {
          action: "apply",
          loadScope: e,
          requestKind: "profile_list_page",
          scope: "requested_data",
        },
        s,
      );
      return (
        t == null ||
          t.annotate == null ||
          t.annotate({ loadId: t.instanceKey }),
        t
      );
    }
    function m(t, n) {
      return o("WAWebCustomerManagerQplAttempt").startCustomerManagerQplAttempt(
        r("qpl")._(450246586, "3849"),
        {
          action: "apply",
          attemptNumber: 1,
          loadId: n != null ? n : void 0,
          loadScope: "page",
          pageNumber: t,
          requestKind: "profile_list_page",
          scope: "requested_data",
        },
        e,
      );
    }
    function p(e, t) {
      return t.kind === "failed"
        ? f(e, _(t.error))
        : t.reachedPageLimit
          ? f(e, { category: "page_limit", completeness: "complete" })
          : t.page.isMissingContainer === !0
            ? f(e, { category: "missing_container", completeness: "unknown" })
            : (e == null ||
                e.annotate == null ||
                e.annotate({
                  acceptedCurrentGeneration: t.isCurrent,
                  hasMorePages: t.page.cursor != null,
                  isLastRequestedPage: t.isLastRequested,
                  responseCompleteness: "complete",
                  returnedCount: t.page.returnedCount,
                }),
              e == null || e.end(t.isCurrent ? "success" : "cancelled"),
              null);
    }
    function _(e) {
      return {
        category: o(
          "WAWebCustomerManagerProfileApiQplCategory",
        ).customerProfileReadErrorCategory(e),
        completeness: "unknown",
      };
    }
    function f(e, t) {
      return (
        e == null ||
          e.annotate == null ||
          e.annotate({ responseCompleteness: t.completeness }),
        e == null || e.end("failure", t.category),
        t
      );
    }
    l.observeCustomerProfileWalk = u;
  },
  98,
);
