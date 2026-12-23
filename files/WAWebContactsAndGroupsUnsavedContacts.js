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
      h = null,
      y = !1,
      C = !1,
      b = !1;
    function v(e) {
      return (
        p.add(e),
        L(),
        function () {
          (p.delete(e), E());
        }
      );
    }
    function S() {
      return (L(), x(), f);
    }
    function R(e, t) {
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
    function L() {
      _ == null &&
        ((_ = k()), I(), (e || (e = n("Promise"))).resolve().then(E));
    }
    function E() {
      p.size > 0 ||
        _ == null ||
        (_.forEach(function (e) {
          return e.disengage();
        }),
        (_ = null),
        (y = !1),
        (C = !1));
    }
    function k() {
      var e,
        t = [
          new (e = o("WAWebUIListener")).Listener(
            o("WAWebChatCollection").ChatCollection,
            s,
            T,
          ),
          new e.Listener(o("WAWebChatCollection").ChatCollection, u, $),
          new e.Listener(o("WAWebContactCollection").ContactCollection, c, T),
          new e.Listener(o("WAWebContactCollection").ContactCollection, d, P),
        ];
      return (
        t.forEach(function (e) {
          return e.engage();
        }),
        t
      );
    }
    function I() {
      var e = o("WAWebContactsAndGroupsContacts").getUnsavedContacts();
      return r("shallowArrayEqual")(f, e)
        ? !1
        : ((f = e), (g = new Set(e)), !0);
    }
    function T() {
      ((y = !0), b || ((b = !0), queueMicrotask(D)));
    }
    function D() {
      ((b = !1),
        _ != null &&
          (x(),
          C &&
            ((C = !1),
            p.forEach(function (e) {
              return e();
            }))));
    }
    function x() {
      y && ((y = !1), (C = I() || C));
    }
    function $() {
      for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
        t[n] = arguments[n];
      var r = t[0];
      r instanceof o("WAWebChatModel").Chat && N(r);
    }
    function P() {
      for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
        t[n] = arguments[n];
      var a = t[0],
        i =
          a instanceof r("WAWebContactModel")
            ? o("WAWebContactsAndGroupsContacts").getContactChat(a)
            : null;
      i != null && N(i);
    }
    function N(e) {
      var t = e.accountLid,
        n =
          t == null
            ? null
            : o("WAWebContactCollection").ContactCollection.get(t);
      n != null &&
        g.has(n) !==
          (o("WAWebContactsAndGroupsContacts").getUnsavedChatContact(e) !=
            null) &&
        T();
    }
    ((l.subscribeToUnsavedContacts = v),
      (l.getUnsavedContactsSnapshot = S),
      (l.getSharedAllContacts = R));
  },
  98,
);
