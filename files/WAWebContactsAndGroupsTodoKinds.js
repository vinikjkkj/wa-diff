__d(
  "WAWebContactsAndGroupsTodoKinds",
  ["compactMap"],
  function (t, n, r, o, a, i, l) {
    var e = [
        "joinRequests",
        "birthdays",
        "events",
        "yourGroups",
        "polls",
        "suggestedContacts",
        "media",
      ],
      s = [
        "joinRequests",
        "events",
        "birthdays",
        "polls",
        "yourGroups",
        "restrictedChats",
        "suggestedContacts",
        "media",
      ],
      u = ["current", "fixed", "sectionsByRecency", "feed", "previewByType"],
      c = [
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
      d = ["media", "birthdays", "polls", "events"],
      m = new Set(["joinRequests", "groupSuggestions"]);
    function p(e) {
      return [].concat(e).sort(function (e, t) {
        return _(e.kind) - _(t.kind);
      });
    }
    function _(e) {
      return c.indexOf(e === "personMediaAlbum" ? "mediaAlbum" : e);
    }
    function f(t, n) {
      return (
        n === void 0 && (n = "current"),
        n === "current"
          ? h(t, e, T)
          : n === "fixed"
            ? h(t, s, D)
            : n === "sectionsByRecency"
              ? y(t)
              : n === "feed"
                ? b(t)
                : n === "previewByType"
                  ? v(t)
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          n,
                      );
                    })()
      );
    }
    function g(e) {
      return m.has(e);
    }
    function h(e, t, n) {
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
    function y(e) {
      return h(k(e), s, D).sort(function (e, t) {
        return C(e.section) - C(t.section) || I(e.items[0], t.items[0]);
      });
    }
    function C(e) {
      return e === "joinRequests" ? -1 : e === "media" ? 1 : 0;
    }
    function b(e) {
      var t = k(e),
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
    function v(e) {
      var t = k(e),
        n = t
          .filter(function (e) {
            var t = e.kind;
            return t !== "joinRequests";
          })
          .sort(function (e, t) {
            return R(e.kind) - R(t.kind) || L(e, t);
          }),
        o = r("compactMap")(d, function (e) {
          return n.find(function (t) {
            var n = t.kind;
            return S(n) === e;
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
    function S(e) {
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
    function R(e) {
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
      })(S(e));
    }
    function L(e, t) {
      if (S(e.kind) !== "events" || S(t.kind) !== "events") return 0;
      var n = E(e) - E(t);
      return n !== 0 || e.startTime == null || t.startTime == null
        ? n
        : e.kind === "event"
          ? e.startTime - t.startTime
          : t.startTime - e.startTime;
    }
    function E(e) {
      var t = e.kind,
        n = e.startTime;
      return n == null ? 2 : t === "event" ? 0 : 1;
    }
    function k(e) {
      return [].concat(e).sort(I);
    }
    function I(e, t) {
      var n, r;
      return (
        ((n = t.time) != null ? n : -1 / 0) -
          ((r = e.time) != null ? r : -1 / 0) || 0
      );
    }
    function T(e) {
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
    function D(e) {
      return e === "newMedia"
        ? "media"
        : e === "restrictedChats"
          ? "restrictedChats"
          : T(e);
    }
    ((l.TODO_SECTION_ORDER = e),
      (l.TODO_ORDERS = u),
      (l.TODO_KIND_ORDER = c),
      (l.sortTodoItems = p),
      (l.groupTodoItemsBySection = f),
      (l.isTodoDecisionKind = g));
  },
  98,
);
