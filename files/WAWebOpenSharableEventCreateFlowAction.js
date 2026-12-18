__d(
  "WAWebOpenSharableEventCreateFlowAction",
  [
    "WAWebAdaptiveLayoutGatingUtils",
    "WAWebDrawerManager",
    "WAWebInsetPanesGatingUtils",
    "WAWebModalManager",
    "WAWebSharableEventCreateStepperDialogLoadable",
    "WAWebSharableEventGatingUtils",
    "WAWebSharableEventHomeDrawerLoadable",
    "WAWebWamEnumEventV2CreationEntryPoint",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u() {
      o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabledForAction(
        "open-create",
      ) &&
        h({
          entryPoint: o("WAWebWamEnumEventV2CreationEntryPoint")
            .EVENT_V2_CREATION_ENTRY_POINT.EVENTS_LIST_PAGE,
        });
    }
    function c() {
      o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabledForAction(
        "open-create",
      ) &&
        h({
          entryPoint: o("WAWebWamEnumEventV2CreationEntryPoint")
            .EVENT_V2_CREATION_ENTRY_POINT.NEW_CHAT,
        });
    }
    function d() {
      o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabledForAction(
        "open-create",
      ) &&
        h({
          entryPoint: o("WAWebWamEnumEventV2CreationEntryPoint")
            .EVENT_V2_CREATION_ENTRY_POINT.INTRO_PANEL_CARD,
        });
    }
    function m() {
      o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabledForAction(
        "open-create",
      ) &&
        h({
          entryPoint: o("WAWebWamEnumEventV2CreationEntryPoint")
            .EVENT_V2_CREATION_ENTRY_POINT.INTRO_PANEL_TILE,
        });
    }
    function p(e) {
      o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabledForAction(
        "open-create-from-chat",
      ) && h({ chat: e, entryPoint: C(e) });
    }
    function _(e, t) {
      o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabledForAction(
        "open-create-for-org",
      ) && h({ entryPoint: null, managingOrgId: e, onFinish: t });
    }
    function f(e, t) {
      o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabledForAction(
        "open-schedule-call",
      ) && h({ chat: t, entryPoint: e, isScheduledCall: !0 });
    }
    function g(e, t) {
      o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabledForAction(
        "open-edit",
      ) && h({ editSource: t, editedEventId: e, entryPoint: null });
    }
    function h(e) {
      o("WAWebModalManager").ModalManager.open(
        s.jsx(
          r("WAWebSharableEventCreateStepperDialogLoadable"),
          babelHelpers.extends({}, e, {
            onClose: o("WAWebModalManager").closeModalManager,
          }),
        ),
        { blockClose: !0 },
      );
    }
    function y() {
      o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
        o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
          ? { descriptorType: "sharable_event_home" }
          : s.jsx(r("WAWebSharableEventHomeDrawerLoadable"), {}),
        babelHelpers.extends(
          { disableRotateFocus: !0, focusOnUnMount: !0, transition: "none" },
          o("WAWebInsetPanesGatingUtils").getNavTabDrawerOptions(),
        ),
      );
    }
    function C(e) {
      return e.id.isGroup()
        ? o("WAWebWamEnumEventV2CreationEntryPoint")
            .EVENT_V2_CREATION_ENTRY_POINT.GROUP_CHAT_ATTACHMENT_TRAY
        : o("WAWebWamEnumEventV2CreationEntryPoint")
            .EVENT_V2_CREATION_ENTRY_POINT.INDIVIDUAL_CHAT_ATTACHMENT_TRAY;
    }
    ((l.openSharableEventCreateDialog = u),
      (l.openSharableEventCreateDialogFromNewChat = c),
      (l.openSharableEventCreateDialogFromIntroPanelCard = d),
      (l.openSharableEventCreateDialogFromIntroPanelTile = m),
      (l.openSharableEventCreateDialogForChat = p),
      (l.openSharableEventCreateDialogForOrg = _),
      (l.openSharableEventScheduleCallDialog = f),
      (l.openSharableEventEditDialog = g),
      (l.reopenSharableEventHome = y));
  },
  98,
);
