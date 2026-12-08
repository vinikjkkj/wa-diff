__d(
  "WAWebStatusSetAndSyncPrivacy",
  [
    "WATimeUtils",
    "WAWebCrosspostingBackendGatingUtils",
    "WAWebStatusPrivacySettingSync",
    "WAWebSyncdCoreApi",
    "WAWebUserPrefsStatus",
    "WAWebUserPrefsStatusType",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = e.customLists,
        n = e.list,
        a = e.overrideShareToFB,
        i = e.overrideShareToIG,
        l = e.setting,
        u = o(
          "WAWebCrosspostingBackendGatingUtils",
        ).crosspostSettingsSyncSenderEnabled(),
        c = u
          ? a != null
            ? a
            : await o("WAWebUserPrefsStatus").getShareToFB()
          : void 0,
        d = u
          ? i != null
            ? i
            : await o("WAWebUserPrefsStatus").getShareToIG()
          : void 0,
        m = await s(l, t),
        p = babelHelpers.extends(
          { setting: l, list: n },
          m != null ? { customLists: m } : {},
        ),
        _ = r("WAWebStatusPrivacySettingSync").getStatusPrivacySettingMutation(
          babelHelpers.extends({}, m != null ? { customLists: m } : {}, {
            list: Array.from(
              new Set(
                n.map(function (e) {
                  return e.toString({ legacy: !0 });
                }),
              ),
            ),
            setting: l,
            shareToFB: c,
            shareToIG: d,
            timestamp: o("WATimeUtils").unixTimeMs(),
          }),
        );
      (await o("WAWebSyncdCoreApi").lockForSync(
        ["user-prefs"],
        [_],
        async function () {
          return (
            u &&
              (a != null &&
                (await o("WAWebUserPrefsStatus").persistShareToFB(a)),
              i != null &&
                (await o("WAWebUserPrefsStatus").persistShareToIG(i))),
            o("WAWebUserPrefsStatus").writeStatusPrivacyConfig(p)
          );
        },
        "setStatusPrivacy",
      ),
        o("WAWebUserPrefsStatus").applyCommittedStatusPrivacyConfig(p));
    }
    async function s(e, t) {
      if (
        e !== o("WAWebUserPrefsStatusType").StatusPrivacySettingType.CustomList
      )
        return null;
      var n =
        t != null ? t : await o("WAWebUserPrefsStatus").getStatusCustomLists();
      return n == null || n.length === 0 ? null : n;
    }
    l.setAndSyncStatusPrivacy = e;
  },
  98,
);
