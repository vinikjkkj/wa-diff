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
      u = null,
      c = !0,
      d = !1,
      m = !1,
      p = [],
      _ = new WeakMap(),
      f = 0,
      g = null,
      h = null,
      y = new Set();
    function C() {
      return (
        v(),
        m && ((m = !1), (c = c || !E())),
        c && ((c = !1), (d = !1), (p = L())),
        p
      );
    }
    function b(e) {
      return (
        v(),
        y.add(e),
        function () {
          (y.delete(e), y.size === 0 && R());
        }
      );
    }
    function v() {
      if ((S(), s == null)) {
        var t = [].concat(
          e.map(function (e) {
            return new (o("WAWebUIListener").Listener)(
              o("WAWebContactCollection").ContactCollection,
              e,
              I,
            );
          }),
          [
            new (o("WAWebUIListener").Listener)(
              o("WAWebContactCollection").ContactCollection,
              "change",
              k,
            ),
          ],
        );
        (t.forEach(function (e) {
          return e.engage();
        }),
          (s = t));
      }
    }
    function S() {
      if (u == null) {
        var e = [
          new (o("WAWebUIListener").Listener)(
            o("WAWebCmd").Cmd,
            "set_collator",
            I,
          ),
          new (o("WAWebUIListener").Listener)(
            o("WAWebCmd").Cmd,
            "on_ab_props_update_from_bridge",
            I,
          ),
          new (o("WAWebUIListener").Listener)(
            r("WAWebL10N"),
            "locale_change",
            I,
          ),
        ];
        (e.forEach(function (e) {
          return e.engage();
        }),
          (u = e));
      }
    }
    function R() {
      var e;
      (h != null && (window.cancelAnimationFrame(h), (h = null)),
        (e = s) == null ||
          e.forEach(function (e) {
            return e.disengage();
          }),
        (s = null),
        (m = !0));
    }
    function L() {
      o("WAWebContactCollection").ContactCollection.ensureSorted();
      var e = o("WAWebContactCollection").ContactCollection.getModelsArray(),
        t = new WeakMap();
      for (var n of e) t.set(n, x(n));
      return (
        (_ = t),
        (f = e.length),
        (g = r("WAWebL10N").getFullLocale()),
        o("WAWebContactsAndGroupsNameLetter").sortContactsByLetter(
          o("WAWebContactCollectionUtils").getFilteredContacts(
            o("WAWebContactCollection").ContactCollection,
            {},
          ),
        )
      );
    }
    function E() {
      var e = o("WAWebContactCollection").ContactCollection.getModelsArray();
      return (
        e.length === f &&
        r("WAWebL10N").getFullLocale() === g &&
        e.every(function (e) {
          return _.get(e) === x(e);
        })
      );
    }
    function k() {
      for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
        t[n] = arguments[n];
      var o = t[0];
      if (
        y.size === 0 ||
        !(o instanceof r("WAWebContactModel")) ||
        _.get(o) !== x(o)
      ) {
        I();
        return;
      }
      ((d = !0), T());
    }
    function I() {
      ((c = !0), T());
    }
    function T() {
      y.size === 0 || h != null || (h = window.requestAnimationFrame(D));
    }
    function D() {
      ((h = null),
        d && !c && (p = [].concat(p)),
        (d = !1),
        C(),
        y.forEach(function (e) {
          return e();
        }));
    }
    function x(e) {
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
    ((l.getSavedContacts = C), (l.subscribeToSavedContacts = b));
  },
  98,
);
