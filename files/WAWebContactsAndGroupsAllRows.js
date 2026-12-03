__d(
  "WAWebContactsAndGroupsAllRows",
  [
    "WATimeUtils",
    "WAWebChatSortTime",
    "WAWebContactsAndGroupsContacts",
    "WAWebContactsAndGroupsMyCommunities",
    "WAWebContactsAndGroupsNameLetter",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      var r = u(t),
        o = m(e.groupInteractionTimes, e.now),
        a = function (t, n) {
          return r(o(t), o(n));
        },
        i = []
          .concat(
            e.groups.map(function (e) {
              return { chat: e, kind: "group" };
            }),
            e.communities.map(function (e) {
              return { chat: e, kind: "community" };
            }),
            e.sampleCommunities.map(function (e) {
              return { community: e, kind: "sampleCommunity" };
            }),
          )
          .sort(a),
        l = _(
          e.contacts.map(function (e) {
            return { contact: e, kind: "contact" };
          }),
          i,
          a,
        );
      return n ? [{ kind: "me" }].concat(l) : l;
    }
    function s(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "me"
        )
          return "me";
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "contact" &&
          "contact" in e
        ) {
          var t = e.contact;
          return t.id.toString();
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.kind === "group" || e.kind === "community") &&
          "chat" in e
        ) {
          var n = e.chat;
          return n.id.toString();
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "sampleCommunity" &&
          "community" in e
        ) {
          var r = e.community;
          return r.id.toString();
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function u(e) {
      var t = o("WAWebContactsAndGroupsNameLetter").createNameKeyComparator();
      return e === "recent"
        ? function (e, n) {
            return n.time - e.time || t(e.nameKey, n.nameKey);
          }
        : e === "name"
          ? function (e, n) {
              return t(e.nameKey, n.nameKey);
            }
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function c(e) {
      return [].concat(
        e.contacts.map(function (e) {
          return { contact: e, kind: "contact" };
        }),
        e.groups.map(function (e) {
          return { chat: e, kind: "group" };
        }),
        e.communities.map(function (e) {
          return { chat: e, kind: "community" };
        }),
        e.sampleCommunities.map(function (e) {
          return { community: e, kind: "sampleCommunity" };
        }),
      );
    }
    function d(e, t) {
      return e.map(function (e) {
        var n;
        return e.kind === "community"
          ? {
              chat: e.chat,
              groupCount: (n = t.get(e.chat)) != null ? n : 0,
              kind: "community",
            }
          : e;
      });
    }
    function m(e, t) {
      var n = new Map();
      return function (r) {
        var o = n.get(r);
        if (o != null) return o;
        var a = p(r, e, t);
        return (n.set(r, a), a);
      };
    }
    function p(e, t, n) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "contact" &&
          "contact" in e
        ) {
          var r = e.contact;
          return {
            nameKey: o("WAWebContactsAndGroupsNameLetter").getContactNameKey(r),
            time: o("WAWebContactsAndGroupsContacts").getContactRecentTime(
              r,
              t,
              n,
            ),
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "group" &&
          "chat" in e
        ) {
          var a = e.chat;
          return {
            nameKey: o("WAWebContactsAndGroupsNameLetter").getNameKey(
              a.title(),
            ),
            time: o("WAWebChatSortTime").getChatSortTime(a),
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "community" &&
          "chat" in e
        ) {
          var i = e.chat;
          return {
            nameKey: o("WAWebContactsAndGroupsNameLetter").getNameKey(
              i.title(),
            ),
            time: o(
              "WAWebContactsAndGroupsMyCommunities",
            ).getCommunityLastActive(i),
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "sampleCommunity" &&
          "community" in e
        ) {
          var l = e.community;
          return {
            nameKey: o("WAWebContactsAndGroupsNameLetter").getNameKey(l.name),
            time: n - l.minutesSinceActive * o("WATimeUtils").MINUTE_SECONDS,
          };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function _(e, t, n) {
      var r = [],
        o = 0;
      return (
        e.forEach(function (e) {
          for (; o < t.length && n(t[o], e) < 0; ) (r.push(t[o]), o++);
          r.push(e);
        }),
        r.concat(t.slice(o))
      );
    }
    ((l.getAllRows = e),
      (l.getAllRowKey = s),
      (l.getAllRowComparator = u),
      (l.getAllSearchRows = c),
      (l.getAllGridEntries = d));
  },
  98,
);
