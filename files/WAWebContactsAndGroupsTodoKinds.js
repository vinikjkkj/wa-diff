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
        "personMediaAlbum",
        "pollResults",
        "openPoll",
        "saveContact",
      ],
      p = ["media", "birthdays", "polls", "events"],
      _ = new Set(["joinRequests", "groupSuggestions"]);
    function f(e) {
      return [].concat(e).sort(function (e, t) {
        return g(e.kind) - g(t.kind);
      });
    }
    function g(e) {
      return m.indexOf(e === "personMediaAlbum" ? "mediaAlbum" : e);
    }
    function h(e, t) {
      return (
        t === void 0 && (t = "current"),
        t === "current"
          ? C(e, u, x)
          : t === "fixed"
            ? C(e, c, $)
            : t === "sectionsByRecency"
              ? b(e)
              : t === "feed"
                ? S(e)
                : t === "previewByType"
                  ? R(e)
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          t,
                      );
                    })()
      );
    }
    function y(e) {
      return _.has(e);
    }
    function C(e, t, n) {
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
    function b(e) {
      return C(T(e), c, $).sort(function (e, t) {
        return v(e.section) - v(t.section) || D(e.items[0], t.items[0]);
      });
    }
    function v(e) {
      return e === "joinRequests" ? -1 : e === "media" ? 1 : 0;
    }
    function S(e) {
      var t = T(e),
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
    function R(e) {
      var t = T(e),
        n = t
          .filter(function (e) {
            var t = e.kind;
            return t !== "joinRequests";
          })
          .sort(function (e, t) {
            return E(e.kind) - E(t.kind) || k(e, t);
          }),
        o = r("compactMap")(p, function (e) {
          return n.find(function (t) {
            var n = t.kind;
            return L(n) === e;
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
    function L(e) {
      return e === "mediaAlbum" || e === "personMediaAlbum" || e === "newMedia"
        ? "media"
        : e === "birthday"
          ? "birthdays"
          : e === "pollResults" || e === "openPoll"
            ? "polls"
            : e === "event" || e === "pastEvent"
              ? "events"
              : null;
    }
    function E(e) {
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
      })(L(e));
    }
    function k(e, t) {
      if (L(e.kind) !== "events" || L(t.kind) !== "events") return 0;
      var n = I(e) - I(t);
      return n !== 0 || e.startTime == null || t.startTime == null
        ? n
        : e.kind === "event"
          ? e.startTime - t.startTime
          : t.startTime - e.startTime;
    }
    function I(e) {
      var t = e.kind,
        n = e.startTime;
      return n == null ? 2 : t === "event" ? 0 : 1;
    }
    function T(e) {
      return [].concat(e).sort(D);
    }
    function D(e, t) {
      var n, r;
      return (
        ((n = t.time) != null ? n : -1 / 0) -
          ((r = e.time) != null ? r : -1 / 0) || 0
      );
    }
    function x(e) {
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
                  : e === "mediaAlbum" || e === "personMediaAlbum"
                    ? "media"
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            e,
                        );
                      })();
    }
    function $(e) {
      return e === "newMedia"
        ? "media"
        : e === "restrictedChats"
          ? "restrictedChats"
          : x(e);
    }
    ((l.TODO_SECTION_ORDER = u),
      (l.TODO_ORDERS = d),
      (l.TODO_KIND_ORDER = m),
      (l.sortTodoItems = f),
      (l.groupTodoItemsBySection = h),
      (l.isTodoDecisionKind = y));
  },
  98,
);
