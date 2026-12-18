__d(
  "WAWebInsetPaneLayout",
  [
    "WAWebInsetPaneTopBarStyles.stylex",
    "WAWebInsetPanesGatingUtils",
    "WAWebStylexVars.stylex",
    "WDSVars.stylex",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 36,
      s =
        "calc(" +
        o("WAWebStylexVars.stylex").webRightPanelVariables.width +
        " + " +
        o("WDSVars.stylex").WDSVars.spacingSingle +
        ")",
      u = "xzmp53o-B",
      c = {
        pane: {
          height: "x17whmu9",
          marginTop: "x1380le5",
          marginInlineStart: "x150mmf0",
          borderTopWidth: "x972fbf",
          borderInlineStartWidth: "x14e42zd",
          borderStartStartRadius: "xmecd1d",
          $$css: !0,
        },
        endCornerRounded: { borderStartEndRadius: "xtzvprt", $$css: !0 },
        chatList: {
          overflowX: "x6ikm8r",
          overflowY: "x10wlt62",
          paddingInlineStart: "x1c1uobl",
          $$css: !0,
        },
        leftDrawer: { marginInlineStart: "x1sj3wau", $$css: !0 },
        besideRightDrawer: {
          borderStartEndRadius: "xtzvprt x1koyfpv",
          $$css: !0,
        },
        midDrawerBesideRightDrawer: {
          marginInlineEnd: "xlgc7tj xr15ty2",
          animationName: "x1b29lzx x1wffzb7",
          animationDuration: "x5hsz1j x1u6grsq",
          $$css: !0,
        },
        midDrawerSettled: { animationName: "x1a5igra", $$css: !0 },
        rightDrawerOverConversation: {
          maxWidth: "x1daoseb xtw0l7e",
          $$css: !0,
        },
        rightDrawerExpandedOverConversation: {
          maxWidth: "x191yq7a xtw0l7e",
          $$css: !0,
        },
        fullscreenDrawer: {
          top: "xugynej",
          insetInlineStart: "x1bu3t50",
          left: null,
          right: null,
          width: "x1e7kkgs",
          height: "x17whmu9",
          borderStartStartRadius: "xmecd1d",
          $$css: !0,
        },
      },
      d = {
        app: null,
        chatList: null,
        conversation: null,
        fullscreenDrawer: null,
        leftDrawer: null,
        midDrawer: null,
        rightDrawer: null,
      };
    function m(e, t, n) {
      if (!o("WAWebInsetPanesGatingUtils").isInsetPanesEnabled()) return d;
      var r = e && !t;
      return {
        app: o("WAWebInsetPaneTopBarStyles.stylex").insetPaneTopBarHeightTheme,
        chatList: [c.pane, c.endCornerRounded, c.chatList],
        conversation: [c.pane, r && c.besideRightDrawer],
        fullscreenDrawer: c.fullscreenDrawer,
        leftDrawer: [c.pane, c.endCornerRounded, c.leftDrawer],
        midDrawer: [
          c.pane,
          r && [
            c.besideRightDrawer,
            c.midDrawerBesideRightDrawer,
            n && c.midDrawerSettled,
          ],
        ],
        rightDrawer: e && [
          c.pane,
          t
            ? c.rightDrawerExpandedOverConversation
            : c.rightDrawerOverConversation,
        ],
      };
    }
    l.getInsetPaneStyles = m;
  },
  98,
);
