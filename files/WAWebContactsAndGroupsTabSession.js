__d(
  "WAWebContactsAndGroupsTabSession",
  ["WAWebContactsAndGroupsSelectFirst", "WAWebContactsAndGroupsSession"],
  function (t, n, r, o, a, i, l) {
    var e = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null),
      s = {
        get: function () {
          var t;
          return (t = e.get()) != null ? t : u();
        },
        set: e.set,
      };
    function u() {
      return o("WAWebContactsAndGroupsSelectFirst").isSelectFirstOn()
        ? "contacts"
        : "all";
    }
    l.contactsAndGroupsTabSession = s;
  },
  98,
);
