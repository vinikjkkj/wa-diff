__d(
  "MAWEphemeralSettingsTxns",
  [
    "DateConsts",
    "MAWBridge",
    "MAWEphemeralSettingsCache",
    "MAWEphemeralUtil",
    "MAWInMemoryThreadStore",
    "MAWLoggerUtils",
    "MAWUserJidWrapper",
    "MWFBLogger",
    "WAJids",
    "WAResultOrError",
    "WmiMetadataEphemeralSyncResponseBackoffWriter",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m = o("MWFBLogger")
        .MWLogger()
        .tags([
          "maw_db",
          "txn",
          (d = o("MAWLoggerUtils")).Tag.Ephemeral,
          d.Tag.SettingChange,
          d.Tag.Incoming,
        ]),
      p = o("MWFBLogger")
        .MWLogger()
        .tags([
          "maw_db",
          "txn",
          d.Tag.Ephemeral,
          d.Tag.SettingChange,
          d.Tag.Outgoing,
        ]),
      _ = null,
      f = 90 * o("DateConsts").SEC_PER_DAY;
    function g(t, n, r, a, i, l) {
      if (r < 0 || r > f) {
        var d = o("WAJids").interpretAndValidateJid(n).toString();
        throw m.mustfixThrow(
          "EphemeralSetting duration is invalid " + r + ", jidType: " + d,
        );
      }
      var p = {
        ephemeralExpirationInSec: r,
        ephemeralLastUpdatedOrSetTimestamp: a,
      };
      m.DEBUG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "Handle Incoming Ephemeral Setting duration: ",
            ", lastUpdated: ",
            ". Chat: ",
            ", Author: ",
            "",
          ])),
        r,
        a,
        n,
        t,
      );
      var g = o("WAJids").interpretAsUserJid(n);
      if (g == null)
        return (
          m.MUSTFIX(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "Received invalid chat jid for incoming ephemeral settings",
              ])),
          ),
          _
        );
      var h = o("WAJids").isAuthorMe(t)
          ? o("MAWUserJidWrapper").getMyUserJid()
          : t,
        y = o("MAWEphemeralSettingsCache").getEphemeralSettingCache(n),
        C = y == null ? void 0 : y.ephemeralExpirationInSec,
        b = y == null ? void 0 : y.ephemeralLastUpdatedOrSetTimestamp;
      if (l) {
        if (y != null && !o("MAWEphemeralUtil").isLocalSettingOutdated(p, y))
          return a !== b
            ? (m.DEBUG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "Sending Sync Response with duration ",
                    ", timestamp ",
                    "",
                  ])),
                C,
                b,
              ),
              {
                outOfSyncEphemeralSetting: {
                  chatJid: n,
                  correctEphemeralExpirationInSec: y.ephemeralExpirationInSec,
                  correctEphemeralLastUpdatedOrSetTimestamp:
                    y.ephemeralLastUpdatedOrSetTimestamp,
                },
              })
            : (m.DEBUG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "Ephemeral setting in sync",
                  ])),
              ),
              _);
        var v = [
          {
            tag: "EphemeralSettingsUpdatedForUI",
            value: {
              author: o("WAJids").userIdFromJid(h),
              chatJid: n,
              ephemeralSettingArgs: p,
              isEphemeralSettingReset: i,
            },
          },
        ];
        return (
          o("MAWBridge")
            .getBridge()
            .fireAndForget("event", "uiUpdate", { events: v }),
          _
        );
      }
      return (
        o("MAWEphemeralSettingsCache").setEphemeralSettingCache(g, p),
        o(
          "WmiMetadataEphemeralSyncResponseBackoffWriter",
        ).deleteEphemeralSyncResponseBackoffInfo([g]),
        _
      );
    }
    async function h(e, t, n) {
      var r = t;
      if (r < 0) throw p.mustfixThrow("Ephemeral duration should be 0 or more");
      if (
        (await o("MAWInMemoryThreadStore").inMemoryThreadsReady,
        o("MAWInMemoryThreadStore")
          .getNonTxReadonlyInMemoryThreadStore()
          .get(e) == null)
      )
        return o("WAResultOrError").makeResult({ shouldUpdateSetting: !1 });
      var a = o("MAWEphemeralUtil").getUserJidForEphemeralSetting(e),
        i = o("MAWEphemeralSettingsCache").getEphemeralSettingCache(a);
      if (
        !o(
          "MAWEphemeralUtil",
        ).shouldUpdateForOutgoingUserEphemeralSettingChange(i, r, n)
      )
        return o("WAResultOrError").makeResult({ shouldUpdateSetting: !1 });
      var l = {
        ephemeralExpirationInSec: r,
        ephemeralLastUpdatedOrSetTimestamp: n,
      };
      return (
        o("MAWEphemeralSettingsCache").setEphemeralSettingCache(a, l),
        o("WAResultOrError").makeResult({ shouldUpdateSetting: !0 })
      );
    }
    ((l.handleAndWriteIncomingEphemeralSetting = g),
      (l.handleAndWriteOutgoingUserEphemeralSettingChange = h));
  },
  98,
);
