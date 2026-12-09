__d(
  "WAWebVoipMiniPlayerInlineControlsState",
  ["WAWebABProps", "WAWebVoipCallControlsOverflow", "WAWebVoipGatingUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [],
      s = { actions: e, enabledActions: e };
    function u(e) {
      var t = e.isCallActive,
        n = e.isCallOutgoing,
        r = e.isConnectedLonely,
        a = e.isGroupCall,
        i = e.isLinkedGroupCall,
        l = e.showSendMessage,
        u = e.startingWidth,
        c = e.usePopoutControls,
        d = e.width;
      if (c || !(t || n)) return s;
      var m = !t,
        p = {
          isCallingEnabled: o("WAWebVoipGatingUtils").isCallingEnabled(),
          isGroupCall: a,
          isGuestViewer: o("WAWebVoipGatingUtils").isGuestViewer(),
          isLinkedGroupCall: i,
        },
        _ = o("WAWebVoipCallControlsOverflow").getMiniPlayerInlineActions(
          o("WAWebVoipCallControlsOverflow").getMoreMenuPromotableActions(
            babelHelpers.extends({}, p, {
              isCallRinging: !1,
              isConnectedLonely: !1,
              showSendMessage: l,
            }),
          ),
          d,
          u,
        );
      return _.length === 0 ||
        !o("WAWebABProps").getABPropConfigValue(
          "wa_web_calling_mini_player_inline_controls_enabled",
        )
        ? s
        : {
            actions: _,
            enabledActions: o(
              "WAWebVoipCallControlsOverflow",
            ).getMoreMenuPromotableActions(
              babelHelpers.extends({}, p, {
                isCallRinging: m,
                isConnectedLonely: r,
                showSendMessage: l && !m,
              }),
            ),
          };
    }
    l.getMiniPlayerInlineControls = u;
  },
  98,
);
