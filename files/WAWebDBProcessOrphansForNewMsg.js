__d(
  "WAWebDBProcessOrphansForNewMsg",
  [
    "WALogger",
    "WAWebAddonProcessMsgsUtils",
    "WAWebDBGetByParentMsgKey",
    "WAWebDBMapOrphansToProviders",
    "WAWebDBProcessReactionsMsgs",
    "WAWebLidMigrationUtils",
    "WAWebSchemaMessageOrphans",
    "WAWebStoreMsgs",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = new Map();
    async function c(e) {
      var t = [
          e.id,
          o("WAWebLidMigrationUtils").getAlternateMsgKey(e.id),
        ].filter(Boolean),
        n = d(t).then(function () {
          return p(e, t);
        });
      return (m(t, n), n);
    }
    function d(e) {
      return Promise.allSettled(
        e.map(function (e) {
          return u.get(e.toString());
        }),
      );
    }
    function m(e, t) {
      e.forEach(function (e) {
        return u.set(e.toString(), t);
      });
      var n = function () {
        e.forEach(function (e) {
          u.get(e.toString()) === t && u.delete(e.toString());
        });
      };
      t.then(n, n);
    }
    async function p(t, n) {
      var r = await o(
        "WAWebDBGetByParentMsgKey",
      ).bulkGetMessageOrphansByParentMsgKey(n);
      r.length &&
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "processOrphansForNewMsg: found orphans",
            ])),
        );
      var a = o("WAWebAddonProcessMsgsUtils").sortAddonOrphans(r),
        i = a.legacyReactionAddons,
        l = a.otherOrphans,
        s = a.unifiedAddons,
        u = await o("WAWebDBMapOrphansToProviders").mapOrphansToProviders(l),
        c = [
          o("WAWebStoreMsgs").storeMsgs(s),
          o("WAWebDBProcessReactionsMsgs").processReactionMsgs(i),
        ],
        d = [],
        m = async function () {
          var e = p[0],
            n = p[1];
          d.push(
            e.processOrphansForNewMsg(t, n).then(function (e) {
              var t = new Set();
              return (
                _(e, t),
                n
                  .map(function (e) {
                    return e.msgKey;
                  })
                  .filter(function (e) {
                    return !t.has(e);
                  })
              );
            }),
          );
        };
      for (var p of u.entries()) await m();
      var f = await Promise.all([Promise.all(c), Promise.all(d)]),
        g = f[1],
        h = g.flat();
      ((h = h.concat(
        s.map(function (e) {
          return e.id.toString();
        }),
      )),
        i.length &&
          (h = h.concat(
            i.map(function (e) {
              return e.id.toString();
            }),
          )),
        await o("WAWebSchemaMessageOrphans")
          .getMessageOrphanTable()
          .bulkRemove(h));
    }
    function _(e, t) {
      if (
        !(e == null || typeof e != "object") &&
        "retainedOrphanMsgKeys" in e
      ) {
        var n = e.retainedOrphanMsgKeys;
        if (!Array.isArray(n)) {
          f("not an array");
          return;
        }
        var r = 0;
        for (var o of n) typeof o == "string" ? t.add(o) : (r += 1);
        r > 0 && f(r + " non-string entries");
      }
    }
    function f(e) {
      o("WALogger")
        .WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "processOrphansForNewMsg: unusable retainedOrphanMsgKeys (",
              ")",
            ])),
          e,
        )
        .tags("messaging")
        .sendLogs("orphan-retention-malformed", { sampling: 0.01 });
    }
    l.processOrphansForNewMsg = c;
  },
  98,
);
