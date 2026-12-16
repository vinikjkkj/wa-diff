__d(
  "WAWebVoipCallControlsOverflow",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 620,
      l = 550,
      s = 490,
      u = 450,
      c = 410,
      d = 370;
    function m(t) {
      return t == null
        ? 0
        : t < d
          ? 6
          : t < c
            ? 5
            : t < u
              ? 4
              : t < s
                ? 3
                : t < l
                  ? 2
                  : t < e
                    ? 1
                    : 0;
    }
    function p(e) {
      var t = e.hasAddPeopleAction,
        n = e.hasChatPanelAction,
        r = n === void 0 ? !1 : n,
        o = e.hasLayoutToggleAction,
        a = e.hasParticipantsAction,
        i = e.hasReturnToWhatsAppAction,
        l = e.isGroupCall,
        s = e.level;
      if (s < 1) return [];
      var u = [];
      return (
        s >= 2 && u.push("screen-share"),
        s >= 3 && l && u.push("raise-hand"),
        s >= 4 &&
          (a && u.push("participants"),
          t && u.push("add-people"),
          r && u.push("chat")),
        i && u.push("return-to-whatsapp"),
        o && u.push("layout-toggle"),
        u
      );
    }
    var _ = 16,
      f = 144,
      g = 24,
      h = 32,
      y = 8;
    function C(e) {
      var t = e.isCallingEnabled,
        n = e.isCallRinging,
        r = e.isConnectedLonely,
        o = e.isGroupCall,
        a = e.isGuestViewer,
        i = e.isLinkedGroupCall,
        l = e.showSendMessage,
        s = !n && !r,
        u = !a && !r,
        c = [
          ["screen-share", s],
          ["raise-hand", o && !n],
          ["reaction", s],
          ["add-people", u && t && !i],
          ["send-message", u && l],
        ];
      return c
        .filter(function (e) {
          var t = e[1];
          return t;
        })
        .map(function (e) {
          var t = e[0];
          return t;
        });
    }
    function b(e, t, n) {
      if (t == null || n == null || t <= n) return [];
      var r = Math.ceil((t - n) / (h + y));
      return e.slice(0, Math.min(r, v(t)));
    }
    function v(e) {
      var t = e - _ - 2 * (f + g);
      return Math.max(0, Math.floor((t + y) / (h + y)));
    }
    ((i.getPopoutOverflowLevel = m),
      (i.getActionsInOverflow = p),
      (i.getMoreMenuPromotableActions = C),
      (i.getMiniPlayerInlineActions = b));
  },
  66,
);
