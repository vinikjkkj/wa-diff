__d(
  "WAWebMuseAgentChatText",
  ["fbt", "WAWebHatchJsonReaders", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = 3;
    function d(e, t, n, r) {
      var a,
        i = new Map();
      for (var l of t) {
        var s = l.sender,
          u = s == null ? void 0 : s.museId;
        u != null &&
          (s == null ? void 0 : s.avatar) != null &&
          i.set(u, s.avatar);
      }
      var c = new Map();
      for (var d of n != null ? n : [])
        (d.avatar != null && i.set(d.museId, d.avatar),
          d.agentName != null && c.set(d.museId, d.agentName));
      var m = new Map();
      for (var p of e.connections) {
        var _ = p.museId;
        _ != null && !m.has(_) && m.set(_, p);
      }
      return {
        avatars: i,
        connectionsByMuseId: m,
        memberNames: c,
        ownMuseId: r != null ? r : R(t),
        ownMuseName: o("WAWebHatchJsonReaders").trimToNull(
          (a = e.ownMuseName) != null ? a : "",
        ),
      };
    }
    function m(e, t) {
      var n = e.sender,
        r = n == null ? void 0 : n.agentName;
      return p(
        {
          agentName: r,
          isOwn: e.author === "own_agent",
          legacyName: r == null ? (n == null ? void 0 : n.label) : null,
          museId: n == null ? void 0 : n.museId,
          ownerName: r != null ? (n == null ? void 0 : n.label) : null,
        },
        t,
      );
    }
    function p(e, t) {
      var n,
        r,
        a,
        i,
        l,
        s = e.agentName,
        u = e.isOwn,
        c = e.legacyName,
        d = e.museId,
        m = d == null ? null : t.connectionsByMuseId.get(d),
        p =
          (n = e.ownerName) != null
            ? n
            : o("WAWebHatchJsonReaders").trimToNull(
                (r = m == null ? void 0 : m.displayName) != null ? r : "",
              ),
        _ =
          (a =
            (i = s != null ? s : u ? t.ownMuseName : null) != null
              ? i
              : m == null
                ? void 0
                : m.agentName) != null
            ? a
            : c;
      return {
        avatar:
          d == null
            ? null
            : (l = t.avatars.get(d)) != null
              ? l
              : m == null
                ? void 0
                : m.museAvatar,
        museId: d,
        name: _ != null ? _ : S(),
        ownerLabel: v(u, p),
      };
    }
    function _(e, t) {
      return e
        .map(function (e, t) {
          return { index: t, member: e };
        })
        .sort(function (e, t) {
          return e.member.joinedAtMs - t.member.joinedAtMs || e.index - t.index;
        })
        .map(function (e) {
          var n = e.member;
          return babelHelpers.extends(
            {},
            p(
              {
                agentName: n.agentName,
                isOwn: n.museId === t.ownMuseId,
                legacyName: n.legacyDisplayName,
                museId: n.museId,
                ownerName: n.ownerName,
              },
              t,
            ),
            { museId: n.museId },
          );
        });
    }
    function f(e) {
      var t;
      return (t = o("WAWebHatchJsonReaders").trimToNull(e != null ? e : "")) !=
        null
        ? t
        : S();
    }
    function g() {
      return s._(/*BTDS*/ "");
    }
    function h() {
      return s._(/*BTDS*/ "");
    }
    function y(e, t) {
      var n,
        r = p(
          {
            agentName:
              (n = e.agentName) != null ? n : t.memberNames.get(e.museId),
            isOwn: e.museId === t.ownMuseId,
            legacyName: null,
            museId: e.museId,
            ownerName: e.ownerName,
          },
          t,
        ),
        o = r.name,
        a = r.ownerLabel;
      return e.change === "joined"
        ? C(o)
        : e.change === "left"
          ? b(o, a)
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e.change,
              );
            })();
    }
    function C(e) {
      return s._(/*BTDS*/ "", [
        s._param("Muse name", u.jsx("span", { dir: "auto", children: e })),
      ]);
    }
    function b(e, t) {
      return t != null
        ? s._(/*BTDS*/ "", [
            s._param("Muse name", u.jsx("span", { dir: "auto", children: e })),
            s._param("owner label", t),
          ])
        : s._(/*BTDS*/ "", [
            s._param("Muse name", u.jsx("span", { dir: "auto", children: e })),
          ]);
    }
    function v(e, t) {
      return e
        ? s._(/*BTDS*/ "")
        : t == null
          ? null
          : s._(/*BTDS*/ "", [
              s._param(
                "owner name",
                u.jsx("span", { dir: "auto", children: t }),
              ),
            ]);
    }
    function S() {
      return s._(/*BTDS*/ "").toString();
    }
    function R(e) {
      var t = new Set();
      for (var n of e) {
        var r = n.author,
          o = n.sender,
          a = o == null ? void 0 : o.museId;
        r === "own_agent" && a != null && t.add(a);
      }
      return t.size === 1 ? Array.from(t)[0] : null;
    }
    ((l.MUSE_AGENT_CHAT_HEADER_PHOTOS = c),
      (l.museAgentChatDirectory = d),
      (l.museAgentChatMessageMuse = m),
      (l.museAgentChatMuse = p),
      (l.museAgentChatMemberMuses = _),
      (l.museAgentChatMuseName = f),
      (l.museAgentChatGroupMuseLabel = g),
      (l.museAgentChatUnavailableText = h),
      (l.museAgentChatMembershipText = y));
  },
  226,
);
