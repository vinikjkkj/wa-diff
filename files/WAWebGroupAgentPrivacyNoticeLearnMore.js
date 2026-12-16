__d(
  "WAWebGroupAgentPrivacyNoticeLearnMore",
  [
    "WAWebBotGroupGatingUtils",
    "WAWebExternalLink.react",
    "WAWebFaqUrl",
    "WAWebGroupAgentPrivacyNoticeKind",
    "WAWebGroupAgentSecurityDialog.react",
    "WAWebGroupAgentSecurityVariant",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (
        o("WAWebGroupAgentPrivacyNoticeKind").getGroupAgentPrivacyNotice(e)
          .kind !==
        o("WAWebGroupAgentPrivacyNoticeKind").GroupAgentPrivacyNoticeKind
          .THIRD_PARTY
      );
    }
    function s(e) {
      var t = o("WAWebGroupAgentPrivacyNoticeKind").getGroupAgentPrivacyNotice(
          e,
        ),
        n = t.kind;
      if (
        n ===
          o("WAWebGroupAgentPrivacyNoticeKind").GroupAgentPrivacyNoticeKind
            .GROUP_MUSE &&
        o("WAWebGroupAgentPrivacyNoticeKind").isGroupMuseNoticeRendered()
      ) {
        o("WAWebExternalLink.react").openExternalLink(
          o("WAWebFaqUrl").getGroupMuseNoticeLearnMoreUrl(),
        );
        return;
      }
      var r =
        n ===
        o("WAWebGroupAgentPrivacyNoticeKind").GroupAgentPrivacyNoticeKind
          .META_AI
          ? o("WAWebGroupAgentSecurityVariant").GroupAgentSecurityVariant
              .META_AI
          : n ===
                o("WAWebGroupAgentPrivacyNoticeKind")
                  .GroupAgentPrivacyNoticeKind.MUSE ||
              n ===
                o("WAWebGroupAgentPrivacyNoticeKind")
                  .GroupAgentPrivacyNoticeKind.MUSE_SHARED_HISTORY
            ? o("WAWebBotGroupGatingUtils").isMuseGroupAgentRenderingEnabled()
              ? o("WAWebGroupAgentSecurityVariant").GroupAgentSecurityVariant
                  .MUSE
              : o("WAWebGroupAgentSecurityVariant").GroupAgentSecurityVariant
                  .GENERIC
            : n ===
                  o("WAWebGroupAgentPrivacyNoticeKind")
                    .GroupAgentPrivacyNoticeKind.GROUP_MUSE ||
                n ===
                  o("WAWebGroupAgentPrivacyNoticeKind")
                    .GroupAgentPrivacyNoticeKind.GENERIC
              ? o("WAWebGroupAgentSecurityVariant").GroupAgentSecurityVariant
                  .GENERIC
              : n ===
                  o("WAWebGroupAgentPrivacyNoticeKind")
                    .GroupAgentPrivacyNoticeKind.THIRD_PARTY
                ? null
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        n,
                    );
                  })();
      r != null &&
        o("WAWebGroupAgentSecurityDialog.react").openGroupAgentSecurityDialog(
          r,
        );
    }
    ((l.hasGroupTransitionToBotGroupLearnMore = e),
      (l.openGroupTransitionToBotGroupLearnMore = s));
  },
  98,
);
