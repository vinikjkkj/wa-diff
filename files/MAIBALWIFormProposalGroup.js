__d(
  "MAIBALWIFormProposalGroup",
  [
    "FBLogger",
    "LWIMAIBAFormGateway",
    "MAIBALWIFormProposalForm",
    "Promise",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        '{"actionable":[],"applied":[],"attempts":[],"deselected":[],"pressCount":0,"pressDone":null,"pressed":false,"pressOutcomes":[],"running":false,"undoCount":0,"undoDone":null,"undoOutcomes":[]}',
      u = new Map(),
      c = new Map(),
      d = new Set(),
      m = new Set(),
      p = new Map(),
      _ = new Map(),
      f = new Map(),
      g = new Map(),
      h = new Map(),
      y = new Map(),
      C = new Set();
    function b() {
      C.forEach(function (e) {
        return e();
      });
    }
    function v(e, t) {
      r("FBLogger")("maiba_lwi_form_sync").mustfix(
        "A proposal group %s threw %s",
        e,
        r("getErrorSafe")(t).name,
      );
    }
    function S(e) {
      return (
        C.add(e),
        function () {
          C.delete(e);
        }
      );
    }
    function R(e, t) {
      return e + "\n" + t;
    }
    function L(e) {
      var t;
      return e.botResponseId != null && e.botResponseId !== ""
        ? e.botResponseId
        : (t = e.offlineThreadingId) != null
          ? t
          : "";
    }
    function E(e, t, n, r) {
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
        b());
    }
    function k(e, t, n, r) {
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
          b();
        }
      }
    }
    function I(e, t, n, r, o, a) {
      E(e, t, n, {
        dismiss: o,
        press: r != null ? r : void 0,
        pressForm: a != null ? a : void 0,
      });
    }
    function T(e, t, n) {
      k(e, t, ["dismiss", "press", "pressForm"], function (e) {
        return e.dismiss === n;
      });
    }
    function D(e, t, n, r, o) {
      E(e, t, n, { form: r, undo: o });
    }
    function x(e, t, n) {
      k(e, t, ["form", "undo"], function (e) {
        return e.undo === n;
      });
    }
    function $(e, t) {
      var n,
        r = (n = c.get(e)) != null ? n : new Set();
      (r.has(t) ? r.delete(t) : r.add(t), c.set(e, r), b());
    }
    function P(e) {
      return [].concat(e).sort(function (e, t) {
        return e.index - t.index;
      });
    }
    function N(e) {
      var t,
        n,
        r,
        o,
        a,
        i,
        l,
        s,
        C = (t = u.get(e)) != null ? t : [];
      return JSON.stringify({
        actionable: C.filter(function (e) {
          return e.dismiss != null;
        }).map(function (e) {
          return e.attempt;
        }),
        applied: C.filter(function (e) {
          return e.undo != null;
        }).map(function (e) {
          return e.attempt;
        }),
        attempts: C.filter(function (e) {
          return e.press != null;
        }).map(function (e) {
          return e.attempt;
        }),
        deselected: Array.from((n = c.get(e)) != null ? n : []).sort(),
        pressCount: (r = p.get(e)) != null ? r : 0,
        pressDone: (o = h.get(e)) != null ? o : null,
        pressed: m.has(e),
        pressOutcomes: P((a = _.get(e)) != null ? a : []),
        running: d.has(e),
        undoCount: (i = f.get(e)) != null ? i : 0,
        undoDone: (l = y.get(e)) != null ? l : null,
        undoOutcomes: P((s = g.get(e)) != null ? s : []),
      });
    }
    function M() {
      var e = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        t = e.status === "OK" ? e.gateway : null,
        n = t == null ? void 0 : t.beginAudienceBatch,
        r = t == null ? void 0 : t.endAudienceBatch;
      return n == null || r == null ? null : n() ? r : null;
    }
    function w(t, r) {
      var a, i;
      r === void 0 && (r = null);
      var l = ((a = u.get(t)) != null ? a : []).filter(function (e) {
        return e.press != null;
      });
      if (d.has(t) || l.length === 0)
        return (e || (e = n("Promise"))).resolve();
      d.add(t);
      var s = !1,
        c = new Map();
      (p.set(t, l.length), _.set(t, []), h.set(t, 0), b());
      var f = (i = _.get(t)) != null ? i : [],
        g = function () {
          var e;
          (h.set(t, ((e = h.get(t)) != null ? e : 0) + 1), b());
        };
      function y(e) {
        var n,
          o = (n = u.get(t)) != null ? n : [],
          a = o.find(function (t) {
            return t.attempt === e.attempt;
          });
        if ((a == null ? void 0 : a.press) != null) {
          var i;
          try {
            i = a.press(r);
          } catch (e) {
            v("press", e);
            return;
          }
          return i.then(
            function (e) {
              (f.push(babelHelpers.extends({}, e, { index: a.index })),
                e.isTaken && ((s = !0), c.set(a.attempt, a.pressForm)));
            },
            function (e) {
              v("press", e);
            },
          );
        }
      }
      var C = (e || (e = n("Promise"))).resolve(),
        S = M();
      if (S == null) {
        var R = function (t) {
          C = C.then(function () {
            return y(t);
          }).then(g, g);
        };
        for (var L of l) R(L);
      } else
        try {
          var E = l.map(function (t) {
            return (e || (e = n("Promise"))).resolve(y(t)).then(g, g);
          });
          C = (e || (e = n("Promise"))).all(E).then(function () {});
        } finally {
          S();
        }
      var k = function () {
        if (s) {
          var e = new Map();
          c.forEach(function (t, n) {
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
        (s && m.add(t), h.delete(t), d.delete(t), b());
      };
      return C.then(k, k);
    }
    function A(t, r) {
      var a, i;
      if ((r === void 0 && (r = null), d.has(t)))
        return (e || (e = n("Promise"))).resolve();
      var l = ((a = u.get(t)) != null ? a : [])
        .filter(function (e) {
          return e.undo != null && e.form != null;
        })
        .reverse();
      if (
        l.length === 0 ||
        l.some(function (e) {
          return o("MAIBALWIFormProposalForm").isLWIApplySnapshotDirty(
            e.attempt,
          );
        })
      )
        return (e || (e = n("Promise"))).resolve();
      (d.add(t), f.set(t, l.length), g.set(t, []), y.set(t, 0), b());
      var s = (i = g.get(t)) != null ? i : [],
        c = function () {
          var e;
          (y.set(t, ((e = y.get(t)) != null ? e : 0) + 1), b());
        },
        m = (e || (e = n("Promise"))).resolve(),
        p = !1,
        _ = M();
      if (_ != null)
        try {
          var h = l.map(function (o) {
            var a,
              i = (a = u.get(t)) != null ? a : [],
              l = i.find(function (e) {
                return e.attempt === o.attempt;
              });
            if (p || (l == null ? void 0 : l.undo) == null || l.form == null)
              return ((p = !0), (e || (e = n("Promise"))).resolve().then(c));
            var d;
            try {
              d = l.undo(r);
            } catch (t) {
              return (
                (p = !0),
                v("undo", t),
                (e || (e = n("Promise"))).resolve().then(c)
              );
            }
            return d
              .then(
                function (e) {
                  s.push(babelHelpers.extends({}, e, { index: l.index }));
                },
                function (e) {
                  v("undo", e);
                },
              )
              .then(c, c);
          });
          m = (e || (e = n("Promise"))).all(h).then(function () {});
        } finally {
          _();
        }
      else
        l.forEach(function (e, n) {
          ((m = m.then(function () {
            var a;
            if (!p) {
              var i = (a = u.get(t)) != null ? a : [],
                l = i.find(function (t) {
                  return t.attempt === e.attempt;
                });
              if ((l == null ? void 0 : l.undo) == null || l.form == null) {
                p = !0;
                return;
              }
              var c = l.undo;
              n > 0 &&
                o("MAIBALWIFormProposalForm").refreshLWIFormApplySnapshot(
                  l.form,
                  l.attempt,
                );
              var d;
              try {
                d = c(r);
              } catch (e) {
                ((p = !0), v("undo", e));
                return;
              }
              return d.then(
                function (e) {
                  (s.push(babelHelpers.extends({}, e, { index: l.index })),
                    e.isTaken || (p = !0));
                },
                function (e) {
                  ((p = !0), v("undo", e));
                },
              );
            }
          })),
            (m = m.then(c, c)));
        });
      var C = function () {
        for (var e of (n = u.get(t)) != null ? n : []) {
          var n;
          e.undo != null &&
            e.form != null &&
            o("MAIBALWIFormProposalForm").captureLWIFormApplySnapshot(
              e.form,
              e.attempt,
            );
        }
        (y.delete(t), d.delete(t), b());
      };
      return m.then(C, C);
    }
    function F(e) {
      if (d.has(e)) return 0;
      var t = 0;
      for (var n of [].concat((r = u.get(e)) != null ? r : [])) {
        var r;
        if (n.dismiss != null)
          try {
            (n.dismiss(), t++);
          } catch (e) {
            v("dismiss", e);
          }
      }
      return t;
    }
    function O() {
      (u.clear(),
        c.clear(),
        p.clear(),
        _.clear(),
        h.clear(),
        m.clear(),
        f.clear(),
        g.clear(),
        y.clear(),
        d.clear(),
        C.clear());
    }
    ((l.EMPTY_LWI_PROPOSAL_GROUP_STATE = s),
      (l.subscribeToLWIProposalGroups = S),
      (l.getLWIProposalGroupKey = R),
      (l.getLWIProposalReplyKey = L),
      (l.registerLWIProposalGroupPress = I),
      (l.unregisterLWIProposalGroupPress = T),
      (l.registerLWIProposalGroupUndo = D),
      (l.unregisterLWIProposalGroupUndo = x),
      (l.toggleLWIProposalGroupRow = $),
      (l.readLWIProposalGroupState = N),
      (l.pressLWIProposalGroup = w),
      (l.pressLWIProposalGroupUndo = A),
      (l.dismissLWIProposalGroup = F),
      (l.resetLWIProposalGroupsForTest = O));
  },
  98,
);
