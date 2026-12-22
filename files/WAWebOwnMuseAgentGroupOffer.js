__d(
  "WAWebOwnMuseAgentGroupOffer",
  [
    "WAWebBotGroupGatingUtils",
    "WAWebBotProfileCollection",
    "WAWebBotUtils",
    "WAWebFrontendChatGetters",
    "WAWebFrontendContactGetters",
    "WAWebGetMaybeChatById",
    "WAWebGroupMetadataGetters",
    "WAWebGroupStringsAction",
    "WAWebGroupType",
    "WAWebLimitSharingUIUtils",
    "WAWebToast.react",
    "WAWebToastManager",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = new Set(["GROUP_MUSE", "group_muse"]);
    function c(e, t) {
      var n = o("WAWebGetMaybeChatById").getMaybeChatById(e),
        r = n == null ? null : d(n);
      return r != null && p(r, t);
    }
    function d(e) {
      var t = o("WAWebFrontendChatGetters").getGroupMetadata(e);
      return t == null
        ? null
        : {
            acp2Setting: o("WAWebFrontendChatGetters").getAcp2Setting(e),
            chatId: e.id,
            groupMetadata: t,
            groupType: o("WAWebGroupMetadataGetters").getGroupType(t),
            hasGroupMuseAgent: g(t.participants),
            hasOpenAgent: h(t.participants),
            hasTeeAgent: y(t.participants),
            limitSharing: o("WAWebFrontendChatGetters").getLimitSharing(e),
          };
    }
    function m(e) {
      o("WAWebToastManager").ToastManager.open(
        s.jsx(o("WAWebToast.react").Toast, {
          msg: o("WAWebGroupStringsAction").addFailedString({
            _status: 403,
            memberNames: o("WAWebFrontendContactGetters").getFormattedShortName(
              e,
            ),
            plural: 1,
          }),
        }),
      );
    }
    function p(e, t) {
      var n;
      return (
        ((n = e.groupMetadata) == null ? void 0 : n.participants.get(t.id)) ==
          null && _(e)
      );
    }
    function _(e) {
      return f(e) == null;
    }
    function f(e) {
      var t = e.acp2Setting,
        n = e.chatId,
        r = e.groupMetadata,
        a = e.groupType,
        i = e.hasGroupMuseAgent,
        l = e.hasOpenAgent,
        s = e.hasTeeAgent,
        u = e.limitSharing;
      return a === o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP ||
        (r == null ? void 0 : r.hasCapi) === !0
        ? "group_type"
        : o("WAWebLimitSharingUIUtils").isLimitSharingReceiverEnabledFor({
              acp2Setting: t,
              chatId: n,
              limitSharing: u,
            })
          ? "advanced_chat_privacy"
          : i
            ? "group_muse"
            : s
              ? "meta_ai_tee_agent"
              : l &&
                  o(
                    "WAWebBotGroupGatingUtils",
                  ).isGroupAgentMutualExclusionEnabled()
                ? "meta_ai_open_agent"
                : null;
    }
    function g(e) {
      return e.some(function (e) {
        var t;
        return u.has(
          (t = o("WAWebBotProfileCollection").BotProfileCollection.get(e.id)) ==
            null
            ? void 0
            : t.product,
        );
      });
    }
    function h(e) {
      return e.some(function (e) {
        return o("WAWebBotUtils").isWidOpenGroupMetaBotFbidWid(e.id);
      });
    }
    function y(e) {
      return e.some(function (e) {
        return o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(e.id);
      });
    }
    ((l.GROUP_MUSE_PRODUCTS = u),
      (l.canOfferOwnMuseAgentNow = c),
      (l.getOwnMuseAgentGroupState = d),
      (l.openOwnMuseAgentAddFailedToast = m),
      (l.canOfferOwnMuseAgentIn = p),
      (l.canGroupTakeOwnMuseAgent = _),
      (l.getOwnMuseAgentGroupRefusal = f),
      (l.hasOpenAgentIn = h),
      (l.hasTeeAgentIn = y));
  },
  98,
);
