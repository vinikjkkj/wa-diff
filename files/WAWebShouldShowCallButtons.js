__d(
  "WAWebShouldShowCallButtons",
  [
    "WALogger",
    "WAWebBizCoexGatingUtils",
    "WAWebChatCollection",
    "WAWebContactGetters",
    "WAWebFrontendChatGetters",
    "WAWebFrontendContactGetters",
    "WAWebGroupMetadataTypeUtils",
    "WAWebGroupType",
    "WAWebLimitSharingGatingUtils",
    "WAWebVoipCapiBusinessCalling",
    "WAWebVoipGatingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      return u({
        acp2Setting: o("WAWebFrontendChatGetters").getAcp2Setting(e),
        chatId: e.id,
        contact: e.contact,
        groupMetadata: o("WAWebFrontendChatGetters").getGroupMetadata(e),
      });
    }
    function u(e) {
      var t,
        n,
        r = e.chatId,
        o = e.groupMetadata,
        a = r.isGroup(),
        i =
          a &&
          ((t = o == null ? void 0 : o.participants.length) != null ? t : 0) ===
            1,
        l =
          !m(r, o) ||
          (a &&
            (((o == null ? void 0 : o.announce) === !0 &&
              !(
                (n = o == null ? void 0 : o.participants.iAmAdmin()) != null &&
                n
              )) ||
              i)),
        s = d(e) && !l;
      return { shouldShow: s, shouldDisableStartCall: l };
    }
    function c(e) {
      if (e.contact == null) return !1;
      var t = {
        acp2Setting: o("WAWebFrontendChatGetters").getAcp2Setting(e),
        chatId: e.id,
        contact: e.contact,
        groupMetadata: o("WAWebFrontendChatGetters").getGroupMetadata(e),
      };
      return d(t) && m(t.chatId, t.groupMetadata);
    }
    function d(e) {
      var t = e.acp2Setting,
        n = e.chatId,
        r = e.contact,
        a = e.groupMetadata;
      return (
        L(r) &&
        o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(a) !==
          o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP &&
        (a == null ? void 0 : a.hasCapi) !== !0 &&
        !n.isNewsletter() &&
        !n.isBroadcast() &&
        !o("WAWebLimitSharingGatingUtils").isAcp2RestrictedSetting(n, t)
      );
    }
    function m(e, t) {
      return e.isGroup()
        ? t != null &&
            t.participants.iAmMember() &&
            !t.isSuspendedOrTerminated()
        : !0;
    }
    function p(e) {
      return s(e).shouldShow;
    }
    function _(e) {
      return u(e).shouldShow;
    }
    function f(e) {
      return !e.isBot() && !e.isAiHub() && !e.isPSA();
    }
    function g(e) {
      var t = e.contact;
      return (
        t == null ||
        !E(t) ||
        o("WAWebVoipCapiBusinessCalling").canVideoCallCapiBusiness(t)
      );
    }
    function h(e) {
      var t = e.contact;
      return (
        !E(t) || o("WAWebVoipCapiBusinessCalling").canVideoCallCapiBusiness(t)
      );
    }
    function y(e) {
      var t = e.contact;
      return (
        t == null ||
        C({
          acp2Setting: e.acp2Setting,
          chatId: e.id,
          contact: t,
          groupMetadata: e.groupMetadata,
        })
      );
    }
    function C(e) {
      var t = e.contact;
      return !E(t);
    }
    function b(e) {
      return v({
        contactId: e.id,
        isContactBlocked: o("WAWebFrontendContactGetters").getIsContactBlocked(
          e,
        ),
        isEnterprise: e.isEnterprise,
        isMe: o("WAWebContactGetters").getIsMe(e),
      });
    }
    function v(e) {
      return !e.isEnterprise && I(e);
    }
    function S(e, t) {
      return R(
        o("WAWebChatCollection").ChatCollection.getLatestChatForWid(e),
        t,
      );
    }
    function R(t, n) {
      return t == null ||
        !o("WAWebLimitSharingGatingUtils").isChatAcp2Restricted(t)
        ? !1
        : (o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: ",
                " refused in a restricted chat",
              ])),
            n,
          ),
          !0);
    }
    function L(e) {
      return (
        k(e) &&
        (!e.isEnterprise ||
          o("WAWebVoipCapiBusinessCalling").canCallCapiBusiness(e))
      );
    }
    function E(e) {
      return (
        e.isEnterprise &&
        o("WAWebVoipGatingUtils").isCapiCallingEntryPointEnabled()
      );
    }
    function k(e) {
      return I({
        contactId: e.id,
        isContactBlocked: o("WAWebFrontendContactGetters").getIsContactBlocked(
          e,
        ),
        isEnterprise: e.isEnterprise,
        isMe: o("WAWebContactGetters").getIsMe(e),
      });
    }
    function I(e) {
      var t = e.contactId,
        n = e.isContactBlocked,
        r = e.isMe;
      return (
        !r &&
        !n &&
        f(t) &&
        !o(
          "WAWebBizCoexGatingUtils",
        ).isCallingDisabledOnAuthAgentSoftOffboarded()
      );
    }
    ((l.getCallButtonsState = s),
      (l.getCallButtonsStateFor = u),
      (l.canJoinOngoingCallInChat = c),
      (l.shouldShowCallButtons = p),
      (l.shouldShowCallButtonsFor = _),
      (l.canBeCallParticipant = f),
      (l.canVideoCallInChat = g),
      (l.canVideoCallInChatFor = h),
      (l.canAddChatContactToCall = y),
      (l.canAddChatContactToCallFor = C),
      (l.canCallContact = b),
      (l.canCallContactFor = v),
      (l.refusesRestrictedPeerCall = S),
      (l.refusesRestrictedChatCall = R));
  },
  98,
);
