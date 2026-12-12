__d(
  "WAWebAgentSignalDataCleanup",
  [
    "WALogger",
    "WAWebBotUtils",
    "WAWebSchemaIdentity",
    "WAWebSchemaSession",
    "WAWebSignalProtocolStore",
    "WAWebWidFromSignalAddress",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "@bot.0",
      u = 2,
      c = null,
      d = 0;
    function m() {
      if (c != null) return c;
      if (d >= u) return Promise.resolve();
      d++;
      var e = p().catch(function (e) {
        throw ((c = null), e);
      });
      return ((c = e), e);
    }
    async function p() {
      var t = o("WAWebSignalProtocolStore").getPersistSignalProtocolStore();
      await t.flushBufferToDiskIfNotMemOnlyMode();
      var n = await Promise.all([
          o("WAWebSchemaSession").getTable().allPrimaryKeys(),
          o("WAWebSchemaIdentity").getTable().allPrimaryKeys(),
        ]),
        r = n[0],
        a = n[1],
        i = new Set([].concat(r, a).filter(_));
      if (i.size !== 0) {
        var l = await Promise.allSettled(
          Array.from(i).flatMap(function (e) {
            return [t.removeSession(e), t.removeIdentity(e)];
          }),
        );
        await t.flushBufferToDiskIfNotMemOnlyMode();
        var s = l.flatMap(function (e) {
          return e.status === "rejected" ? [e.reason] : [];
        });
        if (
          (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[bot] deleted the Signal data of ",
                " agent(s), ",
                " delete(s) failed",
              ])),
            i.size,
            s.length,
          ),
          s.length > 0)
        )
          throw s[0];
      }
    }
    function _(e) {
      return (
        e.endsWith(s) &&
        o("WAWebBotUtils").isSimpleSignalBotWid(
          o("WAWebWidFromSignalAddress").widFromSignalAddress(e),
        )
      );
    }
    l.deleteStoredAgentSignalDataOnce = m;
  },
  98,
);
