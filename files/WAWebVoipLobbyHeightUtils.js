__d(
  "WAWebVoipLobbyHeightUtils",
  ["WAWebEventEmitter"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        VIDEO_LOBBY_HEIGHT: 452,
        AUDIO_LOBBY_COLLAPSED_HEIGHT: 174,
        CONNECTED_PARTICIPANTS_SECTION_HEIGHT: 58,
        VIDEO_LOBBY_COLLAPSED_PANEL_SLACK: 26,
        LOBBY_CONTENT_ROW_GAP: 8,
        PADDING_BLOCK_START: 8,
        PARTICIPANT_INFO_HEIGHT: 72,
        CALL_CONTROLS_HEIGHT: 48,
        SELF_PREVIEW_PADDING: 16,
        MAX_SELF_PREVIEW_HEIGHT: 272,
        SELF_PREVIEW_ASPECT_RATIO: 1.7777777777777777,
        PARTICIPANT_ROW_HEIGHT: 52,
        MAX_FULLY_VISIBLE_PARTICIPANTS: 3,
        PARTIAL_ROW_VISIBILITY: 0.5,
      },
      s = new (r("WAWebEventEmitter"))();
    function u(t, n, r) {
      var o = e.MAX_FULLY_VISIBLE_PARTICIPANTS,
        a = e.PARTIAL_ROW_VISIBILITY,
        i = e.PARTICIPANT_ROW_HEIGHT;
      if (!r) return t;
      var l = n <= o ? n * i : o * i + i * a;
      return t + l;
    }
    function c(t) {
      var n = t.connectedParticipantCount,
        r = t.hasNoParticipants,
        o = t.isParticipantPanelExpanded,
        a =
          r === !0
            ? e.AUDIO_LOBBY_COLLAPSED_HEIGHT -
              e.CONNECTED_PARTICIPANTS_SECTION_HEIGHT
            : e.AUDIO_LOBBY_COLLAPSED_HEIGHT;
      return u(a, n, o);
    }
    function d(t) {
      var n = t.connectedParticipantCount,
        r = t.containerWidth,
        o = t.hasNoParticipants,
        a = t.isParticipantPanelExpanded,
        i = e.CALL_CONTROLS_HEIGHT,
        l = e.CONNECTED_PARTICIPANTS_SECTION_HEIGHT,
        s = e.LOBBY_CONTENT_ROW_GAP,
        c = e.MAX_SELF_PREVIEW_HEIGHT,
        d = e.PADDING_BLOCK_START,
        m = e.PARTICIPANT_INFO_HEIGHT,
        p = e.SELF_PREVIEW_ASPECT_RATIO,
        _ = e.SELF_PREVIEW_PADDING,
        f = e.VIDEO_LOBBY_COLLAPSED_PANEL_SLACK,
        g = e.VIDEO_LOBBY_HEIGHT,
        h;
      if (r != null && r > 0) {
        var y = Math.min(c, Math.max(0, r - _) / p);
        ((h = Math.round(d + m + s + y + s + l + i)), o === !0 && (h -= l + s));
      } else ((h = g), o === !0 ? (h -= l) : n > 0 && (h -= f));
      var C = u(h, n, a);
      return (a && o !== !0 && n > 0 && (C += s), C);
    }
    ((l.WAWebVoipLobbyPanelStateEmitter = s),
      (l.calculateIncomingGroupAudioLobbyHeight = c),
      (l.calculateIncomingGroupVideoLobbyHeight = d));
  },
  98,
);
