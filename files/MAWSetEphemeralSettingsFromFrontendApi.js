__d(
  "MAWSetEphemeralSettingsFromFrontendApi",
  [
    "FBLogger",
    "MAWEphemeralSettingsTxns",
    "MAWExternalId",
    "MAWSendEphemeralSettingMsg",
    "Promise",
    "WAResultOrError",
    "WATimeUtils",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = function (a) {
        var t = a.chatJid,
          i = a.ephemeralExpirationInSec,
          l = a.ephemeralLastUpdatedOrSetTimestamp,
          s = a.isEphemeralSettingReset,
          u = a.s2sInstanceKey;
        if (t == null)
          return (
            r("FBLogger")("messenger_web").mustfix(
              "Both chatJid and threadId passed to setEphemeralSettingsFromFrontend are null",
            ),
            (e || (e = n("Promise"))).resolve(
              o("WAResultOrError").makeError({
                isRetriable: !1,
                type: "missing-thread",
              }),
            )
          );
        var c = l != null ? l : o("WATimeUtils").unixTime();
        return o("MAWEphemeralSettingsTxns")
          .handleAndWriteOutgoingUserEphemeralSettingChange(t, i, c)
          .then(function (e) {
            if (e.value.shouldUpdateSetting === !1)
              return o("WAResultOrError").makeResult({
                description: "send not needed",
                messageType: "fixMe",
              });
            var n = {
              ephemeralExpirationInSec: i,
              ephemeralLastUpdatedOrSetTimestamp: c,
            };
            return o("MAWSendEphemeralSettingMsg").sendEphemeralSettingMsg({
              args: {
                ephemeralSetting: n,
                isEphemeralSettingReset: s,
                isForSyncResponse: !1,
              },
              chatJid: t,
              externalId: o("MAWExternalId").generateExternalId(),
              qplEventType: r("qpl")._(25313175, "1551"),
              qplInstanceKey: u,
            });
          });
      };
    l.setEphemeralSettingsFromFrontend = s;
  },
  98,
);
