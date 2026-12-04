__d(
  "WAWebMuseAgentChatText",
  ["fbt", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = 3;
    function d(e, t, n) {
      var r = new Map(),
        o = null;
      for (var a of t) {
        var i = a.author,
          l = a.sender,
          s = l == null ? void 0 : l.museId;
        (s != null &&
          (l == null ? void 0 : l.avatar) != null &&
          r.set(s, l.avatar),
          o == null && i === "own_agent" && (o = s));
      }
      var u = new Map();
      for (var c of n != null ? n : [])
        (c.avatar != null && r.set(c.museId, c.avatar),
          c.agentName != null && u.set(c.museId, c.agentName));
      var d = new Map();
      for (var m of e.connections) {
        var p = m.museId;
        p != null && !d.has(p) && d.set(p, m);
      }
      return {
        avatars: r,
        connectionsByMuseId: d,
        memberNames: u,
        ownMuseId: o,
        ownMuseName: L(e.ownMuseName),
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
        o,
        a,
        i = e.agentName,
        l = e.isOwn,
        s = e.legacyName,
        u = e.museId,
        c = u == null ? null : t.connectionsByMuseId.get(u),
        d =
          (n = e.ownerName) != null ? n : L(c == null ? void 0 : c.displayName),
        m =
          (r =
            (o = i != null ? i : l ? t.ownMuseName : null) != null
              ? o
              : c == null
                ? void 0
                : c.agentName) != null
            ? r
            : s;
      return {
        avatar:
          u == null
            ? null
            : (a = t.avatars.get(u)) != null
              ? a
              : c == null
                ? void 0
                : c.museAvatar,
        museId: u,
        name: m != null ? m : R(),
        ownerLabel: S(l, d),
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
    function f() {
      return s._(/*BTDS*/ "");
    }
    function g(e, t) {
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
        ? h(o)
        : e.change === "left"
          ? y(o, a)
          : e.change === "hosting"
            ? C(o)
            : e.change === "host_changed"
              ? b(o, v(e, t))
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e.change,
                  );
                })();
    }
    function h(e) {
      return s._(/*BTDS*/ "", [
        s._param("Muse name", u.jsx("span", { dir: "auto", children: e })),
      ]);
    }
    function y(e, t) {
      return t != null
        ? s._(/*BTDS*/ "", [
            s._param("Muse name", u.jsx("span", { dir: "auto", children: e })),
            s._param("owner label", t),
          ])
        : s._(/*BTDS*/ "", [
            s._param("Muse name", u.jsx("span", { dir: "auto", children: e })),
          ]);
    }
    function C(e) {
      return s._(/*BTDS*/ "", [
        s._param("Muse name", u.jsx("span", { dir: "auto", children: e })),
      ]);
    }
    function b(e, t) {
      return t == null
        ? C(e)
        : s._(/*BTDS*/ "", [
            s._param("Muse name", u.jsx("span", { dir: "auto", children: e })),
            s._param(
              "earlier host name",
              u.jsx("span", { dir: "auto", children: t }),
            ),
          ]);
    }
    function v(e, t) {
      var n,
        r,
        o,
        a = e.previousMuseId;
      return e.previousAgentName != null || a == null
        ? e.previousAgentName
        : (n =
              (r = t.memberNames.get(a)) != null
                ? r
                : a === t.ownMuseId
                  ? t.ownMuseName
                  : null) != null
          ? n
          : (o = t.connectionsByMuseId.get(a)) == null
            ? void 0
            : o.agentName;
    }
    function S(e, t) {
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
    function R() {
      return s._(/*BTDS*/ "").toString();
    }
    function L(e) {
      var t = e == null ? void 0 : e.trim();
      return t != null && t !== "" ? t : null;
    }
    ((l.MUSE_AGENT_CHAT_HEADER_PHOTOS = c),
      (l.museAgentChatDirectory = d),
      (l.museAgentChatMessageMuse = m),
      (l.museAgentChatMuse = p),
      (l.museAgentChatMemberMuses = _),
      (l.museAgentChatUnavailableText = f),
      (l.museAgentChatMembershipText = g));
  },
  226,
);
