__d(
  "WAWebMexLimitSharingUpdateHandler",
  [
    "WAWebLimitSharingGatingUtils",
    "WAWebLimitSharingPropMappingUtils",
    "WAWebLimitSharingProtoUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e, t) {
      var n,
        r,
        a,
        i = t.xwa2_notify_group_on_prop_change,
        l = o("WAWebWidFactory").createWid(i.updated_by.id),
        s = o(
          "WAWebLimitSharingPropMappingUtils",
        ).getLimitSharingTriggerFromGroupSettingsChange(
          (n = i.properties.limit_sharing) == null
            ? void 0
            : n.limit_sharing_trigger,
        ),
        u = Number(i.update_time),
        c =
          (r = i.properties.limit_sharing) == null
            ? void 0
            : r.limit_sharing_enabled,
        d =
          c == null &&
          o(
            "WAWebLimitSharingGatingUtils",
          ).isLimitSharingGroupProtoUpdateEnabled()
            ? null
            : {
                initiatedBy: l,
                sharingLimited: c != null ? c : !1,
                trigger: s,
                limitSharingSettingTimestamp: u,
              },
        m =
          (a = i.properties.limit_sharing) == null
            ? void 0
            : a.limit_companion_sharing_enabled,
        p =
          m == null
            ? null
            : { enabled: m, trigger: s, settingTimestamp: u, initiatedBy: l };
      await o("WAWebLimitSharingProtoUtils").updateGroupWithLimitSharingIfNewer(
        e.from.toString(),
        d,
        p,
      );
    }
    l.mexHandleLimitSharingUpdate = e;
  },
  98,
);
