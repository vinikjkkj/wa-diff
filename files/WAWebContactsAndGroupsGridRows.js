__d(
  "WAWebContactsAndGroupsGridRows",
  ["WAWebContactsAndGroupsGridLayout", "WAWebContactsAndGroupsNameLetter"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, r) {
      var a = [],
        i = 0;
      return (
        d(e, n, r).forEach(function (e) {
          var n = e.cards,
            r = e.heading,
            l = e.letter;
          (l != null
            ? a.push({
                firstRowNumber: i,
                isFirst: a.length === 0,
                itemKey: "letter-" + n[0].itemKey,
                kind: "letter",
                letter: l,
              })
            : r != null &&
              a.push({
                isFirst: a.length === 0,
                itemKey: "heading-" + n[0].itemKey,
                kind: "heading",
                label: r,
              }),
            o("WAWebContactsAndGroupsGridLayout")
              .getGridRows(n, t)
              .forEach(function (e) {
                (a.push({
                  cards: e,
                  itemKey: "cards-" + i,
                  kind: "cards",
                  rowNumber: i,
                }),
                  i++);
              }));
        }),
        a
      );
    }
    function s(e) {
      var t = [];
      return (
        e.forEach(function (e) {
          e.kind === "cards" && t.push(e);
        }),
        t
      );
    }
    function u(e) {
      var t = new Map();
      return (
        e.forEach(function (e, n) {
          return e.cards.forEach(function (e, r) {
            return t.set(e.itemKey, { column: r, row: n });
          });
        }),
        t
      );
    }
    function c(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "letter" &&
          "letter" in e
        ) {
          var t = e.letter;
          return t;
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "heading"
        )
          return null;
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "cards" &&
          "cards" in e
        ) {
          var n = e.cards;
          return p(n[0].entry);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function d(e, t, n) {
      var r = [];
      return (
        e.forEach(function (e, o) {
          var a = { cardIndex: o, entry: e, itemKey: _(e) },
            i = t ? p(e) : null,
            l = n == null ? void 0 : n(e),
            s = r[r.length - 1];
          s != null && s.letter === i && String(s.heading) === String(l)
            ? s.cards.push(a)
            : r.push({ cards: [a], heading: l, letter: i });
        }),
        r
      );
    }
    function m(e) {
      var t = new Set();
      return (
        e.forEach(function (e) {
          var n = p(e);
          n != null &&
            t.add(o("WAWebContactsAndGroupsNameLetter").getJumpLetter(n));
        }),
        t
      );
    }
    function p(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "contact" &&
          "contact" in e
        ) {
          var t = e.contact;
          return o(
            "WAWebContactsAndGroupsNameLetter",
          ).getContactsAndGroupsLetter(t);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "me"
        )
          return null;
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.kind === "group" || e.kind === "community") &&
          "chat" in e
        ) {
          var n = e.chat;
          return o("WAWebContactsAndGroupsNameLetter").getNameKey(n.title())
            .letter;
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "sampleCommunity" &&
          "community" in e
        ) {
          var r = e.community;
          return o("WAWebContactsAndGroupsNameLetter").getNameKey(r.name)
            .letter;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function _(e) {
      return (function (e) {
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
          e.kind === "me"
        )
          return "me";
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
    ((l.getGridItems = e),
      (l.getCardsRows = s),
      (l.getCardPositions = u),
      (l.getItemLetter = c),
      (l.getGridJumpLetters = m),
      (l.getGridEntryLetter = p));
  },
  98,
);
