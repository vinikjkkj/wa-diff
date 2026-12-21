__d(
  "WAWebContactsAndGroupsUnsavedContacts",
  [
    "Promise",
    "WAWebChatCollection",
    "WAWebChatModel",
    "WAWebContactCollection",
    "WAWebContactModel",
    "WAWebContactsAndGroupsContacts",
    "WAWebUIListener",
    "shallowArrayEqual",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "add remove reset",
      u = ["change:t"]
        .concat(o("WAWebContactsAndGroupsContacts").CHAT_LIST_VISIBILITY_EVENTS)
        .join(" "),
      c = "remove reset",
      d = "add change:name change:orgMemberName",
      m = [],
      p = new Set(),
      _ = null,
      f = m,
      g = new Set(),
      h = null;
    function y(e) {
      return (
        p.add(e),
        v(),
        function () {
          (p.delete(e), S());
        }
      );
    }
    function C() {
      return (v(), f);
    }
    function b(e, t) {
      return (
        (h == null || h.saved !== e || h.unsaved !== t) &&
          (h = {
            all: o("WAWebContactsAndGroupsContacts").getAllContacts(e, t),
            saved: e,
            unsaved: t,
          }),
        h.all
      );
    }
    function v() {
      _ == null &&
        ((_ = R()), L(), (e || (e = n("Promise"))).resolve().then(S));
    }
    function S() {
      p.size > 0 ||
        _ == null ||
        (_.forEach(function (e) {
          return e.disengage();
        }),
        (_ = null));
    }
    function R() {
      var e,
        t = [
          new (e = o("WAWebUIListener")).Listener(
            o("WAWebChatCollection").ChatCollection,
            s,
            E,
          ),
          new e.Listener(o("WAWebChatCollection").ChatCollection, u, k),
          new e.Listener(o("WAWebContactCollection").ContactCollection, c, E),
          new e.Listener(o("WAWebContactCollection").ContactCollection, d, I),
        ];
      return (
        t.forEach(function (e) {
          return e.engage();
        }),
        t
      );
    }
    function L() {
      var e = o("WAWebContactsAndGroupsContacts").getUnsavedContacts();
      return r("shallowArrayEqual")(f, e)
        ? !1
        : ((f = e), (g = new Set(e)), !0);
    }
    function E() {
      L() &&
        p.forEach(function (e) {
          return e();
        });
    }
    function k() {
      for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
        t[n] = arguments[n];
      var r = t[0];
      r instanceof o("WAWebChatModel").Chat && T(r);
    }
    function I() {
      for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
        t[n] = arguments[n];
      var a = t[0],
        i =
          a instanceof r("WAWebContactModel")
            ? o("WAWebContactsAndGroupsContacts").getContactChat(a)
            : null;
      i != null && T(i);
    }
    function T(e) {
      var t = e.accountLid,
        n =
          t == null
            ? null
            : o("WAWebContactCollection").ContactCollection.get(t);
      n != null &&
        g.has(n) !==
          (o("WAWebContactsAndGroupsContacts").getUnsavedChatContact(e) !=
            null) &&
        E();
    }
    ((l.subscribeToUnsavedContacts = y),
      (l.getUnsavedContactsSnapshot = C),
      (l.getSharedAllContacts = b));
  },
  98,
);
