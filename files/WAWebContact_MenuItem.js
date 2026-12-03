__d(
  "WAWebContact.MenuItem",
  [
    "WAWebActionMenuItem.react",
    "WAWebContactCell",
    "WAWebContactGetters",
    "react",
    "useWAWebContactValues",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.contactId,
        n = e.onSelect,
        r = o("useWAWebContactValues").useContactValues(t, [
          o("WAWebContactGetters").getShowBusinessCheckmarkAsPrimary,
        ]),
        a = r[0];
      return s.jsx(
        o("WAWebActionMenuItem.react").ActionMenuItem,
        babelHelpers.extends(
          { optionId: "contact-" + t.toString(), onSelect: n },
          o("WAWebContactCell").getContactCellContentFor({
            contactId: t,
            showBusinessCheckmark: a,
          }),
        ),
      );
    }
    ((u.displayName = u.name + " [from " + i.id + "]"), (l.default = u));
  },
  98,
);
