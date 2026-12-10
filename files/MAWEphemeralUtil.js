__d(
  "MAWEphemeralUtil",
  ["FBLogger", "WAJids", "WALogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(e, t) {
      var n =
        t.ephemeralExpirationInSec !== e.ephemeralExpirationInSec &&
        t.ephemeralLastUpdatedOrSetTimestamp ===
          e.ephemeralLastUpdatedOrSetTimestamp;
      return (
        n ||
        e.ephemeralLastUpdatedOrSetTimestamp >
          t.ephemeralLastUpdatedOrSetTimestamp
      );
    }
    function c(t, n, r) {
      return t == null
        ? !0
        : t.ephemeralExpirationInSec === n
          ? (o("WALogger").DEV(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "New ephemeral duration should be different from the existing duration",
                ])),
            ),
            !1)
          : t.ephemeralLastUpdatedOrSetTimestamp > r
            ? (o("WALogger").DEV(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "The new ephemeral setting timestamp should be greater than the existing timestamp",
                  ])),
              ),
              !1)
            : !0;
    }
    function d(e) {
      return o("WAJids").switchOnMsgrChatJidType(e, {
        group: function (t) {
          throw r("FBLogger")("messenger_web").mustfixThrow(
            "Received invalid chatJid. We only support ephemeral messaging in 1:1 threads.",
          );
        },
        user: function (t) {
          return t;
        },
      });
    }
    function m(e, t) {
      return t <= 0 ? -1 : Math.min(e, t);
    }
    function p(e, t) {
      return (
        t != null &&
        !u(e, t) &&
        e.ephemeralLastUpdatedOrSetTimestamp !==
          t.ephemeralLastUpdatedOrSetTimestamp
      );
    }
    ((l.isLocalSettingOutdated = u),
      (l.shouldUpdateForOutgoingUserEphemeralSettingChange = c),
      (l.getUserJidForEphemeralSetting = d),
      (l.capPeerEphemeralSettingTimestampMs = m),
      (l.shouldSendSyncResponse = p));
  },
  98,
);
