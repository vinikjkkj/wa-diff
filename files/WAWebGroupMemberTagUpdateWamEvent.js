__d(
  "WAWebGroupMemberTagUpdateWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumGroupMemberTagEntryPointType",
    "WAWebWamEnumGroupMemberTagUpdateActionType",
    "WAWebWamEnumTsSurface",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          GroupMemberTagUpdate: [
            7010,
            {
              dedupKey: [8, e.TYPES.INTEGER],
              groupId: [1, e.TYPES.STRING],
              groupMemberTagUpdateAction: [
                2,
                o("WAWebWamEnumGroupMemberTagUpdateActionType")
                  .GROUP_MEMBER_TAG_UPDATE_ACTION_TYPE,
              ],
              hasAdminBadge: [9, e.TYPES.BOOLEAN],
              hasAdminBadgeAtStart: [10, e.TYPES.BOOLEAN],
              hasMemberTagAtStart: [3, e.TYPES.BOOLEAN],
              memberTagEntryPoint: [
                4,
                o("WAWebWamEnumGroupMemberTagEntryPointType")
                  .GROUP_MEMBER_TAG_ENTRY_POINT_TYPE,
              ],
              uiSurface: [5, o("WAWebWamEnumTsSurface").TS_SURFACE],
              unifiedSessionId: [6, e.TYPES.STRING],
              userJourneyEventMs: [7, e.TYPES.INTEGER],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        { GroupMemberTagUpdate: [] },
      );
    l.GroupMemberTagUpdateWamEvent = s;
  },
  98,
);
