__d(
  "WAWebRefreshBusinessEligibility",
  [
    "WAExponentialBackoff",
    "WALogger",
    "WAWebBackendErrors",
    "WAWebBizBroadcastEligibilityCache",
    "WAWebBizBroadcastGenAIEligibilityModel",
    "WAWebBizBroadcastGenAIGating",
    "WAWebBizBroadcastMarketingMessagesEligibilityModel",
    "WAWebBizBroadcastProOnboardingStatus",
    "WAWebGetBusinessEligibilityJob",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = { maxTimeout: 1e4, minTimeout: 1e3, retries: 2 },
      u = null;
    function c(e) {
      var t, n;
      (o(
        "WAWebBizBroadcastMarketingMessagesEligibilityModel",
      ).updateMarketingMessagesEligibility(
        (e == null || (t = e.marketingMessages) == null ? void 0 : t.status) ===
          "SUCCESS",
      ),
        o("WAWebBizBroadcastGenAIEligibilityModel").updateGenAIEligibility(
          (e == null || (n = e.genai) == null ? void 0 : n.status) ===
            "SUCCESS",
        ));
    }
    function d(e) {
      var t;
      (c(e),
        o(
          "WAWebBizBroadcastProOnboardingStatus",
        ).updateBizBroadcastProEligibility(
          e == null || (t = e.bbPro) == null ? void 0 : t.status,
        ));
    }
    function m(e) {
      if ((c(e), e != null)) {
        var t;
        o(
          "WAWebBizBroadcastProOnboardingStatus",
        ).updateBizBroadcastProEligibility(
          (t = e.bbPro) == null ? void 0 : t.status,
        );
      }
    }
    function p() {
      var e = new AbortController();
      return o("WAExponentialBackoff").exponentialBackoff(
        babelHelpers.extends({}, s, { signal: e.signal }),
        function (e) {
          return o("WAWebGetBusinessEligibilityJob")
            .getBusinessEligibility({
              checkBBPro: !0,
              checkGenAI: o(
                "WAWebBizBroadcastGenAIGating",
              ).isGenAIMasterEnabled(),
              checkMarketingMessages: !0,
            })
            .catch(function (t) {
              if (
                t instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
                t.statusCode === 500
              )
                return e(t);
              throw t;
            });
        },
      );
    }
    async function _(t) {
      var n = o("WAWebBizBroadcastEligibilityCache").readCache();
      if (
        (!t &&
          n != null &&
          o("WAWebBizBroadcastEligibilityCache").isCacheFresh(n)) ||
        (!t &&
          n != null &&
          o("WAWebBizBroadcastEligibilityCache").isInFailureBackoff(n))
      )
        return (d(n.result), n.result);
      try {
        var r = await p();
        return (
          o("WAWebBizBroadcastEligibilityCache").writeCacheSuccess(r),
          d(r),
          r
        );
      } catch (t) {
        var a;
        throw (
          o("WAWebBizBroadcastEligibilityCache").writeCacheFailure(),
          m((a = n == null ? void 0 : n.result) != null ? a : null),
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[bb-eligibility-refresh] failed: ",
                  "",
                ])),
              t,
            )
            .sendLogs("bb-eligibility-refresh-error"),
          t
        );
      }
    }
    function f(e) {
      var t, n;
      e === void 0 && (e = {});
      var r = e,
        a = r.force,
        i = a === void 0 ? !1 : a,
        l = r.rethrowOnFailure,
        s = l === void 0 ? !1 : l,
        c =
          (t =
            (n = o("WAWebBizBroadcastEligibilityCache").readCache()) == null
              ? void 0
              : n.result) != null
            ? t
            : null;
      if (u == null) {
        var d = _(i);
        u = d.finally(function () {
          u = null;
        });
      }
      return s
        ? u
        : u.catch(function () {
            return c;
          });
    }
    l.refreshBusinessEligibilityIfNeeded = f;
  },
  98,
);
