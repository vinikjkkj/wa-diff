__d(
  "WAWebDOLearnMore",
  [
    "WAWebAutomaticEventsUserJourneyWamEvent",
    "WAWebDOIntroPopup.react",
    "WAWebWamEnumAutomaticEventsTargetComponentEnum",
    "WAWebWamEnumSmbUserActionTypeEnum",
    "WAWebWamEnumSurfaceType",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      new (o(
        "WAWebAutomaticEventsUserJourneyWamEvent",
      ).AutomaticEventsUserJourneyWamEvent)({
        surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE.LABEL_APPLICATION,
        smbUserActionType: e,
        automaticEventsTargetComponent: o(
          "WAWebWamEnumAutomaticEventsTargetComponentEnum",
        ).AUTOMATIC_EVENTS_TARGET_COMPONENT_ENUM.LEARN_MORE,
      }).commit();
    }
    function s(t) {
      (o("WAWebDOIntroPopup.react").openDOIntroPopup({
        onContinue: t,
        surfaceType: o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .LABEL_APPLICATION,
      }),
        e(
          o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM
            .CLICK,
        ));
    }
    ((l.logDOLearnMore = e), (l.openDOLearnMore = s));
  },
  98,
);
