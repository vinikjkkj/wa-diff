__d(
  "WAWebGroupAgentPrivacyNoticeKind",
  [
    "$InternalEnum",
    "WAWebBotGroupGatingUtils",
    "WAWebBotProduct",
    "WAWebBotProfileCollection",
    "WAWebGroupAgentPrivacyNoticeParams",
    "WAWebGroupAgentProfileRouting",
    "WAWebGroupMuseDisplayGating",
  ],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum")({
      META_AI: "meta_ai",
      MUSE: "muse",
      MUSE_SHARED_HISTORY: "muse_shared_history",
      GROUP_MUSE: "group_muse",
      GENERIC: "generic",
      THIRD_PARTY: "third_party",
    });
    function s() {
      return (
        o("WAWebBotGroupGatingUtils").isMuseGroupAgentRenderingEnabled() &&
        o("WAWebGroupMuseDisplayGating").isGroupMuseDisplayEnabled()
      );
    }
    function u(t, n) {
      var r = o(
        "WAWebGroupAgentPrivacyNoticeParams",
      ).getMuseSharedHistoryPrivacyNoticeAgent(t);
      if (r != null) return { agent: r, kind: e.MUSE_SHARED_HISTORY };
      if (
        o("WAWebGroupAgentPrivacyNoticeParams").isGroupAgentPrivacyNoticeParams(
          t,
        )
      )
        return { agent: null, kind: e.MUSE };
      if (
        o("WAWebGroupAgentPrivacyNoticeParams").isGroupMusePrivacyNoticeParams(
          t,
        )
      )
        return { agent: null, kind: e.GROUP_MUSE };
      if (
        o(
          "WAWebGroupAgentPrivacyNoticeParams",
        ).isGenericGroupAgentPrivacyNoticeParams(t)
      )
        return { agent: null, kind: e.GENERIC };
      var a = o(
        "WAWebGroupAgentPrivacyNoticeParams",
      ).getThirdPartyGroupAgentPrivacyNoticeAgent(t);
      if (a != null) return { agent: a, kind: e.THIRD_PARTY };
      var i = o(
        "WAWebGroupAgentPrivacyNoticeParams",
      ).getSyncedGroupAgentPrivacyNoticeAgent(t);
      return i == null
        ? { agent: null, kind: e.META_AI }
        : { agent: i, kind: d(i, n) };
    }
    function c(e) {
      var t, n;
      return (t =
        (n = o(
          "WAWebGroupAgentPrivacyNoticeParams",
        ).getThirdPartyGroupAgentPrivacyNoticeAgent(e)) != null
          ? n
          : o(
              "WAWebGroupAgentPrivacyNoticeParams",
            ).getMuseSharedHistoryPrivacyNoticeAgent(e)) != null
        ? t
        : o(
            "WAWebGroupAgentPrivacyNoticeParams",
          ).getSyncedGroupAgentPrivacyNoticeAgent(e);
    }
    function d(t, n) {
      var r,
        a = o("WAWebBotProduct").botProductFromServerValue(
          n != null
            ? n
            : (r = o("WAWebBotProfileCollection").BotProfileCollection.get(
                  t,
                )) == null
              ? void 0
              : r.product,
        );
      return o("WAWebGroupAgentProfileRouting").isMuseGroupAgentProfileProduct(
        t,
        a,
      )
        ? e.MUSE
        : a === o("WAWebBotProduct").BotProduct.GROUP_MUSE
          ? e.GROUP_MUSE
          : a === o("WAWebBotProduct").BotProduct.THIRD_PARTY
            ? e.THIRD_PARTY
            : e.GENERIC;
    }
    ((l.GroupAgentPrivacyNoticeKind = e),
      (l.isGroupMuseNoticeRendered = s),
      (l.getGroupAgentPrivacyNotice = u),
      (l.getGroupAgentPrivacyNoticeProfileAgent = c));
  },
  98,
);
