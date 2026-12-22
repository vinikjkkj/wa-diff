__d(
  "WAWebGroupMembersGoneStore",
  [
    "WALogger",
    "WAWebBackendRuntime",
    "WAWebGetMaybeChatById",
    "WAWebGroupMembersAlternateId",
    "WAWebGroupQueryJob",
    "WAWebGroupQueryService",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set(["200", "404"]),
      u = 1e4,
      c = ["remove", "bulk_remove", "reset"],
      d = new Set(),
      m = new WeakMap(),
      p = new Set(),
      _ = 0;
    function f(e, t) {
      var n,
        r,
        o = (n = e.groupMetadata) == null ? void 0 : n.participants;
      if (!(o == null || t == null)) {
        var a = t.participants
          .map(function (e) {
            var t = e.code,
              n = e.userWid;
            return s.has(t) ? y(o, n) : null;
          })
          .filter(Boolean);
        if (a.length !== 0) {
          var i = (r = m.get(o)) != null ? r : C(e.id, o);
          _++;
          var l = _;
          (a.forEach(function (e) {
            i.batchOf.set(e, l);
          }),
            (i.members = new Set(i.batchOf.keys())),
            E(),
            self.setTimeout(function () {
              return v(o, a, l);
            }, u));
        }
      }
    }
    function g(e) {
      var t, n;
      return (t = (n = m.get(e)) == null ? void 0 : n.members) != null ? t : d;
    }
    function h(e) {
      return (
        p.add(e),
        function () {
          p.delete(e);
        }
      );
    }
    function y(e, t) {
      var n,
        r = e.get(t);
      if (r != null) return r.id;
      var a = o("WAWebGroupMembersAlternateId").getGroupMemberAlternateId(t);
      return a != null ? ((n = e.get(a)) == null ? void 0 : n.id) : null;
    }
    function C(e, t) {
      var n = {
        batchOf: new Map(),
        chatId: e,
        members: d,
        onParticipantsChange: function () {
          return b(t);
        },
        query: null,
      };
      return (t.on(c, n.onParticipantsChange), m.set(t, n), n);
    }
    function b(e) {
      var t = m.get(e);
      t != null &&
        R(
          e,
          Array.from(t.batchOf.keys()).filter(function (t) {
            return e.get(t) == null;
          }),
        );
    }
    function v(e, t, n) {
      var r,
        a = m.get(e);
      if (a != null) {
        if (
          ((r = o("WAWebGetMaybeChatById").getMaybeChatById(a.chatId)) ==
            null || (r = r.groupMetadata) == null
            ? void 0
            : r.participants) !== e
        ) {
          L(e);
          return;
        }
        var i = t.filter(function (e) {
          return a.batchOf.get(e) === n;
        });
        if (i.length !== 0) {
          var l =
            a.query != null && a.query.lastBatchBefore >= n ? a.query : S(a);
          l.done.finally(function () {
            return R(e, i, n);
          });
        }
      }
    }
    function S(t) {
      var n = (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupQueryService").GroupQueryService,
              ).queryAndUpdateGroupMetadataById
            : o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById
        )({ id: t.chatId }).catch(function (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-members] group query for members gone from the group failed",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        }),
        a = { done: n, lastBatchBefore: _ };
      return (
        (t.query = a),
        n.finally(function () {
          t.query === a && (t.query = null);
        }),
        a
      );
    }
    function R(e, t, n) {
      var r = m.get(e);
      if (r != null) {
        var o = t.filter(function (e) {
          return r.batchOf.has(e) && (n == null || r.batchOf.get(e) === n);
        });
        if (o.length !== 0) {
          if (
            (o.forEach(function (e) {
              r.batchOf.delete(e);
            }),
            (r.members = new Set(r.batchOf.keys())),
            r.batchOf.size === 0)
          ) {
            L(e);
            return;
          }
          E();
        }
      }
    }
    function L(e) {
      var t = m.get(e);
      t != null && (e.off(c, t.onParticipantsChange), m.delete(e), E());
    }
    function E() {
      p.forEach(function (e) {
        return e();
      });
    }
    ((l.hideGoneGroupMembers = f),
      (l.getGoneGroupMembers = g),
      (l.subscribeToGoneGroupMembers = h));
  },
  98,
);
