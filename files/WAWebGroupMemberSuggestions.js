__d(
  "WAWebGroupMemberSuggestions",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebChatCollection",
    "WAWebLidMigrationUtils",
    "WAWebQueryFrequentlyContactedMsgCount",
    "WAWebSuggestibleContact",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = { contacts: [], frequentContacts: [], recentContacts: [] },
      u = 5,
      c = 3,
      d = 20,
      m = 72 * o("WATimeUtils").HOUR_SECONDS,
      p = 8 * o("WATimeUtils").DAY_SECONDS,
      _ = 100,
      f = 750;
    async function g(e) {
      var t = function (n) {
          return (
            o("WAWebSuggestibleContact").isSuggestibleContact(n.contact) &&
            !L(e, n)
          );
        },
        n = o("WATimeUtils").unixTime(),
        r = C(h(t, n - m))
          .slice(0, d)
          .map(function (e) {
            return e.contact;
          }),
        a = await Promise.race([y(t, n - p), v(f)]);
      return { contacts: S(r, a), frequentContacts: a, recentContacts: r };
    }
    function h(e, t) {
      return o("WAWebChatCollection")
        .ChatCollection.filter(function (n) {
          var r;
          return (
            n.id.isUser() &&
            !n.isLocked &&
            ((r = n.t) != null ? r : 0) >= t &&
            e(n)
          );
        })
        .sort(function (e, t) {
          var n, r;
          return ((n = t.t) != null ? n : 0) - ((r = e.t) != null ? r : 0);
        });
    }
    async function y(t, n) {
      var r = h(t, n).slice(0, _);
      if (r.length === 0) return [];
      var a = await o("WAWebQueryFrequentlyContactedMsgCount")
          .queryFrequentlyContactedMsgCountJob({
            chatIds: r.map(function (e) {
              return e.id.toString();
            }),
            sinceTs: n,
          })
          .catch(function () {
            return (
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "group member suggestions: frequent contacts query failed",
                    ])),
                )
                .sendLogs("group-member-suggestions-frequent-query-failed"),
              new Map()
            );
          }),
        i = new Map();
      for (var l of r) {
        var s,
          u,
          c = b(l);
        i.set(
          c,
          ((s = i.get(c)) != null ? s : 0) +
            ((u = a.get(l.id.toString())) != null ? u : 0),
        );
      }
      var m = function (t) {
        var e;
        return (e = i.get(b(t))) != null ? e : 0;
      };
      return C(r)
        .filter(function (e) {
          return m(e) > 0;
        })
        .sort(function (e, t) {
          return m(t) - m(e);
        })
        .slice(0, d)
        .map(function (e) {
          return e.contact;
        });
    }
    function C(e) {
      var t = new Set();
      return e.filter(function (e) {
        var n = b(e);
        return t.has(n) ? !1 : (t.add(n), !0);
      });
    }
    function b(e) {
      var t;
      return ((t = e.accountLid) != null ? t : e.id).toString();
    }
    function v(e) {
      return new Promise(function (t) {
        self.setTimeout(function () {
          return t([]);
        }, e);
      });
    }
    function S(e, t) {
      var n = e.slice(0, c);
      return (R(n, t), R(n, e), n);
    }
    function R(e, t) {
      for (var n of t) {
        if (e.length >= u) return;
        e.includes(n) || e.push(n);
      }
    }
    function L(e, t) {
      return e == null
        ? !1
        : [t.id, o("WAWebLidMigrationUtils").toPn(t.id), t.accountLid].some(
            function (t) {
              return t != null && e.participants.get(t) != null;
            },
          );
    }
    ((l.NO_GROUP_MEMBER_SUGGESTIONS = s), (l.getGroupMemberSuggestions = g));
  },
  98,
);
