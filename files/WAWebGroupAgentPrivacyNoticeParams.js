__d(
  "WAWebGroupAgentPrivacyNoticeParams",
  ["WAWebBotUtils", "WAWebDecodeJid"],
  function (t, n, r, o, a, i, l) {
    var e = "group_agent",
      s = "group_agent_generic",
      u = "group_agent_third_party",
      c = "group_agent_group_muse";
    function d(t) {
      return (t == null ? void 0 : t[0]) === e;
    }
    function m(e) {
      return (e == null ? void 0 : e[0]) === c;
    }
    function p(e) {
      return (e == null ? void 0 : e[0]) === s;
    }
    function _(e) {
      var t = e == null ? void 0 : e[1];
      return (e == null ? void 0 : e[0]) === u &&
        t != null &&
        typeof t != "string"
        ? t
        : null;
    }
    function f(t) {
      var n = t == null ? void 0 : t[1];
      return (t == null ? void 0 : t[0]) === e &&
        n != null &&
        typeof n != "string"
        ? n
        : null;
    }
    function g(e) {
      var t = e == null ? void 0 : e[0],
        n = typeof t == "string" ? o("WAWebDecodeJid").decodeJid(t) : t;
      return n != null &&
        typeof n != "string" &&
        o("WAWebBotUtils").isWidStandardGroupAgentFbidWid(n)
        ? n
        : null;
    }
    ((l.GROUP_AGENT_PRIVACY_NOTICE_PARAM = e),
      (l.GENERIC_GROUP_AGENT_PRIVACY_NOTICE_PARAM = s),
      (l.THIRD_PARTY_GROUP_AGENT_PRIVACY_NOTICE_PARAM = u),
      (l.GROUP_MUSE_PRIVACY_NOTICE_PARAM = c),
      (l.isGroupAgentPrivacyNoticeParams = d),
      (l.isGroupMusePrivacyNoticeParams = m),
      (l.isGenericGroupAgentPrivacyNoticeParams = p),
      (l.getThirdPartyGroupAgentPrivacyNoticeAgent = _),
      (l.getMuseSharedHistoryPrivacyNoticeAgent = f),
      (l.getSyncedGroupAgentPrivacyNoticeAgent = g));
  },
  98,
);
