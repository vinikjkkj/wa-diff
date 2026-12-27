__d(
  "ConversionsAPISendToDeveloperTextInput",
  [
    "AdsCAPISetupQualityWarningFbts",
    "CIWebmailValidator",
    "ConversionsAPIEmailStatus",
    "CurrentBusinessUser",
    "GeoTextInput.react",
    "SignalsConversionsAPIOnboardingFlowDataManager",
    "geoMargin",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useCallback,
      d = u.useEffect;
    function m(e) {
      var t = e.businessID,
        n = e.emailInput,
        a = e.pixelID,
        i = e.setEmailInput,
        l = e.setIsInviteButtonDisabled,
        u = e.setPixelTasks,
        m = e.setSelectedUserID,
        p = e.setSendingInstructionsToUser,
        _ = e.setUserBusinessStatus,
        f = e.userBusinessStatus,
        g = c(
          function (e) {
            var t =
              e.length === 0
                ? r("ConversionsAPIEmailStatus").NO_EMAIL
                : r("ConversionsAPIEmailStatus").INVALID_EMAIL;
            (_(t), l(!0));
          },
          [_, l],
        ),
        h = c(
          function (e) {
            i(e);
            var n = o("CIWebmailValidator").isValidEmail(e);
            !n || t == null
              ? g(e)
              : e === r("CurrentBusinessUser").email
                ? (_(r("ConversionsAPIEmailStatus").CURRENT_USER_EMAIL), l(!0))
                : (p(!0),
                  o(
                    "SignalsConversionsAPIOnboardingFlowDataManager",
                  ).checkUserRoleOnBusinessViaEmail({
                    businessID: t,
                    email: e,
                    pixelID: a,
                    setEmailUserStatus: _,
                    setIsSendButtonLoading: p,
                    setIsSendEmailButtonDisabled: l,
                    setPixelTasks: u != null ? u : function () {},
                    setSelectedUserID: m != null ? m : function () {},
                  }));
          },
          [g, _, l, p, t, a, u, m, i],
        );
      return (
        d(
          function () {
            var e = o("CIWebmailValidator").isValidEmail(n);
            e || g(n);
          },
          [f, n, g],
        ),
        s.jsx(r("GeoTextInput.react"), {
          "data-testid": void 0,
          isLabelHidden: !0,
          label: "Add a recipient",
          onChange: function (t) {
            return h(t);
          },
          placeholder: o("AdsCAPISetupQualityWarningFbts").EMAIL_INPUT_LABEL,
          xstyle: r("geoMargin").end8,
        })
      );
    }
    ((m.displayName = m.name + " [from " + i.id + "]"), (l.default = m));
  },
  98,
);
