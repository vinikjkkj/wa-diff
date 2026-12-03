__d(
  "WAWebNewsletterSearchIndexBackfill",
  [
    "$InternalEnum",
    "WALogger",
    "WAWebDBMessageUtils",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebSchemaFtsIndexingQueue",
    "WAWebSchemaMessage",
    "WAWebUserPrefsStore",
    "chunkArray",
    "cr:375",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = (e = n("cr:375")) != null ? e : {},
      c = u.ftsLightClient,
      d = n("$InternalEnum").Mirrored(["NewsletterSearchIndexedChannelIds"]),
      m = 500,
      p = d.NewsletterSearchIndexedChannelIds,
      _ = new Map();
    async function f(e) {
      var t = e.toString();
      if (
        !(
          c == null ||
          y().includes(t) ||
          !o("WAWebNewsletterCommonGatingUtils").isChannelsFtsEnabled()
        )
      ) {
        var n = _.get(t);
        if (n != null) return n;
        var r = g(c, e).finally(function () {
          _.delete(t);
        });
        return (_.set(t, r), r);
      }
    }
    async function g(e, t) {
      try {
        var n = await o("WAWebSchemaMessage")
            .getMessageTable()
            .between(
              ["internalId"],
              o("WAWebDBMessageUtils").beginningOfChat(t),
              o("WAWebDBMessageUtils").endOfChat(t),
              { shouldDecrypt: !1 },
            ),
          a = await h(
            n.map(function (e) {
              return String(e.rowId);
            }),
          );
        (await Promise.all(
          r("chunkArray")(a, m).map(function (t) {
            return e.purge(t);
          }),
        ),
          await e.addToIndexingTable(a),
          r("WAWebUserPrefsStore").set(p, [].concat(y(), [t.toString()])),
          await e.index());
      } catch (e) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "queueStoredNewsletterUpdatesForSearch: failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    async function h(e) {
      var t = await o("WAWebSchemaFtsIndexingQueue")
        .getFtsIndexingQueueTable()
        .bulkGet(e);
      return e.filter(function (e, n) {
        return t[n] == null;
      });
    }
    function y() {
      var e = r("WAWebUserPrefsStore").get(p);
      return Array.isArray(e)
        ? e.map(function (e) {
            return String(e);
          })
        : [];
    }
    ((l.NewsletterSearchIndexUserPrefs = d),
      (l.queueStoredNewsletterUpdatesForSearch = f));
  },
  98,
);
