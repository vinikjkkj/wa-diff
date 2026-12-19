__d(
  "WAWebBizBroadcastProWebOnboarding",
  [
    "WALogger",
    "WAWebBizBroadcastProOnboardingStatus",
    "WAWebBizBroadcastProOnboardingStatusType",
    "WAWebBizBroadcastProWebOnboardMutation",
    "WAWebBizBroadcastProWebOnboardingEligibility",
    "WAWebBizBroadcastProWebOnboardingResultToast.react",
    "WAWebBizBroadcastProWebOnboardingState",
    "WAWebBusinessBroadcastUserJourneyLogger",
    "WAWebCoexStateSyncCoordinator",
    "WAWebNoop",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebUserPrefsMeUser",
    "WAWebUserPrefsMultiDevice",
    "WAWebWamEnumBbTierType",
    "getErrorSafe",
    "useWAWebBizBroadcastProEligibilityState",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 15e3,
      u = null,
      c = null,
      d = null,
      m = null,
      p = null,
      _ = null,
      f = Promise.resolve();
    function g(e) {
      if (u != null) return u;
      var t = C(e)
        .catch(async function (t) {
          throw (await $(t, e), t);
        })
        .finally(function () {
          u === t && (u = null);
        });
      return ((u = t), t);
    }
    function h(e) {
      return u != null ? S(e) : g(e);
    }
    function y(e) {
      var t = o("WAWebBizBroadcastProWebOnboardingState").getBBProWebSetup();
      t != null &&
        (t.status === "in_progress" || t.status === "unconfirmed") &&
        ((d = D()),
        k(e),
        S(e).catch(function (t) {
          return $(t, e);
        }));
    }
    async function C(e) {
      var t,
        n = D();
      if (n != null) {
        var a = w(e, n);
        if (a != null) {
          await a;
          return;
        }
        var i = await o(
          "WAWebBizBroadcastProWebOnboardingEligibility",
        ).resolveBBProWebOnboardingRoute();
        if (n === D()) {
          if (i === "complete") {
            await L(e);
            return;
          }
          var l = await P(function () {
            return N(i, n);
          });
          if (l != null && i === "web") {
            (o(
              "WAWebBusinessBroadcastUserJourneyLogger",
            ).BusinessBroadcastUserJourneyLogger.tosNuxAcceptClicked(
              e,
              o("WAWebWamEnumBbTierType").BB_TIER_TYPE.PRO,
            ),
              (d = n),
              k(e),
              I(e));
            var s = await o(
              "WAWebBizBroadcastProWebOnboardMutation",
            ).onboardBizBroadcastProOnWeb(
              l.sessionID,
              r("WAWebPonyfillsCryptoRandomUUID")(),
              !o(
                "WAWebUserPrefsMultiDevice",
              ).getIsHostedMeAccountFromLocalStorage(),
            );
            if (
              (p != null && (await p),
              !(
                n !== D() ||
                ((t = o(
                  "WAWebBizBroadcastProWebOnboardingState",
                ).getBBProWebSetup()) == null
                  ? void 0
                  : t.status) === "complete"
              ))
            ) {
              if (
                o(
                  "WAWebBizBroadcastProOnboardingStatus",
                ).getBizBroadcastProNuxOnboardingStatus() ===
                o("WAWebBizBroadcastProOnboardingStatusType")
                  .BBProOnboardingStatus.ONBOARDED
              ) {
                await L(e);
                return;
              }
              var u = v(s);
              if (u != null) {
                (await b(l, s, u, e), T());
                return;
              }
              await S(e);
            }
          }
        }
      }
    }
    async function b(e, t, n, r) {
      var a,
        i = await M(e, n);
      if (
        !(
          !i ||
          d !== D() ||
          o(
            "WAWebBizBroadcastProOnboardingStatus",
          ).getBizBroadcastProNuxOnboardingStatus() ===
            o("WAWebBizBroadcastProOnboardingStatusType").BBProOnboardingStatus
              .ONBOARDED ||
          ((a = o(
            "WAWebBizBroadcastProWebOnboardingState",
          ).getBBProWebSetup()) == null
            ? void 0
            : a.status) !== n
        )
      ) {
        var l = (function (e) {
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "failed" &&
            "reason" in e
          ) {
            var t = e.reason;
            return t;
          }
          return ((typeof e == "object" && e !== null) ||
            typeof e == "function") &&
            e.type === "success" &&
            e.value === "refused"
            ? "refused"
            : null;
        })(t);
        l != null &&
          o(
            "WAWebBusinessBroadcastUserJourneyLogger",
          ).BusinessBroadcastUserJourneyLogger.tosNuxAcceptFailed(
            r,
            l,
            void 0,
            void 0,
            o("WAWebWamEnumBbTierType").BB_TIER_TYPE.PRO,
          );
      }
    }
    function v(e) {
      return e.type === "success" && e.value !== "applied"
        ? e.value
        : e.type === "failed" && e.reason !== "request_failed"
          ? "failed"
          : null;
    }
    function S(e) {
      if (m != null) return m;
      var t = R(e).finally(function () {
        m === t && (m = null);
      });
      return ((m = t), t);
    }
    async function R(e) {
      T();
      var t = o("WAWebBizBroadcastProWebOnboardingState").getBBProWebSetup();
      if (!(t == null || t.status === "complete" || d !== D())) {
        await o("useWAWebBizBroadcastProEligibilityState")
          .forceRefreshWAWebBizBroadcastProEligibility({ bypassThrottle: !0 })
          .catch(x);
        var n = o("WAWebBizBroadcastProWebOnboardingState").getBBProWebSetup();
        d !== D() ||
          n == null ||
          n.startedAtMs !== t.startedAtMs ||
          (n.status !== "in_progress" && n.status !== "unconfirmed") ||
          (o(
            "WAWebBizBroadcastProOnboardingStatus",
          ).getBizBroadcastProNuxOnboardingStatus() ===
          o("WAWebBizBroadcastProOnboardingStatusType").BBProOnboardingStatus
            .ONBOARDED
            ? await L(e)
            : Date.now() - t.startedAtMs >=
                o("WAWebBizBroadcastProWebOnboardingState")
                  .BB_PRO_WEB_SETUP_TIMEOUT_MS
              ? await M(t, "unconfirmed")
              : (t.status === "in_progress" || t.status === "unconfirmed") &&
                I(e));
      }
    }
    function L(e) {
      if (p != null) return p;
      var t = E(e).finally(function () {
        p === t && (p = null);
      });
      return ((p = t), t);
    }
    async function E(e) {
      var t = D(),
        n = await P(async function () {
          var e = o(
            "WAWebBizBroadcastProWebOnboardingState",
          ).getBBProWebSetup();
          return e == null || e.status === "complete" || t !== D()
            ? null
            : (await o(
                "WAWebBizBroadcastProWebOnboardingState",
              ).saveBBProWebSetup(
                babelHelpers.extends({}, e, { status: "complete" }),
              ),
              e);
        });
      (T(),
        _ == null || _(),
        (_ = null),
        n != null &&
          ((n.status === "in_progress" || n.status === "unconfirmed") &&
            (o(
              "WAWebBusinessBroadcastUserJourneyLogger",
            ).BusinessBroadcastUserJourneyLogger.tosNuxAcceptSuccess(
              e,
              void 0,
              o("WAWebWamEnumBbTierType").BB_TIER_TYPE.PRO,
            ),
            o(
              "WAWebBizBroadcastProWebOnboardingResultToast.react",
            ).openBBProWebOnboardingSuccessToast()),
          await o("WAWebCoexStateSyncCoordinator").requestCoexStateRefresh(
            "status_change",
          )));
    }
    function k(e) {
      _ == null || _();
      var t = function () {
        d === D() &&
          o(
            "WAWebBizBroadcastProOnboardingStatus",
          ).getBizBroadcastProNuxOnboardingStatus() ===
            o("WAWebBizBroadcastProOnboardingStatusType").BBProOnboardingStatus
              .ONBOARDED &&
          L(e).catch(function (t) {
            return $(t, e);
          });
      };
      (o(
        "WAWebBizBroadcastProOnboardingStatus",
      ).bizBroadcastProNuxStateEmitter.on("change", t),
        (_ = function () {
          return o(
            "WAWebBizBroadcastProOnboardingStatus",
          ).bizBroadcastProNuxStateEmitter.off("change", t);
        }));
    }
    function I(e) {
      (T(),
        (c = self.setTimeout(function () {
          S(e).catch(function (t) {
            return $(t, e);
          });
        }, s)));
    }
    function T() {
      c != null && (self.clearTimeout(c), (c = null));
    }
    function D() {
      var e;
      return (e = o("WAWebUserPrefsMeUser").getMaybeMeDeviceLid(!1)) == null
        ? void 0
        : e.toString();
    }
    function x(t) {
      o("WALogger")
        .ERROR(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "BB Pro Web setup failed",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("bb-pro-web-setup-failed");
    }
    async function $(e, t) {
      (x(e), T());
      var n = o("WAWebBizBroadcastProWebOnboardingState").getBBProWebSetup();
      if (!(n == null || d !== D())) {
        n.status === "in_progress" && (await M(n, "unconfirmed").catch(x));
        var r = o("WAWebBizBroadcastProWebOnboardingState").getBBProWebSetup();
        ((r == null ? void 0 : r.status) === "in_progress" ||
          (r == null ? void 0 : r.status) === "unconfirmed") &&
          Date.now() - r.startedAtMs <
            o("WAWebBizBroadcastProWebOnboardingState")
              .BB_PRO_WEB_SETUP_TIMEOUT_MS &&
          I(t);
      }
    }
    function P(e) {
      var t = f.then(e);
      return ((f = t.then(r("WAWebNoop"), r("WAWebNoop"))), t);
    }
    async function N(e, t) {
      var n,
        a,
        i = o("WAWebBizBroadcastProWebOnboardingState").getBBProWebSetup();
      if (
        t !== D() ||
        (i == null ? void 0 : i.status) === "refused" ||
        (i == null ? void 0 : i.status) === "complete"
      )
        return null;
      var l = {
        attempts: ((n = i == null ? void 0 : i.attempts) != null ? n : 0) + 1,
        sessionID:
          (a = i == null ? void 0 : i.sessionID) != null
            ? a
            : r("WAWebPonyfillsCryptoRandomUUID")(),
        startedAtMs: Date.now(),
        status:
          e === "web"
            ? "in_progress"
            : e === "phone"
              ? "phone_required"
              : "refused",
      };
      return (
        await o("WAWebBizBroadcastProWebOnboardingState").saveBBProWebSetup(l),
        l
      );
    }
    function M(e, t) {
      return P(async function () {
        var n = o("WAWebBizBroadcastProWebOnboardingState").getBBProWebSetup();
        return n == null ||
          n.startedAtMs !== e.startedAtMs ||
          d !== D() ||
          (n.status !== "in_progress" && n.status !== "unconfirmed")
          ? !1
          : (await o(
              "WAWebBizBroadcastProWebOnboardingState",
            ).saveBBProWebSetup(babelHelpers.extends({}, n, { status: t })),
            !0);
      });
    }
    function w(e, t) {
      var n,
        r =
          (n = o(
            "WAWebBizBroadcastProWebOnboardingState",
          ).getBBProWebSetup()) == null
            ? void 0
            : n.status;
      return r !== "in_progress" && r !== "unconfirmed"
        ? null
        : ((d = t), k(e), S(e));
    }
    ((l.resolveBBProWebOnboardingRoute = o(
      "WAWebBizBroadcastProWebOnboardingEligibility",
    ).resolveBBProWebOnboardingRoute),
      (l.startBBProWebOnboarding = g),
      (l.retryBBProWebOnboarding = h),
      (l.resumeBBProWebOnboarding = y));
  },
  98,
);
