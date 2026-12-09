__d(
  "WAWebContactsAndGroupsAllRows",
  [
    "WATimeUtils",
    "WAWebChatSortTime",
    "WAWebContactsAndGroupsAllDetails",
    "WAWebContactsAndGroupsCommonGroupCounts",
    "WAWebContactsAndGroupsContacts",
    "WAWebContactsAndGroupsMyCommunities",
    "WAWebContactsAndGroupsNameLetter",
    "WAWebContactsAndGroupsShownText",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 0;
    function s(e, t, n) {
      var r = c(t),
        o = h(e, t === "details" || t === "detailsDescending"),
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
        l = C(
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
                  : e === "details"
                    ? g(
                        o(
                          "WAWebContactsAndGroupsShownText",
                        ).createShownTextComparator(!1),
                        t,
                      )
                    : e === "detailsDescending"
                      ? g(
                          o(
                            "WAWebContactsAndGroupsShownText",
                          ).createShownTextComparator(!0),
                          t,
                        )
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
                  : e === "details"
                    ? "phone"
                    : e === "detailsDescending"
                      ? "phoneDescending"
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
                : e === "phone"
                  ? "details"
                  : e === "phoneDescending"
                    ? "detailsDescending"
                    : "recent";
    }
    function p(e) {
      return e === "name"
        ? "name"
        : e === "nameDescending"
          ? "nameDescending"
          : "recent";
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
    function g(e, t) {
      return function (n, r) {
        return e(n.details, r.details) || t(n.nameKey, r.nameKey);
      };
    }
    function h(e, t) {
      var n = new Map();
      return function (r) {
        var a = n.get(r);
        if (a != null) return a;
        var i = babelHelpers.extends({}, y(r, e), {
          details: t
            ? o("WAWebContactsAndGroupsAllDetails").getAllDetailsText(r)
            : "",
        });
        return (n.set(r, i), i);
      };
    }
    function y(t, n) {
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
    function C(e, t, n) {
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
