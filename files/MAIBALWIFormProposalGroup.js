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
        '{"actionable":[],"applied":[],"attempts":[],"deselected":[],"pressCount":0,"pressDone":null,"pressed":false,"pressOutcomes":[],"running":false,"runStartedAt":null,"undoCount":0,"undoDone":null,"undoOutcomes":[]}',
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
      C = new Map(),
      b = new Set();
    function v() {
      b.forEach(function (e) {
        return e();
      });
    }
    function S(e, t) {
      r("FBLogger")("maiba_lwi_form_sync").mustfix(
        "A proposal group %s threw %s",
        e,
        r("getErrorSafe")(t).name,
      );
    }
    function R(e) {
      return (
        b.add(e),
        function () {
          b.delete(e);
        }
      );
    }
    function L(e, t) {
      return e + "\n" + t;
    }
    function E(e) {
      var t;
      return e.botResponseId != null && e.botResponseId !== ""
        ? e.botResponseId
        : (t = e.offlineThreadingId) != null
          ? t
          : "";
    }
    function k(e, t, n, r) {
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
        v());
    }
    function I(e, t, n, r) {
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
          v();
        }
      }
    }
    function T(e, t, n, r, o, a) {
      k(e, t, n, {
        dismiss: o,
        press: r != null ? r : void 0,
        pressForm: a != null ? a : void 0,
      });
    }
    function D(e, t, n) {
      I(e, t, ["dismiss", "press", "pressForm"], function (e) {
        return e.dismiss === n;
      });
    }
    function x(e, t, n, r, o) {
      k(e, t, n, { form: r, undo: o });
    }
    function $(e, t, n) {
      I(e, t, ["form", "undo"], function (e) {
        return e.undo === n;
      });
    }
    function P(e, t) {
      var n,
        r = (n = c.get(e)) != null ? n : new Set();
      (r.has(t) ? r.delete(t) : r.add(t), c.set(e, r), v());
    }
    function N(e) {
      return [].concat(e).sort(function (e, t) {
        return e.index - t.index;
      });
    }
    function M(e) {
      var t,
        n,
        r,
        o,
        a,
        i,
        l,
        s,
        b,
        v = (t = u.get(e)) != null ? t : [];
      return JSON.stringify({
        actionable: v
          .filter(function (e) {
            return e.dismiss != null;
          })
          .map(function (e) {
            return e.attempt;
          }),
        applied: v
          .filter(function (e) {
            return e.undo != null;
          })
          .map(function (e) {
            return e.attempt;
          }),
        attempts: v
          .filter(function (e) {
            return e.press != null;
          })
          .map(function (e) {
            return e.attempt;
          }),
        deselected: Array.from((n = c.get(e)) != null ? n : []).sort(),
        pressCount: (r = p.get(e)) != null ? r : 0,
        pressDone: (o = h.get(e)) != null ? o : null,
        pressed: m.has(e),
        pressOutcomes: N((a = _.get(e)) != null ? a : []),
        running: d.has(e),
        runStartedAt: (i = C.get(e)) != null ? i : null,
        undoCount: (l = f.get(e)) != null ? l : 0,
        undoDone: (s = y.get(e)) != null ? s : null,
        undoOutcomes: N((b = g.get(e)) != null ? b : []),
      });
    }
    function w() {
      var e = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        t = e.status === "OK" ? e.gateway : null,
        n = t == null ? void 0 : t.beginAudienceBatch,
        r = t == null ? void 0 : t.endAudienceBatch;
      return n == null || r == null ? null : n() ? r : null;
    }
    function A(t, r) {
      var a, i;
      r === void 0 && (r = null);
      var l = ((a = u.get(t)) != null ? a : []).filter(function (e) {
        return e.press != null;
      });
      if (d.has(t) || l.length === 0)
        return (e || (e = n("Promise"))).resolve();
      (d.add(t), C.set(t, Date.now()));
      var s = !1,
        c = new Map();
      (p.set(t, l.length), _.set(t, []), h.set(t, 0), v());
      var f = (i = _.get(t)) != null ? i : [],
        g = function () {
          var e;
          (h.set(t, ((e = h.get(t)) != null ? e : 0) + 1), v());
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
            S("press", e);
            return;
          }
          return i.then(
            function (e) {
              (f.push(babelHelpers.extends({}, e, { index: a.index })),
                e.isTaken && ((s = !0), c.set(a.attempt, a.pressForm)));
            },
            function (e) {
              S("press", e);
            },
          );
        }
      }
      var b = (e || (e = n("Promise"))).resolve(),
        R = w();
      if (R == null) {
        var L = function (t) {
          b = b
            .then(function () {
              return y(t);
            })
            .then(g, g);
        };
        for (var E of l) L(E);
      } else
        try {
          var k = l.map(function (t) {
            return (e || (e = n("Promise"))).resolve(y(t)).then(g, g);
          });
          b = (e || (e = n("Promise"))).all(k).then(function () {});
        } finally {
          R();
        }
      var I = function () {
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
        (s && m.add(t), h.delete(t), C.delete(t), d.delete(t), v());
      };
      return b.then(I, I);
    }
    function F(t, r) {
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
      (d.add(t),
        C.set(t, Date.now()),
        f.set(t, l.length),
        g.set(t, []),
        y.set(t, 0),
        v());
      var s = (i = g.get(t)) != null ? i : [],
        c = function () {
          var e;
          (y.set(t, ((e = y.get(t)) != null ? e : 0) + 1), v());
        },
        m = (e || (e = n("Promise"))).resolve(),
        p = !1,
        _ = w();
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
                S("undo", t),
                (e || (e = n("Promise"))).resolve().then(c)
              );
            }
            return d
              .then(
                function (e) {
                  s.push(babelHelpers.extends({}, e, { index: l.index }));
                },
                function (e) {
                  S("undo", e);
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
                ((p = !0), S("undo", e));
                return;
              }
              return d.then(
                function (e) {
                  (s.push(babelHelpers.extends({}, e, { index: l.index })),
                    e.isTaken || (p = !0));
                },
                function (e) {
                  ((p = !0), S("undo", e));
                },
              );
            }
          })),
            (m = m.then(c, c)));
        });
      var b = function () {
        for (var e of (n = u.get(t)) != null ? n : []) {
          var n;
          e.undo != null &&
            e.form != null &&
            o("MAIBALWIFormProposalForm").captureLWIFormApplySnapshot(
              e.form,
              e.attempt,
            );
        }
        (y.delete(t), C.delete(t), d.delete(t), v());
      };
      return m.then(b, b);
    }
    function O(e) {
      if (d.has(e)) return 0;
      var t = 0;
      for (var n of [].concat((r = u.get(e)) != null ? r : [])) {
        var r;
        if (n.dismiss != null)
          try {
            (n.dismiss(), t++);
          } catch (e) {
            S("dismiss", e);
          }
      }
      return t;
    }
    function B() {
      (u.clear(),
        c.clear(),
        p.clear(),
        _.clear(),
        h.clear(),
        m.clear(),
        f.clear(),
        g.clear(),
        y.clear(),
        C.clear(),
        d.clear(),
        b.clear());
    }
    ((l.EMPTY_LWI_PROPOSAL_GROUP_STATE = s),
      (l.subscribeToLWIProposalGroups = R),
      (l.getLWIProposalGroupKey = L),
      (l.getLWIProposalReplyKey = E),
      (l.registerLWIProposalGroupPress = T),
      (l.unregisterLWIProposalGroupPress = D),
      (l.registerLWIProposalGroupUndo = x),
      (l.unregisterLWIProposalGroupUndo = $),
      (l.toggleLWIProposalGroupRow = P),
      (l.readLWIProposalGroupState = M),
      (l.pressLWIProposalGroup = A),
      (l.pressLWIProposalGroupUndo = F),
      (l.dismissLWIProposalGroup = O),
      (l.resetLWIProposalGroupsForTest = B));
  },
  98,
);
