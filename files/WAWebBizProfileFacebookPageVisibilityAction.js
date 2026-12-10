__d(
  "WAWebBizProfileFacebookPageVisibilityAction",
  [
    "WALogger",
    "WAWebBizProfileBusinessTokenWrite",
    "WAWebBizProfileFacebookPageVisibilityJob",
    "WAWebBizProfileGraphQLErrorCode",
    "WAWebFetchWithAdAccountToken",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = Promise.resolve({ type: "updated" });
    function m(e) {
      var t = d.then(function () {
        return p(e);
      });
      return ((d = t), t);
    }
    async function p(t) {
      try {
        var n = await o(
          "WAWebBizProfileBusinessTokenWrite",
        ).writeWithBusinessToken(function (e) {
          return o(
            "WAWebBizProfileFacebookPageVisibilityJob",
          ).updateFacebookPageVisibleOnProfile(e, t);
        }, "biz-profile-facebook-page-visibility-late-failure");
        if (n.type === "token_timed_out")
          return (
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "Linked Facebook Page visibility update timed out waiting for the business token",
                  ])),
              )
              .sendLogs("biz-profile-facebook-page-visibility-token-timeout"),
            _("token_timeout")
          );
        var a = n.value;
        return a !== t
          ? (o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "Linked Facebook Page visibility update was not applied",
                  ])),
              )
              .sendLogs("biz-profile-facebook-page-visibility-not-applied"),
            _("not_applied"))
          : { type: "updated" };
      } catch (e) {
        return e instanceof
          o("WAWebFetchWithAdAccountToken").FetchAdAccountTokenError ||
          e instanceof
            o("WAWebBizProfileBusinessTokenWrite").NotABusinessTokenError
          ? (o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "Linked Facebook Page visibility update has no WhatsApp business token",
                  ])),
              )
              .sendLogs(
                "biz-profile-facebook-page-visibility-no-business-token",
              ),
            _("no_business_token"))
          : (o("WALogger")
              .ERROR(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "Linked Facebook Page visibility update failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("biz-profile-facebook-page-visibility-update-failed"),
            _(
              "request_failed",
              o("WAWebBizProfileGraphQLErrorCode").getGraphQLErrorCode(e),
            ));
      }
    }
    function _(e, t) {
      return (
        t === void 0 && (t = null),
        { errorCode: t, reason: e, type: "failed" }
      );
    }
    l.updateLinkedFacebookPageShownOnProfile = m;
  },
  98,
);
