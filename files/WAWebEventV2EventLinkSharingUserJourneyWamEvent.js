__d(
  "WAWebEventV2EventLinkSharingUserJourneyWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumEventV2ErrorType",
    "WAWebWamEnumEventV2LinkSharingActionType",
    "WAWebWamEnumEventV2LinkSharingEntryPoint",
    "WAWebWamEnumEventV2LinkSharingTarget",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          EventV2EventLinkSharingUserJourney: [
            8534,
            {
              actionTs: [1, e.TYPES.TIMER],
              appSessionId: [2, e.TYPES.STRING],
              dedupKey: [9, e.TYPES.INTEGER],
              eventV2ErrorType: [
                8,
                o("WAWebWamEnumEventV2ErrorType").EVENT_V2_ERROR_TYPE,
              ],
              eventV2LinkSharingActionType: [
                3,
                o("WAWebWamEnumEventV2LinkSharingActionType")
                  .EVENT_V2_LINK_SHARING_ACTION_TYPE,
              ],
              eventV2LinkSharingEntryPoint: [
                4,
                o("WAWebWamEnumEventV2LinkSharingEntryPoint")
                  .EVENT_V2_LINK_SHARING_ENTRY_POINT,
              ],
              eventV2LinkSharingTarget: [
                5,
                o("WAWebWamEnumEventV2LinkSharingTarget")
                  .EVENT_V2_LINK_SHARING_TARGET,
              ],
              userJourneyFunnelId: [6, e.TYPES.STRING],
              waEventId: [7, e.TYPES.STRING],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        { EventV2EventLinkSharingUserJourney: [] },
      );
    l.EventV2EventLinkSharingUserJourneyWamEvent = s;
  },
  98,
);
