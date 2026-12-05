__d(
  "WAWebMuseAgentChatText",
  ["fbt", "WAWebHatchJsonReaders", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = 3;
    function d(e, t, n) {
      var r,
        a = new Map(),
        i = null;
      for (var l of t) {
        var s = l.author,
          u = l.sender,
          c = u == null ? void 0 : u.museId;
        (c != null &&
          (u == null ? void 0 : u.avatar) != null &&
          a.set(c, u.avatar),
          i == null && s === "own_agent" && (i = c));
      }
      var d = new Map();
      for (var m of n != null ? n : [])
        (m.avatar != null && a.set(m.museId, m.avatar),
          m.agentName != null && d.set(m.museId, m.agentName));
      var p = new Map();
      for (var _ of e.connections) {
        var f = _.museId;
        f != null && !p.has(f) && p.set(f, _);
      }
      return {
        avatars: a,
        connectionsByMuseId: p,
        memberNames: d,
        ownMuseId: i,
        ownMuseName: o("WAWebHatchJsonReaders").trimToNull(
          (r = e.ownMuseName) != null ? r : "",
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
        name: _ != null ? _ : R(),
        ownerLabel: S(u, p),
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
