__d(
  "MAIBALWIFormProposalGroup",
  ["FBLogger", "MAIBALWIFormProposalForm", "Promise", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        '{"actionable":[],"applied":[],"attempts":[],"deselected":[],"pressed":false,"running":false}',
      u = new Map(),
      c = new Map(),
      d = new Set(),
      m = new Set(),
      p = new Set();
    function _() {
      p.forEach(function (e) {
        return e();
      });
    }
    function f(e, t) {
      r("FBLogger")("maiba_lwi_form_sync").mustfix(
        "A proposal group %s threw %s",
        e,
        r("getErrorSafe")(t).name,
      );
    }
    function g(e) {
      return (
        p.add(e),
        function () {
          p.delete(e);
        }
      );
    }
    function h(e, t) {
      return e + "\n" + t;
    }
    function y(e) {
      var t;
      return e.botResponseId != null && e.botResponseId !== ""
        ? e.botResponseId
        : (t = e.offlineThreadingId) != null
          ? t
          : "";
    }
    function C(e, t, n, r) {
      var o,
        a = (o = u.get(e)) != null ? o : [],
        i = a.findIndex(function (e) {
          return e.attempt === t;
        });
      (i === -1
        ? a.push(babelHelpers.extends({ attempt: t, index: n }, r))
        : (a[i] = babelHelpers.extends({}, a[i], r, { index: n })),
        a.sort(function (e, t) {
          return e.index - t.index;
        }),
        u.set(e, a),
        _());
    }
    function b(e, t, n, r) {
      var o = u.get(e);
      if (o != null) {
        var a = o.findIndex(function (e) {
          return e.attempt === t;
        });
        if (!(a === -1 || !r(o[a]))) {
          var i = babelHelpers.extends({}, o[a]);
          if (
            (n.forEach(function (e) {
              delete i[e];
            }),
            i.press == null && i.undo == null && i.dismiss == null)
          ) {
            var l = o.filter(function (e) {
              return e.attempt !== t;
            });
            l.length === 0 ? u.delete(e) : u.set(e, l);
          } else ((o[a] = i), u.set(e, o));
          _();
        }
      }
    }
    function v(e, t, n, r, o, a) {
      C(e, t, n, {
        dismiss: o,
        press: r != null ? r : void 0,
        pressForm: a != null ? a : void 0,
      });
    }
    function S(e, t, n) {
      b(e, t, ["dismiss", "press", "pressForm"], function (e) {
        return e.dismiss === n;
      });
    }
    function R(e, t, n, r, o) {
      C(e, t, n, { form: r, undo: o });
    }
    function L(e, t, n) {
      b(e, t, ["form", "undo"], function (e) {
        return e.undo === n;
      });
    }
    function E(e, t) {
      var n,
        r = (n = c.get(e)) != null ? n : new Set();
      (r.has(t) ? r.delete(t) : r.add(t), c.set(e, r), _());
    }
    function k(e) {
      var t,
        n,
        r = (t = u.get(e)) != null ? t : [];
      return JSON.stringify({
        actionable: r
          .filter(function (e) {
            return e.dismiss != null;
          })
          .map(function (e) {
            return e.attempt;
          }),
        applied: r
          .filter(function (e) {
            return e.undo != null;
          })
          .map(function (e) {
            return e.attempt;
          }),
        attempts: r
          .filter(function (e) {
            return e.press != null;
          })
          .map(function (e) {
            return e.attempt;
          }),
        deselected: Array.from((n = c.get(e)) != null ? n : []).sort(),
        pressed: m.has(e),
        running: d.has(e),
      });
    }
    function I(t) {
      var r;
      if (d.has(t)) return (e || (e = n("Promise"))).resolve();
      (d.add(t), _());
      var a = !1,
        i = new Map(),
        l = ((r = u.get(t)) != null ? r : []).filter(function (e) {
          return e.press != null;
        }),
        s = (e || (e = n("Promise"))).resolve(),
        c = function (n) {
          s = s.then(function () {
            var e,
              r = (e = u.get(t)) != null ? e : [],
              o = r.find(function (e) {
                return e.attempt === n.attempt;
              });
            if ((o == null ? void 0 : o.press) != null) {
              var l;
              try {
                l = o.press();
              } catch (e) {
                f("press", e);
                return;
              }
              return l.then(
                function (e) {
                  e && ((a = !0), i.set(o.attempt, o.pressForm));
                },
                function (e) {
                  f("press", e);
                },
              );
            }
          });
        };
      for (var p of l) c(p);
      var g = function () {
        if (a) {
          var e = new Map();
          i.forEach(function (t, n) {
            t != null && e.set(n, t);
          });
          for (var n of (r = u.get(t)) != null ? r : []) {
            var r;
            n.undo != null && n.form != null && e.set(n.attempt, n.form);
          }
          e.forEach(function (e, t) {
            o("MAIBALWIFormProposalForm").captureLWIFormApplySnapshot(e, t);
          });
        }
        (a && m.add(t), d.delete(t), _());
      };
      return s.then(g, g);
    }
    function T(t) {
      var r;
      if (d.has(t)) return (e || (e = n("Promise"))).resolve();
      var a = ((r = u.get(t)) != null ? r : [])
        .filter(function (e) {
          return e.undo != null && e.form != null;
        })
        .reverse();
      if (
        a.some(function (e) {
          return o("MAIBALWIFormProposalForm").isLWIApplySnapshotDirty(
            e.attempt,
          );
        })
      )
        return (e || (e = n("Promise"))).resolve();
      (d.add(t), _());
      var i = (e || (e = n("Promise"))).resolve(),
        l = !1;
      a.forEach(function (e, n) {
        i = i.then(function () {
          var r;
          if (!l) {
            var a = (r = u.get(t)) != null ? r : [],
              i = a.find(function (t) {
                return t.attempt === e.attempt;
              });
            if ((i == null ? void 0 : i.undo) == null || i.form == null) {
              l = !0;
              return;
            }
            var s = i.undo;
            n > 0 &&
              o("MAIBALWIFormProposalForm").refreshLWIFormApplySnapshot(
                i.form,
                i.attempt,
              );
            var c;
            try {
              c = s();
            } catch (e) {
              ((l = !0), f("undo", e));
              return;
            }
            return c.then(
              function (e) {
                e || (l = !0);
              },
              function (e) {
                ((l = !0), f("undo", e));
              },
            );
          }
        });
      });
      var s = function () {
        for (var e of (n = u.get(t)) != null ? n : []) {
          var n;
          e.undo != null &&
            e.form != null &&
            o("MAIBALWIFormProposalForm").captureLWIFormApplySnapshot(
              e.form,
              e.attempt,
            );
        }
        (d.delete(t), _());
      };
      return i.then(s, s);
    }
    function D(e) {
      if (d.has(e)) return 0;
      var t = 0;
      for (var n of [].concat((r = u.get(e)) != null ? r : [])) {
        var r;
        if (n.dismiss != null)
          try {
            (n.dismiss(), t++);
          } catch (e) {
            f("dismiss", e);
          }
      }
      return t;
    }
    function x() {
      (u.clear(), c.clear(), m.clear(), d.clear(), p.clear());
    }
    ((l.EMPTY_LWI_PROPOSAL_GROUP_STATE = s),
      (l.subscribeToLWIProposalGroups = g),
      (l.getLWIProposalGroupKey = h),
      (l.getLWIProposalReplyKey = y),
      (l.registerLWIProposalGroupPress = v),
      (l.unregisterLWIProposalGroupPress = S),
      (l.registerLWIProposalGroupUndo = R),
      (l.unregisterLWIProposalGroupUndo = L),
      (l.toggleLWIProposalGroupRow = E),
      (l.readLWIProposalGroupState = k),
      (l.pressLWIProposalGroup = I),
      (l.pressLWIProposalGroupUndo = T),
      (l.dismissLWIProposalGroup = D),
      (l.resetLWIProposalGroupsForTest = x));
  },
  98,
);
