__d(
  "WAWebGetBusinessEligibilityJob",
  [
    "WALogger",
    "WASmaxBizMarketingMessageGetBusinessEligibilityRPC",
    "WAWebBackendErrors",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    function d(e) {
      var t = {};
      if (e.bbPro != null) {
        var n = e.bbPro.status;
        t.bbPro = { status: n };
      }
      if (e.genai != null) {
        var r = e.genai.status;
        t.genai = { status: r };
      }
      if (e.metaVerified != null) {
        var o = e.metaVerified,
          a = o.shouldShowPrivacyInterstitialToNewUsers,
          i = o.status;
        t.metaVerified = babelHelpers.extends(
          {},
          a != null && {
            shouldShowPrivacyInterstitialToNewUsers: a === "true",
          },
          { status: i },
        );
      }
      if (e.marketingMessages != null) {
        var l = e.marketingMessages,
          s = l.expiration,
          u = l.status;
        t.marketingMessages = babelHelpers.extends(
          {},
          s != null && { expiration: s },
          { status: u },
        );
      }
      if (e.metaOne != null) {
        var c = e.metaOne,
          d = c.status,
          m = c.verificationEligibility;
        t.metaOne = babelHelpers.extends(
          {},
          m != null && { verificationEligibility: m },
          { status: d },
        );
      }
      return t;
    }
    async function m(t) {
      t === void 0 && (t = {});
      var n = t,
        r = n.checkBBPro,
        a = r === void 0 ? !1 : r,
        i = n.checkGenAI,
        l = i === void 0 ? !1 : i,
        m = n.checkMarketingMessages,
        p = m === void 0 ? !1 : m,
        _ = n.checkMetaOne,
        f = _ === void 0 ? !1 : _,
        g = n.checkMetaVerified,
        h = g === void 0 ? !1 : g;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[getBusinessEligibility] metaVerified=",
            " marketingMsgs=",
            " genai=",
            " bbPro=",
            " metaOne=",
            "",
          ])),
        h,
        p,
        l,
        a,
        f,
      );
      var y = {};
      (l && (y = babelHelpers.extends({}, y, { featuresGenai: "true" })),
        h &&
          (y = babelHelpers.extends({}, y, { featuresMetaVerified: "true" })),
        p &&
          (y = babelHelpers.extends({}, y, {
            featuresMarketingMessages: "true",
          })),
        a && (y = babelHelpers.extends({}, y, { featuresBbPro: "true" })),
        f && (y = babelHelpers.extends({}, y, { featuresMetaOne: "true" })),
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "Sending business eligibility RPC request with args: ",
              "",
            ])),
          JSON.stringify(y),
        ));
      var C = await o(
        "WASmaxBizMarketingMessageGetBusinessEligibilityRPC",
      ).sendGetBusinessEligibilityRPC(y);
      if (C.name === "GetBusinessEligibilityResponseSuccess") {
        var b = d(C.value);
        return (
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "Business eligibility RPC request successful. Result: ",
                "",
              ])),
            JSON.stringify(b),
          ),
          b
        );
      }
      var v = C.value,
        S =
          v.errorIQErrorBadRequestOrForbiddenOrInternalServerErrorOrServiceUnavailableMixinGroup,
        R = S.value.code,
        L = S.value.text;
      throw (
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[getBusinessEligibility] failed: ",
              " code=",
              " text=",
              "",
            ])),
          S.name,
          R,
          L,
        ),
        new (o("WAWebBackendErrors").ServerStatusCodeError)(R, L)
      );
    }
    l.getBusinessEligibility = m;
  },
  98,
);
