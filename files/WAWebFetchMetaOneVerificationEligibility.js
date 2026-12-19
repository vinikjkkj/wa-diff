__d(
  "WAWebFetchMetaOneVerificationEligibility",
  ["WALogger", "WAWebGetBusinessEligibilityJob", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 864e5,
      u = 600 * 1e3,
      c = null,
      d = null;
    function m() {
      var e = c;
      return e != null && Date.now() < e.expiresAtMs
        ? Promise.resolve(e.value)
        : (d == null &&
            (d = p().finally(function () {
              d = null;
            })),
          d);
    }
    async function p() {
      try {
        var t = await o(
            "WAWebGetBusinessEligibilityJob",
          ).getBusinessEligibility({ checkMetaOne: !0 }),
          n = t.metaOne,
          a =
            (n == null ? void 0 : n.status) === "SUCCESS"
              ? n.verificationEligibility
              : null;
        return ((c = { expiresAtMs: Date.now() + s, value: a }), a);
      } catch (t) {
        return (
          (c = { expiresAtMs: Date.now() + u, value: null }),
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[meta-one-verification-eligibility] fetch failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("meta-one-verification-eligibility-fetch-failed"),
          null
        );
      }
    }
    l.fetchMetaOneVerificationEligibility = m;
  },
  98,
);
