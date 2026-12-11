__d(
  "WAWebListMembershipChange",
  [
    "WAWebLabelCollection",
    "WAWebLeadListConstants",
    "WAWebSchemaLabel",
    "WAWebStateUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      n === void 0 && (n = 0);
      var r = new Set(n > 0 ? t : []),
        o = new Set(),
        a = new Set();
      return (
        e.forEach(function (e) {
          if (s(e)) {
            var n = e.type === "add";
            t.forEach(function (t) {
              u(t, e) !== n && (r.add(t), (n ? o : a).add(e.id));
            });
          }
        }),
        {
          addedListCount: o.size + n,
          affectedModelCount: r.size,
          removedListCount: a.size,
        }
      );
    }
    function s(e) {
      var t;
      return !o("WAWebLeadListConstants").isLeadListPredefinedId(
        (t = o("WAWebLabelCollection").LabelCollection.get(e.id)) == null
          ? void 0
          : t.predefinedId,
      );
    }
    function u(e, t) {
      var n,
        r = o("WAWebStateUtils").unproxy(e);
      return t.listType === o("WAWebSchemaLabel").ListType.FAVORITES
        ? r.isFavorite === !0
        : ((n = r.labels) != null ? n : []).includes(t.id);
    }
    function c(e, t) {
      var n = t,
        r = 0;
      return function (o) {
        n !== 0 && ((n -= 1), o && (r += 1), n === 0 && e(d(r, t)));
      };
    }
    function d(e, t) {
      return e === t ? "written" : e > 0 ? "partly_written" : "failed";
    }
    ((l.getListMembershipChange = e), (l.settleListMembershipWrites = c));
  },
  98,
);
