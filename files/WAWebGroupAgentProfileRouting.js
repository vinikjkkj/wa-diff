__d(
  "WAWebGroupAgentProfileRouting",
  [
    "$InternalEnum",
    "WAWebBotGroupGatingUtils",
    "WAWebBotProduct",
    "WAWebBotProfileCollection",
    "WAWebBotStaticProfiles",
    "WAWebBotUtils",
    "WAWebHatchFrontendGating",
    "WAWebUserPrefsMeUser",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
        BASIC_CARD: "basic_card",
        OWNER_CARD: "owner_card",
      }),
      s = n("$InternalEnum")({ HATCH_CHAT: "hatch_chat", NONE: "none" });
    function u(e, t, n) {
      return (n === void 0 && (n = S(e)), c(e, t == null ? void 0 : t.id, n));
    }
    function c(e, t, n) {
      return (n === void 0 && (n = S(e)), L(e, t) ? R(e, n) : null);
    }
    function d(e, t) {
      return (t === void 0 && (t = S(e)), E(e) ? R(e, t) : null);
    }
    function m(e, t) {
      if (!L(e, t == null ? void 0 : t.id)) return !1;
      var n = S(e);
      return $(e, k(n), n == null ? void 0 : n.creatorLid);
    }
    function p(e) {
      return _(e, S(e));
    }
    function _(e, t) {
      return !E(e) || t == null || t.isDeleted === !0 || t.isDeprecated === !0
        ? !1
        : $(e, k(t), t.creatorLid);
    }
    function f(e, t) {
      var n = o("WAWebBotProfileCollection").BotProfileCollection.get(e);
      if (
        (n == null ? void 0 : n.lastFetchedTimeMs) == null ||
        n.isDeleted === !0 ||
        n.isDeprecated === !0 ||
        !L(e, t == null ? void 0 : t.id)
      )
        return !1;
      var r = o("WAWebBotProduct").groupAgentRenderedProduct(n.product);
      return r != null &&
        r !== o("WAWebBotProduct").BotProduct.THIRD_PARTY &&
        !D(e, r)
        ? !1
        : o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled();
    }
    function g(e, t, n) {
      return h(e, t == null ? void 0 : t.id, n);
    }
    function h(e, t, n) {
      return y(c(e, t), n);
    }
    function y(t, n) {
      return t == null ? null : { info: t === e.OWNER_CARD, remove: n };
    }
    function C(e) {
      return e.info || e.remove;
    }
    function b(e, t) {
      return v(e, t == null ? void 0 : t.id);
    }
    function v(t, n) {
      return (function (t) {
        if (t === e.OWNER_CARD) return s.HATCH_CHAT;
        if (t === e.BASIC_CARD) return s.NONE;
        if (t == null) return null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(c(t, n));
    }
    function S(e) {
      var t = o("WAWebBotProfileCollection").BotProfileCollection.get(e);
      return t == null
        ? null
        : {
            creatorLid: t.creatorLid,
            isDeleted: t.isDeleted,
            isDeprecated: t.isDeprecated,
            lastFetchedTimeMs: t.lastFetchedTimeMs,
            product: t.product,
          };
    }
    function R(t, n) {
      var r = k(n);
      return (r != null && !D(t, r)) ||
        !o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
        ? null
        : x(t, r, n == null ? void 0 : n.creatorLid)
          ? e.OWNER_CARD
          : e.BASIC_CARD;
    }
    function L(e, t) {
      return t == null ? !1 : t.isGroup() && E(e);
    }
    function E(e) {
      return e.isFbidBot() && !o("WAWebBotStaticProfiles").isStaticProfile(e);
    }
    function k(e) {
      return e == null || e.lastFetchedTimeMs == null
        ? null
        : o("WAWebBotProduct").groupAgentRenderedProduct(e.product);
    }
    function I(e, t) {
      return o("WAWebBotProduct").isMuseAgentProduct(e, t);
    }
    function T(e, t, n) {
      return !o(
        "WAWebBotGroupGatingUtils",
      ).isStandardBotProfileGroupEnabled() ||
        !o("WAWebBotUtils").isWidStandardGroupAgentFbidWid(e) ||
        o("WAWebBotStaticProfiles").isStaticProfile(e)
        ? !1
        : n == null || I(e, t);
    }
    function D(e, t) {
      return I(e, t);
    }
    function x(e, t, n) {
      return (
        $(e, t, n) && o("WAWebHatchFrontendGating").isHatchIntegrationEnabled()
      );
    }
    function $(e, t, n) {
      var r = o("WAWebUserPrefsMeUser").getMaybeMeLidUser();
      return (
        I(e, t) &&
        n != null &&
        r != null &&
        n === r.user &&
        o("WAWebBotGroupGatingUtils").isMuseGroupAgentRenderingEnabled()
      );
    }
    ((l.GroupAgentProfileDestination = e),
      (l.GroupAgentOneToOneTarget = s),
      (l.getGroupAgentProfileDestination = u),
      (l.getGroupAgentProfileDestinationFor = c),
      (l.getMuseAgentProfileDestinationOutsideGroup = d),
      (l.isViewerOwnMuseGroupAgent = m),
      (l.isViewerOwnLiveMuseAgent = p),
      (l.isViewerOwnLiveHatchAgentProfile = _),
      (l.isOpenGroupAiAgent = f),
      (l.getGroupAgentParticipantActions = g),
      (l.getGroupAgentParticipantActionsFor = h),
      (l.getGroupAgentParticipantActionsForDestination = y),
      (l.hasGroupAgentParticipantAction = C),
      (l.getGroupAgentOneToOneTarget = b),
      (l.getGroupAgentOneToOneTargetFor = v),
      (l.isMuseGroupAgentProfileProduct = I),
      (l.isMuseGroupAgentProfileState = T));
  },
  98,
);
