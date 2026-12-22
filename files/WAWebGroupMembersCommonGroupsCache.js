__d(
  "WAWebGroupMembersCommonGroupsCache",
  [
    "WAWebChatCollection",
    "WAWebChatComparator",
    "WAWebCmd",
    "WAWebCommonGroupsCollection",
    "WAWebContactCollection",
    "WAWebGroupMembersAlternateId",
    "WAWebGroupMembersCommonGroupsChanges",
    "WAWebGroupMetadataCollection",
    "WAWebSocketConstants",
    "WAWebSocketModel",
    "WAWebUserPrefsMeUser",
    "WAWebUserUtils",
    "WAWebWid",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "group_participant_change_",
      s = new Map(),
      u = new Set(),
      c = new Set(),
      d = 0,
      m = !1;
    function p(e) {
      return s.get(e);
    }
    function _(e) {
      return !s.has(e) || u.has(e);
    }
    function f() {
      return {
        changeCount: o(
          "WAWebGroupMembersCommonGroupsChanges",
        ).getCommonGroupsChangeCount(),
        generation: d,
      };
    }
    function g(e, t) {
      t.generation === d &&
        (e.forEach(function (e, n) {
          if (n.commonGroups != null) {
            x(n);
            return;
          }
          (s.set(n, [].concat(e).sort(r("WAWebChatComparator"))),
            o("WAWebGroupMembersCommonGroupsChanges").commonGroupsChangedSince(
              n,
              t.changeCount,
            )
              ? u.add(n)
              : u.delete(n));
        }),
        P());
    }
    function h(e) {
      e.forEach(function (e) {
        e.commonGroups != null && x(e);
      });
    }
    function y(e) {
      var t = s.get(e);
      if (!(e.commonGroups != null || t == null)) {
        var n = new (r("WAWebCommonGroupsCollection"))(t, e.id);
        ((n.stale = u.has(e)),
          (e.commonGroups = n),
          s.delete(e),
          u.delete(e),
          P());
      }
    }
    function C(e) {
      return (
        c.add(e),
        function () {
          c.delete(e);
        }
      );
    }
    function b() {
      m ||
        ((m = !0),
        r("WAWebGroupMetadataCollection").on("all", v),
        o("WAWebSocketModel").Socket.on("change:stream", D),
        o("WAWebCmd").Cmd.on("logout_from_bridge", $));
    }
    function v(t, n) {
      if (t.startsWith(e)) {
        var r = L(n);
        if (r != null) {
          var a = o("WAWebWidFactory").createWid(t.slice(e.length)),
            i = o("WAWebUserUtils").isMeAccount(a),
            l = i ? null : o("WAWebContactCollection").ContactCollection.get(a);
          if ((S(a, i, r), s.size !== 0)) {
            var u = i ? Array.from(s.keys()) : [l],
              c = !1;
            for (var d of u) c = (d != null && E(d, r, !i)) || c;
            c && P();
          }
        }
      }
    }
    function S(e, t, n) {
      var a,
        i = n.collectionIsStale,
        l = n.gid;
      if (!t) {
        o("WAWebGroupMembersCommonGroupsChanges").recordCommonGroupsChangeFor(
          R([e]),
        );
        return;
      }
      var s =
        (a = r("WAWebGroupMetadataCollection").get(l)) == null
          ? void 0
          : a.participants;
      if (i || s == null || s.length === 0) {
        o(
          "WAWebGroupMembersCommonGroupsChanges",
        ).recordCommonGroupsChangeForAll();
        return;
      }
      o("WAWebGroupMembersCommonGroupsChanges").recordCommonGroupsChangeFor(
        R(
          s.map(function (e) {
            var t = e.id;
            return t;
          }),
        ),
      );
    }
    function R(e) {
      return e.flatMap(function (e) {
        var t = o("WAWebGroupMembersAlternateId").getGroupMemberAlternateId(e);
        return [
          o("WAWebContactCollection").ContactCollection.get(e),
          t == null
            ? null
            : o("WAWebContactCollection").ContactCollection.get(t),
        ];
      });
    }
    function L(e) {
      if (e == null || typeof e != "object") return null;
      var t = e.collectionIsStale,
        n = e.gid;
      return n instanceof r("WAWebWid")
        ? { gid: n, collectionIsStale: t === !0 }
        : null;
    }
    function E(e, t, n) {
      var o,
        a = s.get(e),
        i =
          (o = r("WAWebGroupMetadataCollection").get(t.gid)) == null
            ? void 0
            : o.participants;
      if (a == null || i == null) return !1;
      var l = i.get(e.id) != null,
        u = l && T(i);
      if (
        a.some(function (e) {
          return e.id.equals(t.gid);
        })
      )
        return k(e, a, t.gid, u);
      var c = u || (t.collectionIsStale && (n || l));
      return I(e, a, t, c);
    }
    function k(e, t, n, r) {
      return r
        ? !1
        : (s.set(
            e,
            t.filter(function (e) {
              return !e.id.equals(n);
            }),
          ),
          !0);
    }
    function I(e, t, n, a) {
      var i = n.collectionIsStale,
        l = n.gid;
      if (!a) return (i && u.add(e), !1);
      var c = o("WAWebChatCollection").ChatCollection.get(l);
      return c == null
        ? (u.add(e), !1)
        : (s.set(e, [].concat(t, [c]).sort(r("WAWebChatComparator"))), !0);
    }
    function T(e) {
      var t = o("WAWebUserPrefsMeUser").getMaybeMePnUser(),
        n = o("WAWebUserPrefsMeUser").getMaybeMeLidUser();
      return (t != null && e.get(t) != null) || (n != null && e.get(n) != null);
    }
    function D() {
      o("WAWebSocketModel").Socket.stream ===
        o("WAWebSocketConstants").SOCKET_STREAM.DISCONNECTED &&
        (o(
          "WAWebGroupMembersCommonGroupsChanges",
        ).recordCommonGroupsChangeForAll(),
        s.forEach(function (e, t) {
          return u.add(t);
        }));
    }
    function x(e) {
      (s.delete(e), u.delete(e));
    }
    function $() {
      (d++, s.clear(), u.clear(), P());
    }
    function P() {
      c.forEach(function (e) {
        return e();
      });
    }
    ((l.getCachedCommonGroups = p),
      (l.needsCachedCommonGroupsRead = _),
      (l.startCachedCommonGroupsRead = f),
      (l.cacheCommonGroups = g),
      (l.forgetCachedCommonGroupsOfLiveLists = h),
      (l.shareGroupMemberCommonGroups = y),
      (l.subscribeToCachedCommonGroups = C),
      (l.keepCachedCommonGroupsUpToDate = b));
  },
  98,
);
