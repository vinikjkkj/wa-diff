__d(
  "WAWebContactsAndGroupsShownText",
  ["WAWebL10N"],
  function (t, n, r, o, a, i, l) {
    var e = null;
    function s(e) {
      var t = d();
      return function (n, r) {
        if (n === "" || r === "") return +(n === "") - +(r === "");
        var o = c(t, n, r);
        return e ? -o : o;
      };
    }
    function u(e, t, n) {
      var r = s(n);
      return e
        .map(function (e) {
          return { row: e, text: t(e) };
        })
        .sort(function (e, t) {
          return r(e.text, t.text);
        })
        .map(function (e) {
          var t = e.row;
          return t;
        });
    }
    function c(e, t, n) {
      try {
        return e.compare(t, n);
      } catch (e) {
        return 0;
      }
    }
    function d() {
      var t = r("WAWebL10N").getLocale().replace("_", "-");
      return (
        (e == null || e.locale !== t) && (e = { collator: m(t), locale: t }),
        e.collator
      );
    }
    function m(e) {
      try {
        return new Intl.Collator([e], { numeric: !0, sensitivity: "base" });
      } catch (e) {
        return new Intl.Collator(void 0, { numeric: !0, sensitivity: "base" });
      }
    }
    ((l.createShownTextComparator = s), (l.sortByShownText = u));
  },
  98,
);
