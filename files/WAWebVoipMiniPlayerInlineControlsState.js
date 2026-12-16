__d(
  "WAWebVoipMiniPlayerInlineControlsState",
  ["WAWebABProps", "WAWebVoipCallControlsOverflow", "WAWebVoipGatingUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [],
      s = { actions: e, enabledActions: e };
    function u(e) {
      var t = e.isCallActive,
        n = e.isCallConnecting,
        r = e.isCallOutgoing,
        a = e.isConnectedLonely,
        i = e.isGroupCall,
        l = e.isLinkedGroupCall,
        u = e.showSendMessage,
        c = e.startingWidth,
        d = e.usePopoutControls,
        m = e.width;
      if (d || !(t || n || r)) return s;
      var p = !t,
        _ = {
          isCallingEnabled: o("WAWebVoipGatingUtils").isCallingEnabled(),
          isGroupCall: i,
          isGuestViewer: o("WAWebVoipGatingUtils").isGuestViewer(),
          isLinkedGroupCall: l,
        },
        f = o("WAWebVoipCallControlsOverflow").getMiniPlayerInlineActions(
          o("WAWebVoipCallControlsOverflow").getMoreMenuPromotableActions(
            babelHelpers.extends({}, _, {
              isCallRinging: !1,
              isConnectedLonely: !1,
              showSendMessage: u,
            }),
          ),
          m,
          c,
        );
      return f.length === 0 ||
        !o("WAWebABProps").getABPropConfigValue(
          "wa_web_calling_mini_player_inline_controls_enabled",
        )
        ? s
        : {
            actions: f,
            enabledActions: o(
              "WAWebVoipCallControlsOverflow",
            ).getMoreMenuPromotableActions(
              babelHelpers.extends({}, _, {
                isCallRinging: p,
                isConnectedLonely: a,
                showSendMessage: u && !p,
              }),
            ),
          };
    }
    l.getMiniPlayerInlineControls = u;
  },
  98,
);
