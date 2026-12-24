__d(
  "WAWebContactsAndGroupsContactsTableRows",
  [
    "WAWebContactCollection",
    "WAWebContactsAndGroupsAllListSelection.react",
    "WAWebContactsAndGroupsGridRows",
    "WAWebContactsAndGroupsNameLetter",
    "WAWebContactsAndGroupsNotSavedApart",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 2;
    function s(e) {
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
          e.kind === "contact" &&
          "contact" in e
        ) {
          var n = e.contact;
          return o(
            "WAWebContactsAndGroupsNameLetter",
          ).getContactsAndGroupsLetter(n);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "other" &&
          "row" in e
        ) {
          var r = e.row;
          return o("WAWebContactsAndGroupsGridRows").getGridEntryLetter(r);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function u(t, n, r) {
      var a = r.listSelection,
        i = r.openContact,
        l = r.openGroup,
        s = r.searchText,
        u = r.selection,
        m = function (n, r) {
          var t;
          return {
            contact: n,
            itemKey: n.id.toString(),
            isOpen: n === i,
            isSelected:
              ((t = a != null ? a : u) == null
                ? void 0
                : t.selected.has(n.id)) === !0,
            kind: "contact",
            rowIndex: r + e,
            searchText: s,
          };
        };
      return n == null
        ? t
            .flatMap(function (e) {
              var t;
              return (t = o("WAWebContactCollection").ContactCollection.get(
                e,
              )) != null
                ? t
                : [];
            })
            .map(m)
        : n.map(function (t, n) {
            return t.kind === "contact"
              ? m(t.contact, n)
              : {
                  isOpen: c(t, i, l),
                  isSelected: o(
                    "WAWebContactsAndGroupsAllListSelection.react",
                  ).getAllListGroupSelected(t, a),
                  itemKey: d(t),
                  kind: "other",
                  row: t,
                  rowIndex: n + e,
                };
          });
    }
    function c(e, t, n) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "me"
        )
          return t != null && o("WAWebUserUtils").isMeAccount(t.id);
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.kind === "group" || e.kind === "community") &&
          "chat" in e
        ) {
          var r = e.chat;
          return r === n;
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "sampleCommunity"
        )
          return !1;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function d(e) {
      return (function (e) {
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
          var t = e.chat;
          return t.id.toString();
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "sampleCommunity" &&
          "community" in e
        ) {
          var n = e.community;
          return n.id.toString();
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function m(e, t, n) {
      if (!t && n == null) return e;
      var r = [],
        o = null,
        a = !1;
      return (
        e.forEach(function (e) {
          n != null &&
            !a &&
            p(e) &&
            (r.push({
              itemKey: "heading-not-saved",
              kind: "heading",
              label: n,
            }),
            (a = !0),
            (o = null));
          var i = t ? s(e) : null;
          (i != null &&
            i !== o &&
            (r.push({
              itemKey: "letter-" + e.itemKey,
              kind: "letter",
              letter: i,
            }),
            (o = i)),
            r.push(e));
        }),
        r
      );
    }
    function p(e) {
      return (
        e.kind === "contact" &&
        o("WAWebContactsAndGroupsNotSavedApart").isNotSavedContact(e.contact)
      );
    }
    ((l.FIRST_BODY_ROW_INDEX = e),
      (l.getRowLetter = s),
      (l.getBodyRows = u),
      (l.getTableRows = m));
  },
  98,
);
