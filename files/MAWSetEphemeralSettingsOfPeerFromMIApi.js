__d(
  "MAWSetEphemeralSettingsOfPeerFromMIApi",
  ["MAWEphemeralSettingsTxns", "Promise"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = function (r) {
        var t = r.author,
          a = r.chatJid,
          i = r.ephemeralExpirationInSec,
          l = r.ephemeralLastUpdatedOrSetTimestamp,
          s = r.fromWAI,
          u = r.isEphemeralSettingReset;
        return (
          o("MAWEphemeralSettingsTxns").handleAndWriteIncomingEphemeralSetting(
            t,
            a,
            i,
            l,
            u,
            s,
          ),
          (e || (e = n("Promise"))).resolve({ success: !0 })
        );
      };
    l.setEphemeralSettingsFromMI = s;
  },
  98,
);
