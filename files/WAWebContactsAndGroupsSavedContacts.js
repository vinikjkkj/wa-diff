__d(
  "WAWebContactsAndGroupsSavedContacts",
  [
    "WAWebCmd",
    "WAWebContactCollection",
    "WAWebContactCollectionUtils",
    "WAWebContactComparator",
    "WAWebContactGetters",
    "WAWebContactModel",
    "WAWebContactsAndGroupsNameLetter",
    "WAWebFrontendContactGetters",
    "WAWebL10N",
    "WAWebUIListener",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["add", "remove", "reset"],
      s = null,
      u = !0,
      c = !1,
      d = [],
      m = new WeakMap(),
      p = null,
      _ = new Set();
    function f() {
      return (h(), u && ((u = !1), (c = !1), (d = C())), d);
    }
    function g(e) {
      return (
        h(),
        _.add(e),
        function () {
          (_.delete(e), _.size === 0 && y());
        }
      );
    }
    function h() {
      if (s == null) {
        var t = [].concat(
          e.map(function (e) {
            return new (o("WAWebUIListener").Listener)(
              o("WAWebContactCollection").ContactCollection,
              e,
              v,
            );
          }),
          [
            new (o("WAWebUIListener").Listener)(
              o("WAWebContactCollection").ContactCollection,
              "change",
              b,
            ),
            new (o("WAWebUIListener").Listener)(
              o("WAWebCmd").Cmd,
              "set_collator",
              v,
            ),
            new (o("WAWebUIListener").Listener)(
              o("WAWebCmd").Cmd,
              "on_ab_props_update_from_bridge",
              v,
            ),
            new (o("WAWebUIListener").Listener)(
              r("WAWebL10N"),
              "locale_change",
              v,
            ),
          ],
        );
        (t.forEach(function (e) {
          return e.engage();
        }),
          (s = t));
      }
    }
    function y() {
      var e;
      (p != null && (window.cancelAnimationFrame(p), (p = null)),
        (e = s) == null ||
          e.forEach(function (e) {
            return e.disengage();
          }),
        (s = null),
        (u = !0),
        (d = []),
        (m = new WeakMap()));
    }
    function C() {
      o("WAWebContactCollection").ContactCollection.ensureSorted();
      var e = new WeakMap();
      for (var t of o(
        "WAWebContactCollection",
      ).ContactCollection.getModelsArray())
        e.set(t, L(t));
      return (
        (m = e),
        o("WAWebContactsAndGroupsNameLetter").sortContactsByLetter(
          o("WAWebContactCollectionUtils").getFilteredContacts(
            o("WAWebContactCollection").ContactCollection,
            {},
          ),
        )
      );
    }
    function b() {
      for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
        t[n] = arguments[n];
      var o = t[0];
      if (
        _.size === 0 ||
        !(o instanceof r("WAWebContactModel")) ||
        m.get(o) !== L(o)
      ) {
        v();
        return;
      }
      ((c = !0), S());
    }
    function v() {
      ((u = !0), S());
    }
    function S() {
      _.size === 0 || p != null || (p = window.requestAnimationFrame(R));
    }
    function R() {
      ((p = null),
        c && !u && (d = [].concat(d)),
        (c = !1),
        f(),
        _.forEach(function (e) {
          return e();
        }));
    }
    function L(e) {
      var t, n, r, a, i;
      return [
        o("WAWebContactCollectionUtils").passesContactFilter(e, {}) ? "1" : "0",
        (t = e.name) != null ? t : "",
        o("WAWebContactComparator").headerOf(e),
        (n = o("WAWebContactGetters").getNotifyName(e)) != null ? n : "",
        (r = e.verifiedName) != null ? r : "",
        String((a = e.verifiedLevel) != null ? a : ""),
        (i = o("WAWebFrontendContactGetters").getShownMemberName(e)) != null
          ? i
          : "",
      ].join("");
    }
    ((l.getSavedContacts = f), (l.subscribeToSavedContacts = g));
  },
  98,
);
