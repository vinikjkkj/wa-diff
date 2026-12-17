__d(
  "WAWebJoinEventCallAction",
  [
    "fbt",
    "JSResourceForInteraction",
    "WALogger",
    "WAWebApiParse",
    "WAWebChatGetters",
    "WAWebWamEnumLobbyEntryPointType",
    "WDSToastImperativeHost",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = 0.01;
    async function m(t) {
      var n,
        a = o("WAWebApiParse").parseCallLink(t.callLink);
      if (a != null) {
        var i = a.data,
          l = i.callType,
          s = i.token,
          c = l === "video",
          m = (n = t.lobbyEntryPoint) != null ? n : p(t.chat),
          g = await Promise.all([
            r("JSResourceForInteraction")("WAWebVoipCallBlockedModals")
              .__setRef("WAWebJoinEventCallAction")
              .load()
              .catch(function (e) {
                return (f(e, "blocked_modals"), null);
              }),
            r("JSResourceForInteraction")("WAWebVoipPreviewCallLinkAction")
              .__setRef("WAWebJoinEventCallAction")
              .load()
              .catch(function (e) {
                return (f(e, "preview_action"), null);
              }),
          ]),
          h = g[0],
          y = g[1];
        if (h == null) {
          _();
          return;
        }
        try {
          if (await h.showCallBlockedModalIfNeeded()) return;
        } catch (t) {
          (o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: event call blocked check failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("voip-event-call-blocked-check-failed"),
            h.showCouldNotPlaceCallModal());
          return;
        }
        if (y == null) {
          h.showCouldNotPlaceCallModal();
          return;
        }
        try {
          await y.previewCallLinkWithVoipInit({
            callLinkCode: s,
            isVideo: c,
            lobbyEntryPoint: m,
          });
        } catch (e) {
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: event call-link preview failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("voip-event-call-link-preview-failed", { sampling: d });
        }
      }
    }
    function p(e) {
      return e == null
        ? o("WAWebWamEnumLobbyEntryPointType").LOBBY_ENTRY_POINT_TYPE
            .EVENT_MESSAGE
        : o("WAWebChatGetters").getIsGroup(e)
          ? o("WAWebWamEnumLobbyEntryPointType").LOBBY_ENTRY_POINT_TYPE
              .EVENT_GROUP_CHAT
          : o("WAWebWamEnumLobbyEntryPointType").LOBBY_ENTRY_POINT_TYPE
              .EVENT_INDIVIDUAL_CHAT;
    }
    function _() {
      o("WDSToastImperativeHost").showWDSToast({
        testid: "toast-body",
        align: "start",
        type: "error",
        message: s._(/*BTDS*/ ""),
      });
    }
    function f(e, t) {
      o("WALogger")
        .ERROR(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "voip: event call-link resource load failed resource=",
              "",
            ])),
          t,
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("voip-event-call-resource-load-failed");
    }
    l.joinEventCall = m;
  },
  226,
);
