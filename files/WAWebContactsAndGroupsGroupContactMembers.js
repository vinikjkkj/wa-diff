__d(
  "WAWebContactsAndGroupsGroupContactMembers",
  [
    "WAWebContactCollection",
    "WAWebFrontendContactGetters",
    "WAWebGroupAdminMembers",
    "WAWebUIListener",
    "WAWebUserUtils",
    "shallowArrayEqual",
  ],
  function (t, n, r, o, a, i, l) {
    var e = []
        .concat(o("WAWebGroupAdminMembers").GROUP_PARTICIPANT_EVENTS, [
          "add",
          "remove",
        ])
        .join(" "),
      s = "add remove reset change:name change:isUser change:isUsernameContact",
      u = new WeakMap(),
      c = new WeakMap(),
      d = 0,
      m = !1;
    function p(e, t) {
      g();
      var n = h(e),
        o = u.get(e);
      if (
        o != null &&
        o.contactsVersion === d &&
        o.membersVersion === n &&
        o.limit === t
      )
        return o.ids;
      var a = _(e, t),
        i = o != null && r("shallowArrayEqual")(o.ids, a) ? o.ids : a;
      return (
        u.set(e, { contactsVersion: d, ids: i, limit: t, membersVersion: n }),
        i
      );
    }
    function _(e, t) {
      var n = [];
      for (var r of e.getModelsArray()) {
        if (n.length === t) break;
        !o("WAWebUserUtils").isMeAccount(r.id) &&
          o("WAWebFrontendContactGetters").getIsMyContact(r.contact) &&
          n.push(r.id);
      }
      return n;
    }
    function f(e) {
      (g(), e != null && h(e));
    }
    function g() {
      m ||
        ((m = !0),
        new (o("WAWebUIListener").Listener)(
          o("WAWebContactCollection").ContactCollection,
          s,
          function () {
            d++;
          },
        ).engage());
    }
    function h(t) {
      var n = c.get(t);
      return n != null
        ? n
        : (c.set(t, 0),
          new (o("WAWebUIListener").Listener)(t, e, function () {
            var e;
            c.set(t, ((e = c.get(t)) != null ? e : 0) + 1);
          }).engage(),
          0);
    }
    ((l.GROUP_MEMBER_EVENTS = e),
      (l.SAVED_CONTACT_EVENTS = s),
      (l.getGroupContactMembers = p),
      (l.watchGroupContactMembers = f));
  },
  98,
);
