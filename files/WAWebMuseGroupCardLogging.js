__d(
  "WAWebMuseGroupCardLogging",
  [
    "WALogger",
    "WAWebBotGroupGatingUtils",
    "WAWebDisplayType",
    "WAWebDrawerManagerGlobalContext",
    "WAWebGroupAgentProfileRouting",
    "WAWebHatchUserJourneyWamEvent",
    "WAWebUnifiedSession",
    "WAWebWamEnumHatchActionType",
    "WAWebWamEnumTsSurface",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = new WeakMap(),
      c = null;
    function d(t, n, a, i, l) {
      try {
        if (!o("WAWebBotGroupGatingUtils").isMuseProductSupported()) return;
        var s = b(a, i),
          u = g(n, s, l),
          c = s + ":" + n.id.toString() + ":" + t.toString();
        if (u.has(c)) return;
        (u.add(c),
          f(
            o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
              .MUSE_GROUP_MEMBER_CARD_IMPRESSION,
            t,
            n,
            s,
          ));
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "muse-group-card: card impression row failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("muse-group-card-impression-log-failed");
      }
    }
    function m(e, t, n, a) {
      try {
        f(
          o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
            .MUSE_GROUP_REMOVE_TAP,
          e,
          t,
          b(n, a),
        );
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "muse-group-card: remove tap row failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("muse-group-remove-tap-log-failed");
      }
    }
    function p() {
      var e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
          "right",
        ),
        t = e == null ? void 0 : e.getCurrentDrawerId();
      return e == null || t == null
        ? null
        : { drawerId: t, elementRef: e.transitionHostRef };
    }
    function _(e, t) {
      var n;
      return e == null || t == null
        ? null
        : ((n = e.elementRef.current) == null ? void 0 : n.contains(t)) === !0
          ? e.drawerId
          : null;
    }
    function f(e, t, n, r) {
      var a;
      o("WAWebBotGroupGatingUtils").isMuseProductSupported() &&
        new (o("WAWebHatchUserJourneyWamEvent").HatchUserJourneyWamEvent)({
          hatchActionType: e,
          hatchSurface: r,
          hatchUserJourneyMetadata: JSON.stringify({ viewer_role: C(t, n) }),
          unifiedSessionId:
            (a = o(
              "WAWebUnifiedSession",
            ).UnifiedSessionManager.getSessionId()) != null
              ? a
              : void 0,
        }).commit();
    }
    function g(e, t, n) {
      var r =
        t === o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD ||
        t === o("WAWebWamEnumTsSurface").TS_SURFACE.VIEW_REPLIES
          ? null
          : n;
      return r == null ? h(e) : y(r);
    }
    function h(e) {
      if (!e.active) return new Set();
      var t = u.get(e);
      if (t != null) return t;
      var n = new Set();
      u.set(e, n);
      var r = function () {
        e.active || (u.delete(e), e.off("change:active", r));
      };
      return (e.on("change:active", r), n);
    }
    function y(e) {
      var t = c;
      if (t != null && t.drawerId === e) return t.keys;
      var n = new Set();
      return ((c = { drawerId: e, keys: n }), n);
    }
    function C(e, t) {
      var n;
      return o("WAWebGroupAgentProfileRouting").isViewerOwnMuseGroupAgent(e, t)
        ? "owner"
        : ((n = t.groupMetadata) == null
              ? void 0
              : n.participants.iAmAdmin()) === !0
          ? "admin"
          : "member";
    }
    function b(e, t) {
      var n;
      return (n = v(t)) != null ? n : S(e);
    }
    function v(e) {
      return e === o("WAWebDisplayType").DISPLAY_TYPE.STARRED_MSGS
        ? o("WAWebWamEnumTsSurface").TS_SURFACE.STARRED_MESSAGES_TAB
        : e === o("WAWebDisplayType").DISPLAY_TYPE.MSG_INFO
          ? o("WAWebWamEnumTsSurface").TS_SURFACE.GROUP_MESSAGE_INFO
          : e === o("WAWebDisplayType").DISPLAY_TYPE.MEDIA_VIEWER
            ? o("WAWebWamEnumTsSurface").TS_SURFACE.MEDIA_VIEWER
            : e === o("WAWebDisplayType").DISPLAY_TYPE.MEDIA_HUB
              ? o("WAWebWamEnumTsSurface").TS_SURFACE.MEDIA_HUB
              : e === o("WAWebDisplayType").DISPLAY_TYPE.GALLERY ||
                  e === o("WAWebDisplayType").DISPLAY_TYPE.GALLERY_LINKS
                ? o("WAWebWamEnumTsSurface").TS_SURFACE.ALL_MEDIA
                : e === o("WAWebDisplayType").DISPLAY_TYPE.ALL_REPLIES
                  ? o("WAWebWamEnumTsSurface").TS_SURFACE.VIEW_REPLIES
                  : e === o("WAWebDisplayType").DISPLAY_TYPE.KEPT_MSGS ||
                      e === o("WAWebDisplayType").DISPLAY_TYPE.REPORTED_MSG ||
                      e === o("WAWebDisplayType").DISPLAY_TYPE.SCHEDULED_MSGS
                    ? o("WAWebWamEnumTsSurface").TS_SURFACE.UNKNOWN
                    : null;
    }
    function S(e) {
      return e === "formatParticipantNames" ||
        e === "groupChatProfilePicture" ||
        e === "messageAuthor" ||
        e === "textMentionWrapper"
        ? o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD
        : e === "eventParticipants"
          ? o("WAWebWamEnumTsSurface").TS_SURFACE.EVENT_PAGE
          : e === "pollVoterRow"
            ? o("WAWebWamEnumTsSurface").TS_SURFACE.POLL_DETAILS
            : e === "reactionDetailsPane"
              ? o("WAWebWamEnumTsSurface").TS_SURFACE.REACTION_DETAILS
              : o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_INFO_PAGE;
    }
    ((l.logMuseGroupMemberCardImpression = d),
      (l.logMuseGroupRemoveTap = m),
      (l.getCurrentRightDrawer = p),
      (l.getHostRightDrawerId = _));
  },
  98,
);
