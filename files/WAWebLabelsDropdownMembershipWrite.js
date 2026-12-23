__d(
  "WAWebLabelsDropdownMembershipWrite",
  [
    "Promise",
    "WAWebLabelCollection",
    "WAWebLabelWriteObserverContext",
    "WAWebLeadListConstants",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react"));
    function c(t, r, a, i) {
      if ((i === void 0 && (i = null), t.length === 0)) {
        _(a, t, i, (e || (e = n("Promise"))).resolve([]));
        return;
      }
      if (a == null) {
        o("WAWebLabelCollection").LabelCollection.addOrRemoveLabels(t, [r]);
        return;
      }
      var l = o(
        "WAWebLabelCollection",
      ).LabelCollection.addOrRemoveLabelsWithResult(t, [r]);
      (o("WAWebLabelWriteObserverContext").notifyLabelMembershipWrite(a, {
        changes: l.then(function (e) {
          return e == null
            ? null
            : t.map(function (e) {
                var t = e.id,
                  n = e.type;
                return { id: t, type: n, writtenCount: 1 };
              });
        }),
        labels: t,
        targetCount: 1,
      }),
        _(a, t, i, l));
    }
    function d(e, t) {
      return e != null && t[e] === !0 ? e : null;
    }
    function m(e, t) {
      return e != null && (t == null ? void 0 : t.has(e)) !== !1 ? e : null;
    }
    function p(e, t) {
      var n;
      return t == null
        ? babelHelpers.extends({}, e)
        : babelHelpers.extends({}, e, ((n = {}), (n[t] = !1), n));
    }
    function _(e, t, n, r) {
      var a = f(t, n).filter(function (e) {
        var t,
          n = e.id;
        return !o("WAWebLeadListConstants").isLeadListPredefinedId(
          (t = o("WAWebLabelCollection").LabelCollection.get(n)) == null
            ? void 0
            : t.predefinedId,
        );
      });
      e == null ||
        a.length === 0 ||
        o("WAWebLabelWriteObserverContext").notifyLabelMembershipCommit(e, {
          addedListCount: a.filter(function (e) {
            var t = e.type;
            return t === "add";
          }).length,
          affectedModelCount: 1,
          outcome: r.then(function (e) {
            return e == null ? "failed" : "written";
          }),
          removedListCount: a.filter(function (e) {
            var t = e.type;
            return t === "remove";
          }).length,
        });
    }
    function f(e, t) {
      return t == null ||
        e.some(function (e) {
          var n = e.id;
          return n === t;
        })
        ? e
        : [].concat(e, [{ id: t, type: "add" }]);
    }
    function g(e, t) {
      return t == null
        ? e
        : u.jsx(
            o("WAWebLabelWriteObserverContext").LabelWriteObserverContext
              .Provider,
            { value: t, children: e },
          );
    }
    ((g.displayName = g.name + " [from " + i.id + "]"),
      (l.writeMembership = c),
      (l.getDrawerAddedListId = d),
      (l.getPresentDrawerAddedListId = m),
      (l.getLoggedOpenLabelState = p),
      (l.withLabelWriteObserver = g));
  },
  98,
);
