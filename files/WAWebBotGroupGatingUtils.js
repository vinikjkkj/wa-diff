__d(
  "WAWebBotGroupGatingUtils",
  ["$InternalEnum", "WAWebABProps", "WAWebBotProduct", "WAWebBotUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({ GROUP: "group", ONE_TO_ONE: "one_to_one" });
    function s(e) {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "ai_standard_bot_profile_group_enabled",
          e,
        ) === !0
      );
    }
    function u() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "ai_group_agent_sender_timezone_enabled",
        ) === !0
      );
    }
    function c() {
      return s() && d();
    }
    function d() {
      return (
        o("WAWebABProps").getABPropConfigValue("ai_hatch_3p_bot_enabled") === !0
      );
    }
    function m() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_3p_bot_group_add_companion_enabled",
        ) === !0 &&
        s() &&
        d() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_3p_bot_group_add_enabled",
        ) === !0
      );
    }
    function p() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "ai_group_agent_mutual_exclusion_enabled",
        ) === !0
      );
    }
    function _(e) {
      return (
        o("WAWebBotProduct").botProductFromServerValue(e) ===
        o("WAWebBotProduct").BotProduct.MUSE
      );
    }
    function f(t, n) {
      return n !== e.GROUP ||
        (t == null ? void 0 : t.isDeprecated) === !0 ||
        (t == null ? void 0 : t.isDeleted) === !0 ||
        !_(t == null ? void 0 : t.product)
        ? !1
        : s();
    }
    function g(e, t) {
      return t
        ? !1
        : o("WAWebBotUtils").isMetaAiBot(e) ||
            o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(e)
          ? !0
          : s();
    }
    function h() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_ai_group_open_support",
      ) !== !0
        ? !1
        : o("WAWebABProps").getABPropConfigValue(
            "ai_group_participation_enabled",
          ) === !0;
    }
    function y() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_ai_group_open_support",
      ) !== !0
        ? !1
        : o("WAWebABProps").getABPropConfigValue(
            "ai_group_participation_add_tee_enabled",
          ) === !0;
    }
    function C(e) {
      return o("WAWebBotUtils").isWidOpenGroupMetaBotFbidWid(e)
        ? h()
        : o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(e)
          ? !0
          : s();
    }
    function b(e) {
      return e == null
        ? !1
        : o("WAWebBotUtils").isWidOpenGroupMetaBotFbidWid(e)
          ? S()
          : o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(e)
            ? y()
            : o("WAWebBotUtils").isWidStandardGroupAgentFbidWid(e) && s();
    }
    function v(e) {
      var t = e.authorWid,
        n = e.botGroupParticipant,
        r = e.chatWid,
        a = e.isBotInvoke;
      return (r == null ? void 0 : r.isGroup()) !== !0 || n == null || !b(n)
        ? !1
        : !o("WAWebBotUtils").isWidStandardGroupAgentFbidWid(n) ||
            a ||
            (t == null ? void 0 : t.equals(n)) === !0;
    }
    function S() {
      return (
        o("WAWebABProps").getABPropConfigValue("web_ai_group_open_support") ===
        !0
      );
    }
    function R(e) {
      return S() && (e == null ? void 0 : e.isOpenBotGroup) === !0
        ? o("WAWebBotUtils").META_BOT_FBID_WID
        : y() && (e == null ? void 0 : e.isTeeBotGroup) === !0
          ? o("WAWebBotUtils").META_BOT_TEE_FBID_WID
          : null;
    }
    function L(e) {
      return o("WAWebBotUtils").isWidOpenGroupMetaBotFbidWid(e)
        ? S()
        : o("WAWebBotUtils").isWidStandardGroupAgentFbidWid(e) && s();
    }
    ((l.BotGroupContext = e),
      (l.isStandardBotProfileGroupEnabled = s),
      (l.isGroupAgentSenderTimezoneEnabled = u),
      (l.isMuseGroupAgentRenderingEnabled = c),
      (l.isMuseProductSupported = d),
      (l.isMuseGroupAddEnabled = m),
      (l.isGroupAgentMutualExclusionEnabled = p),
      (l.isGroupAgentProduct = _),
      (l.isGroupAgent = f),
      (l.isGroupBotInvokeAllowed = g),
      (l.isOpenGroupBotParticipantAddEnabled = h),
      (l.isTEEGroupBotParticipantAddEnabled = y),
      (l.isAgentListedInGroupInfoResponse = C),
      (l.isGroupBotParticipantEnabled = b),
      (l.isGroupBotMessage = v),
      (l.isOpenGroupBotSendEnabled = S),
      (l.getSendGroupBotParticipant = R),
      (l.isGroupRevokeAgentTarget = L));
  },
  98,
);
