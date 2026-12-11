__d(
  "WAWebOpenLegacyEventDetailsFromListAction",
  [
    "WAWebDrawerManager",
    "WAWebDrawerManagerGlobalContext",
    "WAWebFocusTracer",
    "WAWebKeyboardTabUtils",
    "WAWebLegacyEventDetailsFromList.react",
    "WAWebOpenSharableEventPageAction",
    "WAWebSharableEventExternalStore",
    "WAWebUimUie.react",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = e.useSyncExternalStore,
      c = o("WAWebSharableEventExternalStore").createSharableEventStore(null);
    function d(e, t) {
      var n = e.toString();
      if (c.get() !== n) {
        var a,
          i = function () {
            var e,
              n = a;
            if (
              !(
                n == null ||
                ((e = o(
                  "WAWebDrawerManagerGlobalContext",
                ).getGlobalDrawerManager("mid")) == null
                  ? void 0
                  : e.isCurrentDrawer(n)) !== !0
              )
            )
              if (
                (o(
                  "WAWebOpenSharableEventPageAction",
                ).openSharableEventEmptyMidDrawer(),
                t.isConnected)
              )
                r("WAWebFocusTracer").focus(t);
              else {
                var i;
                (i = o(
                  "WAWebDrawerManagerGlobalContext",
                ).getGlobalDrawerManager("left")) == null || i.focusDrawer();
              }
          };
        o("WAWebDrawerManager").DrawerManager.openDrawerMid(
          s.jsx(
            o("WAWebUimUie.react").UIE,
            {
              displayName: "LegacyEventMainPane",
              escapable: !0,
              requestDismiss: i,
              children: s.jsx("div", {
                "data-testid": "legacy-event-main-pane",
                className: "x5yr21d",
                children: s.jsx(r("WAWebLegacyEventDetailsFromList.react"), {
                  msgKey: e,
                  onClose: i,
                }),
              }),
            },
            n,
          ),
          {
            allowRotateFocusEscape: !0,
            focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
            onDrawerIdAssigned: function (t) {
              ((a = t),
                o("WAWebDrawerManagerGlobalContext").registerDrawerExit(
                  t,
                  function () {
                    return c.set(null);
                  },
                ),
                c.set(n));
            },
            transition: "none",
          },
        );
      }
    }
    function m() {
      return u(c.subscribe, c.get);
    }
    function p(e) {
      o("WAWebDrawerManager").DrawerManager.openDrawerRight(
        s.jsx(
          r("WAWebLegacyEventDetailsFromList.react"),
          { msgKey: e, onClose: o("WAWebDrawerManager").closeDrawerRight },
          e.toString(),
        ),
      );
    }
    ((l.openLegacyEventInEventsHome = d),
      (l.useWAWebSelectedLegacyEventKey = m),
      (l.openLegacyEventDetailsFromList = p));
  },
  98,
);
