__d(
  "WAWebCustomerManagerMembershipSaveQpl",
  [
    "WAWebCustomerManagerListCreateQpl",
    "WAWebCustomerManagerQplAttempt",
    "WAWebLabelCollection",
    "WAWebLeadListConstants",
    "WAWebSchemaLabel",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 6e4,
      u = new Set([
        void 0,
        null,
        (e = o("WAWebSchemaLabel")).ListType.NONE,
        e.ListType.PREDEFINED,
        e.ListType.CUSTOM,
        e.ListType.FAVORITES,
      ]),
      c = {
        onLabelCreate: o("WAWebCustomerManagerListCreateQpl")
          .observeCustomerManagerListCreate,
        onMembershipWrite: d,
      };
    function d(e) {
      var t = e.labels.filter(m).flatMap(function (e) {
        var t = o(
          "WAWebCustomerManagerQplAttempt",
        ).startCustomerManagerQplAttempt(
          r("qpl")._(450243926, "3838"),
          {
            action: e.type === "add" ? "apply" : "remove",
            scope: "local_commit",
          },
          s,
        );
        return t == null ? [] : [{ attempt: t, label: e }];
      });
      if (t.length !== 0) {
        var n = function (r) {
          for (var n of t) {
            var o = n.attempt,
              a = n.label;
            o.end(p(a, r, e.targetCount));
          }
        };
        e.changes.then(n, function () {
          return n(null);
        });
      }
    }
    function m(e) {
      var t = e.id,
        n = e.listType,
        r = o("WAWebLabelCollection").LabelCollection.get(t);
      return (
        !o("WAWebLeadListConstants").isLeadListPredefinedId(
          r == null ? void 0 : r.predefinedId,
        ) && u.has(n != null ? n : r == null ? void 0 : r.type)
      );
    }
    function p(e, t, n) {
      var r,
        o =
          t == null ||
          (r = t.find(function (t) {
            return t.id === e.id && t.type === e.type;
          })) == null
            ? void 0
            : r.writtenCount;
      return o == null
        ? "failure"
        : o === 0
          ? e.type === "add"
            ? "failure"
            : "no_change"
          : e.type === "add" && o < n
            ? "partial"
            : "success";
    }
    ((l.customerManagerLabelWriteObserver = c),
      (l.observeCustomerManagerMembershipWrite = d));
  },
  98,
);
