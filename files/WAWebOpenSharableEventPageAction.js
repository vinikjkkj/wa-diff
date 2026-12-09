__d(
  "WAWebOpenSharableEventPageAction",
  [
    "WAWebAdaptiveLayoutGatingUtils",
    "WAWebCmd",
    "WAWebDrawerManager",
    "WAWebFocusTracer",
    "WAWebMarkSharableEventSeenAction",
    "WAWebMidDrawerEmptyState.react",
    "WAWebNavBarTypes",
    "WAWebOpenSharableEventCreateFlowAction",
    "WAWebSharableEventExternalStore",
    "WAWebSharableEventGatingUtils",
    "WAWebSharableEventLinkPreview",
    "WAWebSharableEventListNavBarOpen",
    "WAWebSharableEventPageLoadAction",
    "WAWebSharableEventPageLoadable",
    "WAWebSideNavButtonsActivityModel",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = o("WAWebSharableEventExternalStore").createSharableEventStore(null),
      c,
      d = null,
      m = null;
    function p(e, t, n) {
      !o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabledForAction(
        "open-page",
      ) ||
        u.get() === e ||
        ((d = t != null ? t : null),
        (m = n == null ? null : { eventId: e, source: n }),
        E(e),
        o("WAWebDrawerManager").DrawerManager.openDrawerMid(
          o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
            ? { descriptorType: "sharable_event_page", eventId: e }
            : s.jsx(r("WAWebSharableEventPageLoadable"), { eventId: e }, e),
          { disableRotateFocus: !0, transition: "none" },
        ),
        o("WAWebMarkSharableEventSeenAction").markSharableEventSeen(e),
        o("WAWebSharableEventPageLoadAction").loadSharableEventPage(e));
    }
    function _(e, t) {
      (g(), p(e, null, t == null ? void 0 : t.source));
    }
    function f(e) {
      var t = m;
      return t != null && t.eventId === e ? t.source : null;
    }
    function g() {
      o("WAWebSideNavButtonsActivityModel").getLastActiveButton() !==
        o("WAWebNavBarTypes").NavBarItems.Events &&
        (o("WAWebCmd").Cmd.closeActiveChat(),
        o("WAWebCmd").Cmd.setActiveNavBarItem(
          o("WAWebNavBarTypes").NavBarItems.Events,
        ),
        o("WAWebSideNavButtonsActivityModel").setLastActiveButton(
          o("WAWebNavBarTypes").NavBarItems.Events,
        ),
        o("WAWebOpenSharableEventCreateFlowAction").reopenSharableEventHome());
    }
    function h() {
      o("WAWebSideNavButtonsActivityModel").getLastActiveButton() !==
        o("WAWebNavBarTypes").NavBarItems.Events &&
        (o(
          "WAWebSharableEventListNavBarOpen",
        ).noteSharableEventListOpeningFromOnboardingNux(),
        g(),
        b());
    }
    function y() {
      (o("WAWebSideNavButtonsActivityModel").getLastActiveButton() !==
        o("WAWebNavBarTypes").NavBarItems.Events &&
        (o(
          "WAWebSharableEventListNavBarOpen",
        ).noteSharableEventListOpeningFromCanceledNotification(),
        g()),
        C());
    }
    function C() {
      var e = d;
      ((d = null), (m = null));
      var t = u.get();
      (t != null &&
        o("WAWebSharableEventPageLoadAction").clearSharableEventPageLoadState(
          t,
        ),
        E(null),
        b(),
        (e == null ? void 0 : e.isConnected) === !0 &&
          r("WAWebFocusTracer").focus(e));
    }
    function b() {
      o("WAWebDrawerManager").DrawerManager.openDrawerMid(
        o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
          ? {
              descriptorType: "mid_drawer_empty_state",
              navBarItem: o("WAWebNavBarTypes").NavBarItems.Events,
            }
          : s.jsx(o("WAWebMidDrawerEmptyState.react").MidDrawerEmptyState, {
              type: o("WAWebNavBarTypes").NavBarItems.Events,
            }),
        { disableRotateFocus: !0, transition: "none" },
      );
    }
    function v(e) {
      E(e);
    }
    function S(e) {
      (o("WAWebSharableEventPageLoadAction").clearSharableEventPageLoadState(e),
        u.get() === e && ((d = null), (m = null), E(null)));
    }
    function R() {
      return u.get();
    }
    function L(e) {
      return u.subscribe(e);
    }
    function E(e) {
      u.get() !== e &&
        (c == null || c(),
        (c =
          e == null
            ? null
            : o("WAWebSharableEventLinkPreview").retainSharableEventLinkPreview(
                e,
              )),
        u.set(e));
    }
    ((l.openSharableEventPage = p),
      (l.openSharableEventInEventsHome = _),
      (l.getSharableEventPageSource = f),
      (l.openSharableEventHome = g),
      (l.openSharableEventHomeFromOnboardingNux = h),
      (l.openSharableEventHomeFromCanceledNotification = y),
      (l.closeSharableEventPage = C),
      (l.keepSharableEventPageOpen = v),
      (l.releaseSharableEventPage = S),
      (l.getSelectedSharableEventId = R),
      (l.subscribeToSelectedSharableEventId = L));
  },
  98,
);
