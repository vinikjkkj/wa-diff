__d(
  "WAWebHatchM2MConsentStatus",
  [
    "fbt",
    "WALogger",
    "WAWebABProps",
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
      if (!_()) return Promise.resolve("allowed");
      var t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        n = p;
      if (n != null && n.generation === t) return n.read;
      var r = b(t, 0)
        .then(function (n) {
          return t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
            ? "unknown"
            : (o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-m2m-consent: read ",
                    "",
                  ])),
                n,
              ),
              n);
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
          ((e = p) == null ? void 0 : e.read) === r && (p = null);
        });
      return ((p = { generation: t, read: r }), r);
    }
    function g(e, t) {
      if (!_()) {
        e();
        return;
      }
      if (!h()) {
        var n = o("WAWebHatchVmConnection").getHatchVmAccountGeneration();
        f().then(function (r) {
          n === o("WAWebHatchVmConnection").getHatchVmAccountGeneration() &&
            (r === "allowed" ? e() : (y(r), t == null || t()));
        });
      }
    }
    function h() {
      var e;
      return (
        ((e = p) == null ? void 0 : e.generation) ===
        o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
      );
    }
    function y(e) {
      o("WDSToastImperativeHost").showWDSToast({
        dedupId: m,
        message: C(e),
        type: "error",
      });
    }
    function C(e) {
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
    async function b(e, t) {
      var n = await o(
        "WAWebHatchVmCredentials",
      ).waWebHatchVmCredentials.readChannelTosStatus();
      if (e !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration())
        return "unknown";
      var r = d[t];
      return n.kind !== "retryable" || r == null
        ? v(n)
        : (await new Promise(function (e) {
            return self.setTimeout(e, r);
          }),
          e !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
            ? "unknown"
            : b(e, t + 1));
    }
    function v(e) {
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
      (l.continueAfterHatchM2MConsent = g),
      (l.isHatchM2MConsentReadRunning = h),
      (l.showHatchM2MConsentToast = y),
      (l.hatchM2MConsentRefusalText = C));
  },
  226,
);
