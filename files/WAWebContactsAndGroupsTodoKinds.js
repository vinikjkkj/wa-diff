__d(
  "WAWebContactsAndGroupsTodoKinds",
  ["compactMap", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = [
        "joinRequests",
        "birthdays",
        "events",
        "yourGroups",
        "polls",
        "suggestedContacts",
        "media",
      ],
      c = [
        "joinRequests",
        "events",
        "birthdays",
        "polls",
        "yourGroups",
        "restrictedChats",
        "suggestedContacts",
        "media",
      ],
      d = ["current", "fixed", "sectionsByRecency", "feed", "previewByType"],
      m = [
        "joinRequests",
        "birthday",
        "event",
        "pastEvent",
        "groupSetup",
        "adminPromotion",
        "groupSuggestions",
        "growthSuggestion",
        "restrictedChats",
        "newMedia",
        "mediaAlbum",
        "pollResults",
        "openPoll",
        "saveContact",
      ],
      p = ["media", "birthdays", "polls", "events"],
      _ = new Set(["joinRequests", "groupSuggestions"]);
    function f(e) {
      return [].concat(e).sort(function (e, t) {
        return m.indexOf(e.kind) - m.indexOf(t.kind);
      });
    }
    function g(e, t) {
      return (
        t === void 0 && (t = "current"),
        t === "current"
          ? y(e, u, D)
          : t === "fixed"
            ? y(e, c, x)
            : t === "sectionsByRecency"
              ? C(e)
              : t === "feed"
                ? v(e)
                : t === "previewByType"
                  ? S(e)
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          t,
                      );
                    })()
      );
    }
    function h(e) {
      return _.has(e);
    }
    function y(e, t, n) {
      return t
        .map(function (t) {
          return {
            items: e.filter(function (e) {
              return n(e.kind) === t;
            }),
            section: t,
          };
        })
        .filter(function (e) {
          var t = e.items;
          return t.length > 0;
        });
    }
    function C(e) {
      return y(I(e), c, x).sort(function (e, t) {
        return b(e.section) - b(t.section) || T(e.items[0], t.items[0]);
      });
    }
    function b(e) {
      return e === "joinRequests" ? -1 : e === "media" ? 1 : 0;
    }
    function v(e) {
      var t = I(e),
        n = [
          {
            items: t.filter(function (e) {
              var t = e.kind;
              return t === "joinRequests";
            }),
            section: "joinRequests",
          },
          {
            items: t.filter(function (e) {
              var t = e.kind;
              return t !== "joinRequests";
            }),
            section: "recent",
          },
        ];
      return n.filter(function (e) {
        var t = e.items;
        return t.length > 0;
      });
    }
    function S(e) {
      var t = I(e),
        n = t
          .filter(function (e) {
            var t = e.kind;
            return t !== "joinRequests";
          })
          .sort(function (e, t) {
            return L(e.kind) - L(t.kind) || E(e, t);
          }),
        o = r("compactMap")(p, function (e) {
          return n.find(function (t) {
            var n = t.kind;
            return R(n) === e;
          });
        }),
        a = [].concat(
          o,
          n.filter(function (e) {
            return !o.includes(e);
          }),
        ),
        i = [
          {
            itemDividers: "none",
            items: t.filter(function (e) {
              var t = e.kind;
              return t === "joinRequests";
            }),
            section: "joinRequests",
          },
          { itemDividers: "everyItem", items: a, section: "recent" },
        ];
      return i.filter(function (e) {
        var t = e.items;
        return t.length > 0;
      });
    }
    function R(e) {
      return e === "mediaAlbum" || e === "newMedia"
        ? "media"
        : e === "birthday"
          ? "birthdays"
          : e === "pollResults" || e === "openPoll"
            ? "polls"
            : e === "event" || e === "pastEvent"
              ? "events"
              : null;
    }
    function L(e) {
      return (function (e) {
        if (e === "media") return 0;
        if (e === "birthdays") return 1;
        if (e === "polls") return 2;
        if (e === null) return 3;
        if (e === "events") return 4;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(R(e));
    }
    function E(e, t) {
      if (R(e.kind) !== "events" || R(t.kind) !== "events") return 0;
      var n = k(e) - k(t);
      return n !== 0 || e.startTime == null || t.startTime == null
        ? n
        : e.kind === "event"
          ? e.startTime - t.startTime
          : t.startTime - e.startTime;
    }
    function k(e) {
      var t = e.kind,
        n = e.startTime;
      return n == null ? 2 : t === "event" ? 0 : 1;
    }
    function I(e) {
      return [].concat(e).sort(T);
    }
    function T(e, t) {
      var n, r;
      return (
        ((n = t.time) != null ? n : -1 / 0) -
          ((r = e.time) != null ? r : -1 / 0) || 0
      );
    }
    function D(e) {
      return e === "joinRequests"
        ? "joinRequests"
        : e === "birthday"
          ? "birthdays"
          : e === "event" || e === "pastEvent"
            ? "events"
            : e === "groupSetup" ||
                e === "adminPromotion" ||
                e === "groupSuggestions" ||
                e === "growthSuggestion" ||
                e === "restrictedChats" ||
                e === "newMedia"
              ? "yourGroups"
              : e === "pollResults" || e === "openPoll"
                ? "polls"
                : e === "saveContact"
                  ? "suggestedContacts"
                  : e === "mediaAlbum"
                    ? "media"
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            e,
                        );
                      })();
    }
    function x(e) {
      return e === "newMedia"
        ? "media"
        : e === "restrictedChats"
          ? "restrictedChats"
          : D(e);
    }
    ((l.TODO_SECTION_ORDER = u),
      (l.TODO_ORDERS = d),
      (l.TODO_KIND_ORDER = m),
      (l.sortTodoItems = f),
      (l.groupTodoItemsBySection = g),
      (l.isTodoDecisionKind = h));
  },
  98,
);
