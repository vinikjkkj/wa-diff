__d(
  "WAWebLabelsDropdownLiveLists",
  ["WAWebLabelCollection"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      var r;
      return ((r = e[n]) != null ? r : t[n]) === !0;
    }
    function s(t, n, r) {
      var o = new Set([].concat(Object.keys(t), Object.keys(n)));
      return Array.from(o).flatMap(function (o) {
        var a = t[o] === !0,
          i = e(n, t, o);
        return a === i || (r == null ? void 0 : r.has(o)) === !1
          ? []
          : [{ id: o, type: i ? "add" : "remove" }];
      });
    }
    function u(e) {
      return e
        ? new Set(
            o("WAWebLabelCollection").LabelCollection.map(function (e) {
              return e.id;
            }),
          )
        : null;
    }
    function c(e) {
      var t;
      return ((t = e.labels) != null ? t : []).slice();
    }
    var d = {};
    function m(e, t) {
      return e ? t : d;
    }
    ((l.isListSelected = e),
      (l.getMembershipUpdates = s),
      (l.readPresentLabelIds = u),
      (l.readChatLabelIds = c),
      (l.getFollowedLabelState = m));
  },
  98,
);
