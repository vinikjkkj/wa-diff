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
      var r = o(
        "WAWebGroupAgentPrivacyNoticeParams",
      ).getThirdPartyGroupAgentPrivacyNoticeAgent(t);
      if (r != null) return { agent: r, kind: e.THIRD_PARTY };
      var a = o(
        "WAWebGroupAgentPrivacyNoticeParams",
      ).getSyncedGroupAgentPrivacyNoticeAgent(t);
      return a == null
        ? { agent: null, kind: e.META_AI }
        : { agent: a, kind: d(a, n) };
    }
    function c(e) {
      var t;
      return (t = o(
        "WAWebGroupAgentPrivacyNoticeParams",
      ).getThirdPartyGroupAgentPrivacyNoticeAgent(e)) != null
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
