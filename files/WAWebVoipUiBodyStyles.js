__d(
  "WAWebVoipUiBodyStyles",
  [
    "WAWebVoipMiniPlayerEffectsSlot",
    "WAWebVoipWindowConstants",
    "WAWebVoipWindowConstants.stylex.const",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        "max(" +
        o("WAWebVoipWindowConstants.stylex.const").drawerDimensions
          .minContentWidth +
        ", calc(100% - " +
        (e = o("WAWebVoipWindowConstants")).DRAWER_WIDTH +
        "))",
      u =
        "max(" +
        e.MIN_WINDOW_WIDTH +
        "px, calc(100% - " +
        e.DRAWER_WIDTH +
        "))",
      c = "calc(100% - " + e.DRAWER_WIDTH + ")",
      d =
        "calc(100% - " +
        o("WAWebVoipMiniPlayerEffectsSlot").MINI_PLAYER_EFFECTS_SLOT_WIDTH +
        "px)";
    function m(e) {
      var t = e.hasEffectsDrawer,
        n = e.hasMiniPlayerEffectsSlot,
        r = n === void 0 ? !1 : n,
        o = e.hasMiniPlayerEffectsSlotOnDemand,
        a = o === void 0 ? !1 : o,
        i = e.hasSharePanelSlot,
        l = e.isContextInPopoutWindow,
        s = e.isEffectsDrawerVisible,
        u = e.isGroupCall,
        c = e.isParticipantDrawerVisible;
      if (r)
        return {
          callWidth: d,
          callWidthBesideDrawer: d,
          isCallWidthAnimated: !1,
        };
      var m = p(s || (l && u && c), l, u),
        _ = (l && u) || t;
      return {
        callWidth: _ ? (m != null ? m : "100%") : null,
        callWidthBesideDrawer: m,
        isCallWidthAnimated: !i && !a,
      };
    }
    function p(e, t, n) {
      return e ? (t ? (n ? s : u) : c) : null;
    }
    var _ =
        "max(" +
        o("WAWebVoipWindowConstants.stylex.const").drawerDimensions
          .minContentWidth +
        ", calc(100% - " +
        e.CHAT_PANEL_WIDTH +
        "))",
      f = "250ms",
      g = 284,
      h = 240,
      y = 150,
      C = 16,
      b = "@media (max-width: " + (g + y + C) + "px)",
      v = "x1jn504y-B",
      S = {
        voipContainer: {
          height: "x5yr21d",
          width: "xh8yej3",
          pointerEvents: "x67bb7w",
          position: "x1n2onr6",
          $$css: !0,
        },
        hybridPlusTitleBarClearance: {
          boxSizing: "x9f619",
          paddingTop: "x1sk1jro",
          $$css: !0,
        },
        mainUIContainer: {
          overflowX: "x6ikm8r",
          overflowY: "x10wlt62",
          minHeight: "x2lwn1j",
          position: "x1n2onr6",
          $$css: !0,
        },
        fullWidth: { width: "xh8yej3", $$css: !0 },
        surfaceElevated: {
          marginTop: "x1380le5",
          marginInlineStart: "x150mmf0",
          marginInlineEnd: "xqf2s3x",
          borderStartStartRadius: "x6nvzda",
          borderStartEndRadius: "x4i4b9w",
          borderEndEndRadius: "x1p453bz",
          borderEndStartRadius: "x1suzm8a",
          $$css: !0,
        },
        videoContainer: {
          width: "xh8yej3",
          height: "x5yr21d",
          position: "x1n2onr6",
          paddingBottom: "x12xbjc7",
          flexGrow: "x1iyjqo2",
          flexShrink: "xs83m0k",
          minHeight: "x2lwn1j",
          $$css: !0,
        },
        lobbyContainer: {
          width: "xh8yej3",
          height: "x5yr21d",
          position: "x1n2onr6",
          flexGrow: "x1iyjqo2",
          flexShrink: "xs83m0k",
          minHeight: "x2lwn1j",
          $$css: !0,
        },
        videoContainerPopout: {
          width: "xh8yej3",
          height: "x5yr21d",
          position: "x1n2onr6",
          flexGrow: "x1iyjqo2",
          flexShrink: "xs83m0k",
          minHeight: "x2lwn1j",
          $$css: !0,
        },
        videoCallOverlay: {
          position: "x10l6tqk",
          top: "xwa60dl",
          left: "x1nrll8i",
          insetInlineStart: null,
          insetInlineEnd: null,
          transform: "x11lhmoz",
          zIndex: "x1vjfegm",
          display: "x78zum5",
          flexDirection: "xdt5ytf",
          alignItems: "x6s0dn4",
          backgroundColor: "x1od0jb8",
          paddingTop: "x1p57kb1",
          paddingBottom: "xvpt6g3",
          paddingInlineStart: "x106a9eq",
          paddingInlineEnd: "x1xnnf8n",
          paddingLeft: null,
          paddingRight: null,
          backdropFilter: "x1dmgsgi",
          $$css: !0,
        },
        audioToVideoOverlayBase: {
          position: "x10l6tqk",
          top: "x13vifvy",
          insetInlineStart: "x1o0tod",
          insetInlineEnd: "xtijo5x",
          left: null,
          right: null,
          zIndex: "xhtitgo",
          pointerEvents: "x47corl",
          opacity: "xg01cxk",
          animationName: "xxp0q0x",
          animationDuration: "xs4xyr0 x1u6grsq",
          animationTimingFunction: "xa3vuyk",
          animationFillMode: "x10e4vud",
          $$css: !0,
        },
        audioToVideoOverlay: {
          bottom: "x1ey2m1c",
          display: "x78zum5",
          flexDirection: "xdt5ytf",
          justifyContent: "x1nhvcw1",
          alignItems: "x1qjc9v5",
          $$css: !0,
        },
        rowWithSharePanel: {
          flexWrap: "xozqiw3 x5lrqyc",
          overflowY: "xryxfnj xctxmng",
          $$css: !0,
        },
        sharePanelWrapper: {
          height: "x5yr21d xbca7g3",
          flexBasis: "xdl72j9 x1mqel37",
          justifyContent: "x1nhvcw1 xya1abb",
          $$css: !0,
        },
        mainColumn: {
          height: "x5yr21d",
          minWidth: "xlm99nl",
          flexShrink: "xs83m0k",
          $$css: !0,
        },
        mainColumnBesideSharePanel: { minWidth: "xhmkxl2 x1pp9gqe", $$css: !0 },
        callControlsRow: { marginTop: "xr1yuqi", $$css: !0 },
      };
    ((l.getCallWidths = m),
      (l.WIDTH_BESIDE_CHAT_PANEL = _),
      (l.AUDIO_TO_VIDEO_FADE_OUT_DURATION = f),
      (l.WAWebVoipUiBodyStyles = S));
  },
  98,
);
