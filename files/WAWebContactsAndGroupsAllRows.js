__d(
  "WAWebContactsAndGroupsAllRows",
  [
    "WATimeUtils",
    "WAWebChatSortTime",
    "WAWebContactsAndGroupsCommonGroupCounts",
    "WAWebContactsAndGroupsContacts",
    "WAWebContactsAndGroupsMyCommunities",
    "WAWebContactsAndGroupsNameLetter",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 0;
    function s(e, t, n) {
      var r = c(t),
        o = g(e),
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
        l = y(
          e.contacts.map(function (e) {
            return { contact: e, kind: "contact" };
          }),
          i,
          a,
        );
      return n ? [{ kind: "me" }].concat(l) : l;
    }
    function u(e) {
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
    function c(e) {
      var t = o("WAWebContactsAndGroupsNameLetter").createNameKeyComparator();
      return e === "recent"
        ? function (e, n) {
            return n.time - e.time || t(e.nameKey, n.nameKey);
          }
        : e === "recentAscending"
          ? function (e, n) {
              return (
                o("WAWebContactsAndGroupsContacts").compareOldestFirst(
                  e.time,
                  n.time,
                ) || t(e.nameKey, n.nameKey)
              );
            }
          : e === "name"
            ? function (e, n) {
                return t(e.nameKey, n.nameKey);
              }
            : e === "nameDescending"
              ? function (e, n) {
                  return t(n.nameKey, e.nameKey);
                }
              : e === "groupsInCommon"
                ? function (e, n) {
                    return (
                      n.commonGroupCount - e.commonGroupCount ||
                      t(e.nameKey, n.nameKey)
                    );
                  }
                : e === "groupsInCommonAscending"
                  ? function (e, n) {
                      return (
                        e.commonGroupCount - n.commonGroupCount ||
                        t(e.nameKey, n.nameKey)
                      );
                    }
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e,
                      );
                    })();
    }
    function d(e) {
      return e === "name"
        ? "nameAscending"
        : e === "nameDescending"
          ? "nameDescending"
          : e === "recent"
            ? "recent"
            : e === "recentAscending"
              ? "recentAscending"
              : e === "groupsInCommon"
                ? "groupsInCommon"
                : e === "groupsInCommonAscending"
                  ? "groupsInCommonAscending"
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e,
                      );
                    })();
    }
    function m(e) {
      return e === "name" || e === "nameAscending"
        ? "name"
        : e === "nameDescending"
          ? "nameDescending"
          : e === "recentAscending"
            ? "recentAscending"
            : e === "groupsInCommon"
              ? "groupsInCommon"
              : e === "groupsInCommonAscending"
                ? "groupsInCommonAscending"
                : "recent";
    }
    function p(e) {
      return e === "name"
        ? "name"
        : e === "nameDescending"
          ? "nameDescending"
          : e === "recent" ||
              e === "recentAscending" ||
              e === "groupsInCommon" ||
              e === "groupsInCommonAscending"
            ? "recent"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function _(e) {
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
    function f(e, t) {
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
    function g(e) {
      var t = new Map();
      return function (n) {
        var r = t.get(n);
        if (r != null) return r;
        var o = h(n, e);
        return (t.set(n, o), o);
      };
    }
    function h(t, n) {
      var r = n.commonGroupCounts,
        a =
          r === void 0
            ? o("WAWebContactsAndGroupsCommonGroupCounts")
                .NO_COMMON_GROUP_COUNTS
            : r,
        i = n.groupInteractionTimes,
        l = n.now;
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "contact" &&
          "contact" in t
        ) {
          var n = t.contact;
          return {
            commonGroupCount: o(
              "WAWebContactsAndGroupsCommonGroupCounts",
            ).getCommonGroupCount(a, n.id),
            nameKey: o("WAWebContactsAndGroupsNameLetter").getContactNameKey(n),
            time: o("WAWebContactsAndGroupsContacts").getContactRecentTime(
              n,
              i,
              l,
            ),
          };
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "group" &&
          "chat" in t
        ) {
          var r = t.chat;
          return {
            commonGroupCount: e,
            nameKey: o("WAWebContactsAndGroupsNameLetter").getNameKey(
              r.title(),
            ),
            time: o("WAWebChatSortTime").getChatSortTime(r),
          };
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "community" &&
          "chat" in t
        ) {
          var s = t.chat;
          return {
            commonGroupCount: e,
            nameKey: o("WAWebContactsAndGroupsNameLetter").getNameKey(
              s.title(),
            ),
            time: o(
              "WAWebContactsAndGroupsMyCommunities",
            ).getCommunityLastActive(s),
          };
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "sampleCommunity" &&
          "community" in t
        ) {
          var u = t.community;
          return {
            commonGroupCount: e,
            nameKey: o("WAWebContactsAndGroupsNameLetter").getNameKey(u.name),
            time: l - u.minutesSinceActive * o("WATimeUtils").MINUTE_SECONDS,
          };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    function y(e, t, n) {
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
    ((l.getAllRows = s),
      (l.getAllRowKey = u),
      (l.getAllRowComparator = c),
      (l.getAllContactSort = d),
      (l.getAllSortFromTable = m),
      (l.getAllChatSort = p),
      (l.getAllSearchRows = _),
      (l.getAllGridEntries = f));
  },
  98,
);
