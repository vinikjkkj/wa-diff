__d(
  "WAWebHatchM2MConsentStatus",
  [
    "fbt",
    "WALogger",
    "WAWebABProps",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebHatchVmConnection",
    "WAWebHatchVmCredentials",
    "WDSToastImperativeHost",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d = [1e3, 2e3, 4e3, 8e3, 16e3],
      m = "hatch-m2m-consent",
      p = null;
    function _() {
      return o("WAWebABProps").getABPropConfigValue(
        "ai_hatch_m2m_feature_specific_consent_enabled",
      );
    }
    function f() {
      return h(!0);
    }
    function g() {
      var e = o("WAWebHatchVmConnection").getHatchVmAccountGeneration();
      return h(!1).then(function (t) {
        return { consent: t, generation: e };
      });
    }
    function h(t) {
      if (!_()) return Promise.resolve("allowed");
      var n = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        r = o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
        a = p;
      if (a != null && a.generation === n && a.accountEpoch === r)
        return ((a.isTapWaiting = a.isTapWaiting || t), a.read);
      var i = R(n, 0)
        .then(function (t) {
          return n !==
            o("WAWebHatchVmConnection").getHatchVmAccountGeneration() ||
            r !== o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch()
            ? "unknown"
            : (o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-m2m-consent: read ",
                    "",
                  ])),
                t,
              ),
              t);
        })
        .catch(function () {
          return (
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-m2m-consent: read threw",
                  ])),
              )
              .sendLogs("hatch-m2m-consent-read-threw"),
            "unknown"
          );
        })
        .finally(function () {
          var e;
          ((e = p) == null ? void 0 : e.read) === i && (p = null);
        });
      return (
        (p = { accountEpoch: r, generation: n, isTapWaiting: t, read: i }),
        i
      );
    }
    function y(e, t, n) {
      if (!_()) {
        e();
        return;
      }
      if (b()) {
        n == null || n();
        return;
      }
      var r = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        a = o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch();
      f().then(function (i) {
        if (
          r !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration() ||
          a !== o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch()
        ) {
          n == null || n();
          return;
        }
        i === "allowed" ? e() : (v(i), t == null || t());
      });
    }
    async function C() {
      if (!_()) return !0;
      if (b()) return !1;
      var e = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        t = o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
        n = await f();
      return e !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration() ||
        t !== o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch()
        ? !1
        : n !== "allowed"
          ? (v(n), !1)
          : !0;
    }
    function b() {
      var e = p;
      return (
        e != null &&
        e.isTapWaiting &&
        e.generation ===
          o("WAWebHatchVmConnection").getHatchVmAccountGeneration() &&
        e.accountEpoch ===
          o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch()
      );
    }
    function v(e) {
      o("WDSToastImperativeHost").showWDSToast({
        dedupId: m,
        message: S(e),
        type: "error",
      });
    }
    function S(e) {
      return e === "not_accepted"
        ? s._(/*BTDS*/ "")
        : e === "unknown"
          ? s._(/*BTDS*/ "")
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    async function R(e, t) {
      var n = await o(
        "WAWebHatchVmCredentials",
      ).waWebHatchVmCredentials.readChannelTosStatus();
      if (e !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration())
        return "unknown";
      var r = d[t];
      return n.kind !== "retryable" || r == null
        ? L(n)
        : (await new Promise(function (e) {
            return self.setTimeout(e, r);
          }),
          e !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
            ? "unknown"
            : R(e, t + 1));
    }
    function L(e) {
      return e.kind !== "ok"
        ? (o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-m2m-consent: read failed kind=",
                  "",
                ])),
              e.kind,
            )
            .sendLogs("hatch-m2m-consent-read-failed"),
          "unknown")
        : e.acceptance === "not_accepted"
          ? "not_accepted"
          : "allowed";
    }
    ((l.isHatchM2MFeatureConsentEnabled = _),
      (l.readHatchM2MConsent = f),
      (l.readHatchM2MConsentInBackground = g),
      (l.continueAfterHatchM2MConsent = y),
      (l.isHatchM2MActionAllowed = C),
      (l.isHatchM2MConsentReadRunning = b),
      (l.showHatchM2MConsentToast = v),
      (l.hatchM2MConsentRefusalText = S));
  },
  226,
);
