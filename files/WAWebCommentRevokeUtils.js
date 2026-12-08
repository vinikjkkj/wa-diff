__d(
  "WAWebCommentRevokeUtils",
  [
    "WAWebAddonProcessMsgsUtils",
    "WAWebCommentSchema",
    "WAWebModelStorageUtils",
    "WAWebModelStorageVersions",
    "WAWebMsgType",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      if (!r("justknobx")._("9056")) return Array.from(e);
      var t = await c(e),
        n = d(t),
        a = new Set(
          [].concat(
            Array.from(n),
            e
              .filter(function (e) {
                return e.kind === o("WAWebMsgType").MsgKind.RevokedAddon;
              })
              .map(function (e) {
                var t;
                return (t = e.protocolMessageKey) == null
                  ? void 0
                  : t.toString();
              })
              .filter(function (e) {
                return e != null;
              }),
          ),
        ),
        i = [];
      for (var l of e)
        if (l.kind === o("WAWebMsgType").MsgKind.RevokedAddon) {
          var s,
            u = (s = l.protocolMessageKey) == null ? void 0 : s.toString();
          if (u != null) {
            if (n.has(u)) continue;
            n.add(u);
          }
          i.push(l);
        } else a.has(l.id.toString()) || i.push(l);
      return i;
    }
    async function s(e) {
      if (!r("justknobx")._("9056")) return new Set();
      var t = new Set(
        e.map(function (e) {
          return e.toString();
        }),
      );
      if (t.size === 0) return t;
      var n = o("WAWebModelStorageUtils").getStorage();
      if (
        !n.doesLocalSchemaIncludeVersion(
          o("WAWebModelStorageVersions").commentCreateTable(),
        )
      )
        return new Set();
      var a = o("WAWebCommentSchema").getTable(),
        i = n.doesLocalSchemaIncludeVersion(
          o("WAWebModelStorageVersions").commentAddProtocolMessageKeyIndex(),
        )
          ? await a.anyOf(["protocolMessageKey"], Array.from(t), {
              shouldDecrypt: !1,
            })
          : await a.all({ shouldDecrypt: !1 });
      return new Set(
        Array.from(d(i)).filter(function (e) {
          return t.has(e);
        }),
      );
    }
    function u(e, t) {
      if (t) {
        var n = new Set(
          e
            .map(function (e) {
              var t;
              return e.kind === o("WAWebMsgType").MsgKind.RevokedAddon
                ? (t = e.protocolMessageKey) == null
                  ? void 0
                  : t.toString()
                : e.id.toString();
            })
            .filter(function (e) {
              return e != null;
            }),
        );
        return { index: ["protocolMessageKey"], keys: Array.from(n) };
      }
      var r = new Set(
        e.map(function (e) {
          return o("WAWebAddonProcessMsgsUtils").getParentMsgKey(e).toString();
        }),
      );
      return { index: ["parentMsgKey"], keys: Array.from(r) };
    }
    async function c(e) {
      var t = u(
          e,
          o("WAWebModelStorageUtils")
            .getStorage()
            .doesLocalSchemaIncludeVersion(
              o(
                "WAWebModelStorageVersions",
              ).commentAddProtocolMessageKeyIndex(),
            ),
        ),
        n = t.index,
        r = t.keys;
      return o("WAWebCommentSchema")
        .getTable()
        .anyOf(n, r, { shouldDecrypt: !1 });
    }
    function d(e) {
      var t = new Set();
      for (var n of e)
        n.isOverwrittenByRevoke === !0 &&
          n.protocolMessageKey != null &&
          t.add(n.protocolMessageKey);
      return t;
    }
    ((l.filterRevokedComments = e),
      (l.getProcessedCommentRevokeKeys = s),
      (l.getCommentRevokeQuery = u));
  },
  98,
);
