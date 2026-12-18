__d(
  "WAWebNewsletterChatsMigrationForwarder",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBackendApi",
    "WAWebNewsletterChatsMigrationCapability",
    "WAWebNewsletterDBUtils",
    "WAWebUserPrefsMultiDevice",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = Promise.resolve();
    function c(t, n) {
      var a = o(
          "WAWebNewsletterChatsMigrationCapability",
        ).getNewsletterChatsMigrationFromCapabilities(t),
        i = n != null && d(n.timestamp);
      return (
        (u = u
          .then(async function () {
            var e = !i && (await m(a));
            o("WAWebBackendApi").frontendFireAndForget(
              "updatePrimaryNewsletterChatsMigration",
              { hasFollowedChannels: e, isSetBeforePairing: i, migration: a },
            );
          })
          .catch(function (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[forwardPrimaryNewsletterChatsMigration] forward failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t));
          })),
        u
      );
    }
    function d(e) {
      var t = o("WAWebUserPrefsMultiDevice").getPairingTimestamp();
      return (
        t != null &&
        o("WATimeUtils").castMilliSecondsToUnixTime(e) <=
          o("WATimeUtils").castToUnixTime(t)
      );
    }
    async function m(e) {
      if (e.effectiveMigrated !== !0 && e.channelsFolder !== !0) return !1;
      try {
        return await o(
          "WAWebNewsletterDBUtils",
        ).hasSubscribedNewsletterInStorage();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[forwardPrimaryNewsletterChatsMigration] channel read failed, assuming followed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !0
        );
      }
    }
    l.forwardPrimaryNewsletterChatsMigration = c;
  },
  98,
);
