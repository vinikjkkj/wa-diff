__d(
  "WAWasmJcoRuntime",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = ["task"],
      l = 1073741824;
    function s(e, t, n, r) {
      var o = t[n * 2 + 1];
      if (o === void 0 || r & 1073741824) {
        var a,
          i =
            (a = t._resourcePeers) == null
              ? void 0
              : a.find(function (e) {
                  return e[n * 2 + 1] !== void 0 && !(e[n * 2] & 1073741824);
                });
        throw i
          ? new e.RuntimeError(
              "handle index " +
                n +
                " used with the wrong type, expected " +
                t._resourceKind +
                " but found a different " +
                i._resourceKind,
            )
          : new e.RuntimeError("unknown handle index " + (n >>> 0));
      }
      return o;
    }
    function u() {
      if (Promise.withResolvers) return Promise.withResolvers();
      var e, t;
      return {
        promise: new Promise(function (n, r) {
          ((e = n), (t = r));
        }),
        resolve: e,
        reject: t,
      };
    }
    function c(e) {
      return (
        e !== null &&
        (typeof e == "object" || typeof e == "function") &&
        typeof e.then == "function"
      );
    }
    var d = function () {
      return {};
    };
    function m(e) {
      return e === -1 ? "host" : e;
    }
    function p(e) {
      if (!e) throw TypeError("args missing");
      if (e.taskID === void 0) throw TypeError("missing task ID");
      if (e.threadID === void 0) throw TypeError("missing thread ID");
      if (e.componentIdx === void 0) throw TypeError("missing component idx");
    }
    function _(e, t) {
      var n;
      return (n = t == null ? e.current : e[m(t)]) != null ? n : void 0;
    }
    var f = function (t, n) {
        var e = _(t, n);
        return e === void 0 ? void 0 : babelHelpers.extends({}, e);
      },
      g = function (t, n) {
        p(n);
        var e = n.taskID,
          r = n.threadID,
          o = n.componentIdx;
        return (t.current = t[m(o)] =
          { taskID: e, threadID: r, componentIdx: o });
      };
    function h(e, t) {
      var n, r;
      if ((p(t), !t.fn)) throw TypeError("missing fn");
      var o = t.taskID,
        a = t.threadID,
        i = t.componentIdx,
        l = t.fn,
        s = (n = e[m(i)]) != null ? n : null,
        u = (r = e.current) != null ? r : null;
      try {
        return (
          (e.current = e[m(i)] = { taskID: o, threadID: a, componentIdx: i }),
          l()
        );
      } catch (e) {
        throw e;
      } finally {
        ((e[m(i)] = s), (e.current = u));
      }
    }
    function y(e, t) {
      var n, r;
      if ((p(t), !t.fn)) throw TypeError("missing fn");
      var o = t.taskID,
        a = t.threadID,
        i = t.componentIdx,
        l = t.fn,
        s = (n = e[m(i)]) != null ? n : null,
        u = (r = e.current) != null ? r : null,
        d;
      try {
        ((e.current = e[m(i)] = { taskID: o, threadID: a, componentIdx: i }),
          (d = l()));
      } catch (t) {
        throw ((e[m(i)] = s), (e.current = u), t);
      }
      return c(d)
        ? (async function () {
            try {
              return await d;
            } catch (e) {
              throw e;
            } finally {
              var t, n, r, l;
              (((t = e[m(i)]) == null ? void 0 : t.threadID) === a &&
                ((n = e[m(i)]) == null ? void 0 : n.taskID) === o &&
                (e[m(i)] = null),
                ((r = e.current) == null ? void 0 : r.threadID) === a &&
                  ((l = e.current) == null ? void 0 : l.taskID) === o &&
                  (e.current = null));
            }
          })()
        : ((e[m(i)] = s), (e.current = u), d);
    }
    var C = async function (t, n) {
        var e, r;
        p(n);
        var o = n.taskID,
          a = n.threadID,
          i = n.componentIdx,
          l = t[m(i)];
        if (!l)
          throw Error(
            "missing current thread meta for component idx [" + i + "]",
          );
        if (l.threadID !== a)
          throw Error(
            "thread ID [" + l.threadID + "] != requested ID [" + a + "]",
          );
        if (l.taskID !== o)
          throw Error("task ID [" + l.taskID + "] != requested ID [" + o + "]");
        if (l.componentIdx !== i)
          throw Error(
            "component idx [" +
              l.componentIdx +
              "] != requested idx [" +
              i +
              "]",
          );
        ((t[m(i)] = null),
          ((e = t.current) == null ? void 0 : e.threadID) === a &&
            ((r = t.current) == null ? void 0 : r.taskID) === o &&
            (t.current = null));
      },
      b;
    function v() {
      var e = L(this);
      return (
        e.offset !== 0 &&
          ((e.values = e.values.slice(e.offset)), (e.offset = 0)),
        (e.exposed = !0),
        e.values
      );
    }
    function S(e) {
      var t = L(this);
      ((t.values = e), (t.offset = 0), (t.exposed = !0));
    }
    function R(e, t) {
      (b != null || (b = Symbol("jco flat parameter cursor")),
        Object.defineProperty(e, b, {
          value: { values: t, offset: 0, exposed: !0 },
        }),
        Object.defineProperty(e, "params", {
          get: v,
          set: S,
          enumerable: !0,
          configurable: !0,
        }));
    }
    function L(e) {
      return b ? e[b] : void 0;
    }
    function E(e) {
      var t = L(e);
      return t ? t.values.length - t.offset : e.params.length;
    }
    function k(e, t) {
      var n = L(e);
      return n ? n.values[n.offset + t] : e.params[t];
    }
    function I(e, t) {
      var n = L(e);
      n
        ? n.exposed
          ? ((n.values = n.values.slice(n.offset + t)),
            (n.offset = 0),
            (n.exposed = !1))
          : (n.offset = Math.min(n.values.length, n.offset + t))
        : (e.params = e.params.slice(t));
    }
    function T(e, t) {
      var n = L(e);
      if (!n) {
        if (e.params.length === 0) throw Error(t);
        var r = e.params[0];
        return ((e.params = e.params.slice(1)), r);
      }
      if (n.offset === n.values.length) throw Error(t);
      var o = n.values[n.offset];
      return (
        n.exposed
          ? ((n.values = n.values.slice(n.offset + 1)),
            (n.offset = 0),
            (n.exposed = !1))
          : n.offset++,
        o
      );
    }
    function D(e, t) {
      if (t === void 0) {
        var n, r;
        t =
          ((n = (r = e.params) == null ? void 0 : r.length) != null ? n : 0) >=
          64;
      }
      var o = {
        componentIdx: e.componentIdx,
        vals: e.vals,
        memory: e.memory,
        memoryView: void 0,
        useDirectParams: e.useDirectParams,
        stringEncoding: e.stringEncoding,
        storagePtr: e.storagePtr,
        storageLen: e.storageLen,
        realloc: e.realloc,
        lowerResource: e.lowerResource,
      };
      return (t ? R(o, e.params) : (o.params = e.params), o);
    }
    function x(e) {
      return {
        componentIdx: e.componentIdx,
        memory: e.memory,
        memoryView: void 0,
        storagePtr: e.storagePtr,
        stringEncoding: e.stringEncoding,
        realloc: e.realloc,
        getReallocFn: e.getReallocFn,
        vals: e.vals,
        liftResource: e.liftResource,
        lowerResource: e.lowerResource,
      };
    }
    var $;
    function P(e, t, n) {
      return (
        $ != null || ($ = new WeakMap()),
        $.set(e, { direct: t, memory: n }),
        !0
      );
    }
    function N(e, t) {
      return (Object.defineProperties(e, t), e);
    }
    function M(e) {
      if (
        typeof setImmediate == "function" &&
        typeof clearImmediate == "function"
      ) {
        var t = setImmediate(e);
        return function () {
          return clearImmediate(t);
        };
      }
      if (typeof MessageChannel == "function") {
        var n = new MessageChannel(),
          r = !1;
        return (
          (n.port1.onmessage = function () {
            (n.port1.close(), r || e());
          }),
          n.port2.postMessage(null),
          function () {
            ((r = !0), n.port1.close());
          }
        );
      }
      var o = setTimeout(e, 0);
      return function () {
        return clearTimeout(o);
      };
    }
    function w() {
      return new Promise(function (e) {
        M(e);
      });
    }
    var A = function (t, n) {
      var e = t.storeTrap,
        r = t.RuntimeError;
      if (
        !(e.onTrap === null || e.stopped) &&
        !(!(n instanceof r) || e.trapsReported.has(n))
      ) {
        e.trapsReported.add(n);
        var o = z(t.normalization, n);
        try {
          e.onTrap(o);
        } catch (e) {
          queueMicrotask(function () {
            throw e;
          });
        }
      }
    };
    function F(e) {
      if (e.storeTrap.error !== null) return !0;
      for (var t of e.tasks) {
        var n = t[0],
          r = t[1];
        if (n !== -1 && r.length > 0) return !1;
      }
      return !0;
    }
    var O = function (t) {
        t.checkCalls == null || t.checkCalls();
        var e = t.storeAsyncState.idleWaiters;
        if (!(e.size === 0 || !F(t))) {
          var n = [].concat(Array.from(e));
          e.clear();
          for (var r of n) r();
        }
      },
      B = function (t) {
        return F(t)
          ? Promise.resolve()
          : new Promise(function (e) {
              t.storeAsyncState.idleWaiters.add(e);
            });
      },
      W = function (t) {
        var e,
          n = t.storeTrap,
          r = t.storeAsyncState,
          o = t.asyncState,
          a = t.symbolDispose;
        if (!n.stopped) {
          n.stopped = !0;
          var i = new t.RuntimeError("component instance has been stopped");
          ((e = n.error) != null || (n.error = i),
            clearTimeout(r.deadlockCheck),
            (r.deadlockCheck = null));
          for (var l of o.values()) l.markTrapped(i);
          for (var s of n.stopWaiters) s(i);
          n.stopWaiters.clear();
          var u = []
            .concat(Array.from(t.tasks.values()))
            .flat()
            .map(function (e) {
              return e.task;
            });
          for (var c of u) c.stop(i);
          for (var d of o.values()) d.stop();
          var m = [];
          for (var p of t.channels)
            for (var _ = 2, f = p.data(); _ < f.length; _ += 2) {
              var g = f[_];
              if (!(g === void 0 || g === t.RepTable.FREE))
                try {
                  g.onInstanceStop == null || g.onInstanceStop();
                } catch (e) {
                  m.push(e);
                }
            }
          var h = new Set();
          for (var y of n.resourceTables)
            for (var C = y.handles, b = y.captures, v = 2; v < C.length; v += 2)
              if (!((C[v] & Re) !== 0 || !(C[v + 1] >= Le))) {
                var S = b.get(C[v + 1] - Le);
                S !== void 0 && h.add(S);
              }
          for (var R of n.resourceTables) {
            var L = R.captures;
            L.clear();
          }
          n.resourceTables.length = 0;
          for (var E of h)
            if (!n.disposed.has(E))
              try {
                var k;
                (k = E[a]) == null || k.call(E);
              } catch (e) {
                m.push(e);
              }
          if (m.length)
            throw AggregateError(
              m,
              "failed to dispose stopped instance resources",
            );
        }
      },
      q = function () {
        return new Map();
      },
      U = function (t) {
        return (
          t === void 0 && (t = null),
          {
            error: null,
            stopped: !1,
            resourceTables: [],
            stopWaiters: new Set(),
            disposed: new WeakSet(),
            onTrap: t,
            trapsReported: new WeakSet(),
          }
        );
      },
      V = function () {
        return {
          deadlockCheck: null,
          pendingHostOperations: 0,
          hostOperationsByComponent: null,
          hostWakeupScheduled: !1,
          idleWaiters: new Set(),
          syncCalls: [],
          heldResumptions: [],
        };
      },
      H = function () {
        return new Map();
      },
      G = function (t) {
        return new Map(Object.entries(t));
      };
    function z(e, t) {
      var n = e.RuntimeError,
        r = e.messages;
      if (!(t instanceof n)) return t;
      var o = r.get(t.message);
      return (o !== void 0 && (t.message = o), t);
    }
    function j(e) {
      return {
        taskID: e.id(),
        componentIdx: e.componentIdx(),
        state: e.taskState(),
        rootTaskID: e.getRootTask().id(),
      };
    }
    function K(e, t, n, r, o) {
      e.deadlockDetail = {
        pendingHostOperations: t,
        suspendedTasks: [].concat(Array.from(n)).map(j),
        exitedTasks: [].concat(Array.from(r)).map(j),
        unresolvedRootTaskIDs: [].concat(Array.from(o)).map(function (e) {
          return e.id();
        }),
      };
    }
    function Q(e) {
      var t = e.storeAsyncState,
        n = e.storeTrap,
        r = e.asyncState;
      t.deadlockCheck !== null ||
        n.error !== null ||
        (t.deadlockCheck = setTimeout(function () {
          if (((t.deadlockCheck = null), n.error === null)) {
            if (X(t) !== void 0) {
              Y(e);
              return;
            }
            if (!(t.pendingHostOperations > 0)) {
              for (var o of r.values())
                if (o.hasPendingSchedulerWork()) {
                  o.runTickLoop();
                  return;
                }
              J(e, void 0);
            }
          }
        }, 0));
    }
    function X(e) {
      var t = e.syncCalls.at(-1);
      if (!(t === void 0 || t.task.isResolvedState() || t.task.isRejected()))
        return t;
    }
    function Y(e) {
      var t = e.storeAsyncState,
        n = e.storeTrap,
        r = e.asyncState;
      if (n.error !== null || n.stopped) return !1;
      var o = X(t);
      if (o === void 0) return !1;
      var a = t.hostOperationsByComponent;
      if ((a != null && a.has(o.componentIdx)) || (a != null && a.has(-1)))
        return !1;
      for (var i of r.values())
        if (
          (i.componentIdx() === o.componentIdx && i.hasSyncCallCandidate()) ||
          i.hasRunningStackWithin(o)
        )
          return !1;
      return (J(e, o), !0);
    }
    function J(e, t) {
      var n = e.RuntimeError,
        r = e.storeAsyncState,
        o = e.storeTrap,
        a = e.asyncState,
        i = new Set();
      for (var l of a.values())
        for (var s of l.suspendedTaskMetas()) i.add(s.task);
      var u = new Set();
      for (var c of i) {
        var d = c.getRootTask();
        d.isResolvedState() || u.add(d);
      }
      var m = new Set();
      for (var p of a.values())
        for (var _ of p.unresolvedExitedTasks())
          (m.add(_), u.add(_.getRootTask()));
      if ((t !== void 0 && u.add(t.task.getRootTask()), u.size !== 0)) {
        var f = new n(
          t === void 0
            ? "wasm trap: deadlock detected: event loop cannot make further progress"
            : "cannot block a synchronous task before returning",
        );
        (K(f, r.pendingHostOperations, i, m, u), (o.error = f));
        for (var g of u) (g.setErrored(f), g.reject(f));
        for (var h of [].concat(Array.from(i), Array.from(m)))
          !h.isResolvedState() &&
            u.has(h.getRootTask()) &&
            (h.setErrored(f), h.reject(f));
        for (var y of a.values()) y.markTrapped(f);
        for (var C of a.values())
          (C.abandonLockWaiters(), C.abandonEntrySlotWaiters());
        for (var b of a.values()) b.runTickLoop();
      }
    }
    function Z(e, t) {
      for (var n = e; ; ) {
        if (n === t.task || n.componentIdx() === t.componentIdx) return !0;
        var r = n.getParentSubtask();
        if (!r || r.isAsync) return !1;
        n = r.getParentTask();
      }
    }
    function ee(e, t, n) {
      var r = e.storeAsyncState,
        o = e.asyncState,
        a = e.symbolDispose,
        i = e.storeTrap;
      if (i.stopped) throw i.error;
      var l = t();
      if (!c(l)) {
        if (i.stopped) throw i.error;
        return l;
      }
      return te(e, l, i, r, o, a, n);
    }
    function te(e, t, n, r, o, a, i) {
      var l, s;
      r.pendingHostOperations++;
      var u = i != null ? i : -1,
        c =
          (l = r.hostOperationsByComponent) != null
            ? l
            : (r.hostOperationsByComponent = new Map());
      c.set(u, ((s = c.get(u)) != null ? s : 0) + 1);
      var d,
        m = new Promise(function (e, t) {
          d = t;
        });
      (n.stopWaiters.add(d), n.stopped && d(n.error));
      var p = Promise.race([t, m]).finally(function () {
          var t;
          (n.stopWaiters.delete(d), r.pendingHostOperations--);
          var a = ((t = c.get(u)) != null ? t : 0) - 1;
          if ((a > 0 ? c.set(u, a) : c.delete(u), r.pendingHostOperations < 0))
            throw Error("negative pending host operation count");
          r.hostWakeupScheduled ||
            ((r.hostWakeupScheduled = !0),
            queueMicrotask(function () {
              if (((r.hostWakeupScheduled = !1), !n.stopped)) {
                for (var t of o.values()) t.runTickLoop();
                Q(e);
              }
            }));
        }),
        _ = function (n) {
          typeof n == "symbol" &&
            typeof t[n] == "function" &&
            (p[n] = function () {
              return t[n]();
            });
        };
      for (var f of [
        typeof Symbol == "function" ? Symbol.asyncDispose : "@@asyncDispose",
        a,
      ])
        _(f);
      return p;
    }
    function ne(e, t) {
      var n,
        r = e.RuntimeError,
        o = e.instanceFlags;
      if (((n = o.get(t)) == null ? void 0 : n.value) !== 1)
        throw new r("cannot leave component instance");
    }
    function re(e, t, n) {
      return function () {
        ne(e, t);
        for (var r = arguments.length, o = new Array(r), a = 0; a < r; a++)
          o[a] = arguments[a];
        return n.apply(this, o);
      };
    }
    function oe(e, t, n, r) {
      r === void 0 && (r = !1);
      var o = e.RuntimeError,
        a = e.registers;
      if (
        (r &&
          n instanceof RangeError &&
          (n = new o("out of bounds memory access")),
        n instanceof o)
      ) {
        var i,
          l = t != null ? t : (i = a.current) == null ? void 0 : i.componentIdx;
        l != null && ie(e.lookup, l).markTrapped(n);
      }
      return n;
    }
    function ae(e, t, n, r) {
      return (
        r === void 0 && (r = !1),
        function () {
          try {
            for (var o = arguments.length, a = new Array(o), i = 0; i < o; i++)
              a[i] = arguments[i];
            return n.apply(this, a);
          } catch (n) {
            throw oe(e, t, n, r);
          }
        }
      );
    }
    function ie(e, t) {
      var n = e.asyncState,
        r = e.ComponentAsyncState,
        o = n.get(t);
      return (
        o === void 0 &&
          !n.has(t) &&
          ((o = new r({ componentIdx: t })), n.set(t, o)),
        o
      );
    }
    var le = "done",
      se = "resumed",
      ue = "idle",
      ce = new Set();
    function de() {
      if (ce.size !== 0)
        for (var e of [].concat(Array.from(ce))) e.wakeIdleTickLoop();
    }
    function me(e, t) {
      var n = setTimeout(e, t);
      return function () {
        return clearTimeout(n);
      };
    }
    function pe() {
      var t = (function () {
        function t(e, t) {
          ((this._private_$b = !1),
            (this._private_$4f = null),
            (this._private_$50 = []),
            (this._private_$56 = 0),
            (this._private_$21 = null),
            (this._private_$24 = []),
            (this._private_$23 = null),
            (this._private_$4e = !1),
            (this._private_$62 = 0),
            (this._private_$8b = new Map()),
            (this._private_$96 = new Set()),
            (this._private_$26 = null),
            (this._private_$95 = !1),
            (this._private_$94 = null),
            (this._private_$3 = 0),
            (this._private_$4 = BigInt(0)),
            (this._private_$31 = []),
            (this._private_$54 = BigInt(0)),
            (this._private_$92 = null),
            (this._private_$51 = !0),
            (this._private_$16 = e),
            (this._private_$15 = t.componentIdx),
            (this.handles = new this._private_$16.RepTable({
              target:
                "component [" +
                this._private_$15 +
                "] handles (waitable objects)",
              space: xe(this._private_$16.indexSpaces, this._private_$15),
            })),
            (this.subtasks = new this._private_$16.RepTable({
              target: "component [" + this._private_$15 + "] subtasks",
            })),
            (this.threads = new this._private_$16.RepTable({
              target: "component [" + this._private_$15 + "] threads",
            })));
        }
        var n = t.prototype;
        return (
          (n.componentIdx = function () {
            return this._private_$15;
          }),
          (n.errored = function () {
            return this._private_$26 !== null;
          }),
          (n.setErrored = function (t) {
            this._private_$26 ||
              (t ||
                (t = Object.assign(
                  Error("error elswehere (see other component instance error)"),
                  { componentIdx: this._private_$15 },
                )),
              (this._private_$26 = t));
          }),
          (n.markTrapped = function (t) {
            var e, n, r, o;
            if (!(t instanceof this._private_$16.RuntimeError)) return !1;
            var a = z(this._private_$16.normalization, t);
            return (
              (this._private_$95 = !0),
              this._private_$94 === null && (this._private_$94 = a),
              this._private_$16.storeTrap.error === null &&
                (this._private_$16.storeTrap.error = a),
              (e = (n = this._private_$16).reportTrap) == null || e.call(n, a),
              (r = (o = this._private_$16).checkIdle) == null || r.call(o),
              !0
            );
          }),
          (n.isTrapped = function () {
            return this._private_$95;
          }),
          (n.throwIfInterrupted = function () {
            var e;
            if (this._private_$16.storeTrap.stopped)
              throw this._private_$16.storeTrap.error;
            if (this._private_$95)
              throw (e = this._private_$94) != null
                ? e
                : new this._private_$16.RuntimeError(
                    this._private_$16.cannotEnter,
                  );
          }),
          (n.throwIfTrapped = function () {
            if (this._private_$16.storeTrap.stopped)
              throw this._private_$16.storeTrap.error;
            if (this._private_$95)
              throw new this._private_$16.RuntimeError(
                this._private_$16.cannotEnter,
              );
          }),
          (n.callingSyncImport = function (t) {
            if (t === void 0) return this._private_$b;
            if (typeof t != "boolean")
              throw TypeError("invalid setting for async import");
            var e = this._private_$b;
            ((this._private_$b = t),
              e === !0 &&
                this._private_$b === !1 &&
                this._private_notifySyncImportEnd());
          }),
          (n._private_notifySyncImportEnd = function () {
            var e = this._private_$8d;
            ((this._private_$8d = void 0), e == null || e.resolve());
          }),
          (n.waitForSyncImportCallEnd = async function () {
            var e;
            await (
              (e = this._private_$8d) != null ? e : (this._private_$8d = u())
            ).promise;
          }),
          (n.setBackpressure = function (t) {
            this._private_$3 = t;
            for (var e of this._private_$31.filter(function (e) {
              return e.event === "backpressure-change";
            }))
              e.fn(t);
            return this._private_$3;
          }),
          (n.getBackpressure = function () {
            return this._private_$3;
          }),
          (n.incrementBackpressure = function () {
            var e = this._private_$3;
            if (e < 0 || e > Math.pow(2, 16))
              throw Error("invalid current backpressure value [" + e + "]");
            var t = this.getBackpressure() + 1;
            if (t >= Math.pow(2, 16))
              throw new this._private_$16.RuntimeError(
                "backpressure counter overflow",
              );
            return this.setBackpressure(t);
          }),
          (n.decrementBackpressure = function () {
            var e = this._private_$3;
            if (e < 0 || e > Math.pow(2, 16))
              throw Error("invalid current backpressure value [" + e + "]");
            var t = e - 1;
            if (t < 0)
              throw new this._private_$16.RuntimeError(
                "backpressure counter underflow",
              );
            return this.setBackpressure(t);
          }),
          (n.hasBackpressure = function () {
            return this._private_$3 > 0;
          }),
          (n.waitForBackpressure = function () {
            var e = this;
            return this.hasBackpressure()
              ? (this.addBackpressureWaiter(),
                new Promise(function (t) {
                  var n = !0,
                    r = e.registerHandler({
                      event: "backpressure-change",
                      fn: function (a) {
                        a !== 0 ||
                          !n ||
                          ((n = !1),
                          e.removeHandler({
                            event: "backpressure-change",
                            handlerID: r,
                          }),
                          e.removeBackpressureWaiter(),
                          t(null));
                      },
                    });
                }))
              : Promise.resolve(null);
          }),
          (n.registerHandler = function (n) {
            var e = n.event,
              r = n.fn;
            if (!e) throw Error("missing handler event");
            if (!r) throw Error("missing handler fn");
            if (!t.EVENT_HANDLER_EVENTS.includes(e))
              throw Error("unrecognized event handler [" + e + "]");
            var o = this._private_$54++;
            return (this._private_$31.push({ id: o, fn: r, event: e }), o);
          }),
          (n.removeHandler = function (t) {
            var e = t.event,
              n = t.handlerID;
            this._private_$31 = this._private_$31.filter(function (t) {
              return t.event !== e || t.id !== n;
            });
          }),
          (n.getBackpressureWaiters = function () {
            return this._private_$4;
          }),
          (n.addBackpressureWaiter = function () {
            this._private_$4++;
          }),
          (n.removeBackpressureWaiter = function () {
            if ((this._private_$4--, this._private_$4 < 0))
              throw Error(
                "unexepctedly negative number of backpressure waiters",
              );
          }),
          (n.isExclusivelyLocked = function () {
            return this._private_$4f !== null;
          }),
          (n.exclusivelyLockedBy = function (t) {
            return this._private_$4f === t;
          }),
          (n.exclusiveLock = function (t) {
            if (t == null)
              throw Error("exclusive lock requires the acquiring task id");
            if (this._private_$4f !== null)
              throw Error(
                "component [" +
                  this._private_$15 +
                  "] exclusive lock held by task [" +
                  this._private_$4f +
                  "], requested by [" +
                  t +
                  "]",
              );
            this._private_$4f = t;
          }),
          (n.acquireExclusiveLock = function (t) {
            var e = this;
            if (t == null)
              throw Error("exclusive lock requires the acquiring task id");
            if (this._private_$4f === null) {
              this._private_$4f = t;
              return;
            }
            if (this._private_$4f === t)
              throw Error(
                "task [" +
                  t +
                  "] already holds the lock for component [" +
                  this._private_$15 +
                  "]",
              );
            return new Promise(function (n) {
              e._private_$50.push({ taskID: t, resolve: n });
            });
          }),
          (n.numWaitingToEnter = function () {
            return this._private_$56;
          }),
          (n.addWaitingToEnter = function () {
            this._private_$56++;
          }),
          (n.removeWaitingToEnter = function () {
            if (this._private_$56 === 0)
              throw Error(
                "unexpectedly negative number of tasks waiting to enter",
              );
            this._private_$56--;
          }),
          (n.hasEnteringTask = function () {
            return this._private_$21 !== null;
          }),
          (n.entrySlotBusy = function (t) {
            return this._private_$21 !== null
              ? !0
              : this._private_$23 !== null
                ? this._private_$23 !== t
                : this._private_$24.length > 0;
          }),
          (n.waitForEntrySlot = function (t) {
            var e = this;
            return new Promise(function (n) {
              e._private_$24.push({ taskID: t, resolve: n });
            });
          }),
          (n.passEntrySlot = function (t) {
            return this._private_$23 !== t
              ? !1
              : ((this._private_$23 = null),
                this._private_handOffEntrySlot(),
                !0);
          }),
          (n._private_handOffEntrySlot = function () {
            if (!(this._private_$21 !== null || this._private_$23 !== null)) {
              var e = this._private_$24.shift();
              if (!e) {
                this._private_$8b.size > 0 && this.runTickLoop();
                return;
              }
              ((this._private_$23 = e.taskID), e.resolve());
            }
          }),
          (n.abandonEntrySlotWaiters = function () {
            this._private_$23 = null;
            for (var e of this._private_$24.splice(0)) e.resolve();
          }),
          (n.beginEntry = function (t) {
            if (this._private_$21 !== null)
              throw Error(
                "task [" +
                  t +
                  "] cannot enter component [" +
                  this._private_$15 +
                  "] while task [" +
                  this._private_$21 +
                  "] is entering",
              );
            (this._private_$23 === t && (this._private_$23 = null),
              (this._private_$21 = t));
          }),
          (n.endEntry = function (t) {
            return this._private_$21 !== t
              ? !1
              : ((this._private_$21 = null),
                this._private_handOffEntrySlot(),
                !0);
          }),
          (n.abandonLockWaiters = function () {
            var e = this._private_$50.splice(0);
            for (var t of e) t.resolve();
          }),
          (n.cancelExclusiveLockWaiter = function (t) {
            var e = this._private_$50.findIndex(function (e) {
              return e.taskID === t;
            });
            if (e === -1) return !1;
            var n = this._private_$50.splice(e, 1),
              r = n[0];
            return (r.resolve(), !0);
          }),
          (n.exclusiveRelease = function (t) {
            if (this._private_$4f !== t) return !1;
            this._private_$4f = null;
            var e = this._private_$57;
            if (e != null && e.callbacks.length) {
              for (; e.next < e.callbacks.length; ) {
                var n = e.next++,
                  r = e.callbacks[n];
                e.callbacks[n] = void 0;
                try {
                  r();
                } catch (e) {
                  throw e;
                }
              }
              ((e.callbacks.length = 0), (e.next = 0));
            }
            return (this._private_scheduleLockHandoff(), !0);
          }),
          (n._private_scheduleLockHandoff = function () {
            var e = this;
            this._private_$4e ||
              this._private_$50.length === 0 ||
              ((this._private_$4e = !0),
              queueMicrotask(function () {
                if (((e._private_$4e = !1), e._private_$4f === null)) {
                  var t = e._private_$50.shift();
                  t && ((e._private_$4f = t.taskID), t.resolve());
                }
              }));
          }),
          (n.onNextExclusiveRelease = function (t) {
            var e;
            ((e = this._private_$57) != null
              ? e
              : (this._private_$57 = { callbacks: [], next: 0 })
            ).callbacks.push(t);
          }),
          (n.waitForExclusiveRelease = async function () {
            for (var e = this; this.isExclusivelyLocked(); )
              await new Promise(function (t) {
                return e.onNextExclusiveRelease(t);
              });
          }),
          (n._private_getSuspendedTaskMeta = function (t) {
            var e,
              n = this,
              r = []
                .concat(Array.from(this._private_$8b.values()))
                .filter(function (e) {
                  return e.thread.taskID() === t;
                });
            return (e = r.find(function (e) {
              return e.cancellable && n.suspendedThreadReady(e.thread);
            })) != null
              ? e
              : r[0];
          }),
          (n.suspendTask = function (n) {
            var t = n.task,
              r = babelHelpers.objectWithoutPropertiesLoose(n, e);
            return (
              t.endInitialInvocationOnBlock(),
              this.suspendThread(
                babelHelpers.extends({ thread: t.defaultThread() }, r),
              )
            );
          }),
          (n.resumeTaskByID = function (t) {
            var e = this._private_getSuspendedTaskMeta(t);
            return e ? this.resumeThread(e.thread) : !1;
          }),
          (n.suspendedTaskReady = function (t) {
            var e = this._private_getSuspendedTaskMeta(t);
            return e ? this.suspendedThreadReady(e.thread) : !1;
          }),
          (n.suspendedTaskCancellable = function (t) {
            var e;
            return !!(
              (e = this._private_getSuspendedTaskMeta(t)) != null &&
              e.cancellable
            );
          }),
          (n.isTaskSuspended = function (t) {
            return !!this._private_getSuspendedTaskMeta(t);
          }),
          (n.suspendedTaskMetas = function* () {
            for (var e of this._private_$8b.values())
              yield babelHelpers.extends({}, e, { task: e.thread.task() });
          }),
          (n.noteUnresolvedExit = function (t) {
            (this._private_$96.add(t), Q(this._private_$16.deadlock));
          }),
          (n.unresolvedExitedTasks = function* () {
            for (var e of this._private_$96) {
              var t = e.getRootTask();
              t.isResolvedState() || t.isRejected()
                ? this._private_$96.delete(e)
                : yield e;
            }
          }),
          (n._private_removeSuspendedThreadMeta = function (t) {
            var e = this._private_$8b.get(t);
            return (this._private_$8b.delete(t), e);
          }),
          (n.suspendThread = function (t) {
            var e = this,
              n = t.thread,
              r = t.readyFn,
              o = t.cancellable,
              a = t.onResume,
              i = t.suspended,
              l = i === void 0 ? !1 : i,
              s = t.switching,
              c = s === void 0 ? !1 : s;
            if (n.componentIdx() !== this._private_$15)
              throw Error(
                "assert: thread component idx should match async state",
              );
            if (this._private_$8b.has(n))
              throw Error("thread [" + n.id() + "] already suspended");
            var d, m;
            if (a)
              m = function () {
                return a(!n.isCancelled() && !n.isRejected() && !e.isTrapped());
              };
            else {
              var p = u();
              ((d = p.promise),
                (m = function () {
                  return p.resolve(
                    !n.isCancelled() && !n.isRejected() && !e.isTrapped(),
                  );
                }));
            }
            return this._private_$16.storeTrap.stopped
              ? (this.markTrapped(this._private_$16.storeTrap.error), m(), d)
              : (this._private_$8b.set(n, {
                  thread: n,
                  cancellable: o,
                  readyFn: r,
                  resume: m,
                  suspended: l,
                }),
                n.notifyProgress(),
                this.runTickLoop(),
                Q(this._private_$16.deadlock),
                c || this.checkSyncCallBlocked(),
                d);
          }),
          (n.resumeThread = function (t) {
            var e = this._private_removeSuspendedThreadMeta(t);
            return e ? (e.resume(), !0) : !1;
          }),
          (n.markThreadReady = function (t) {
            var e = this._private_$8b.get(t);
            return !e || !e.suspended
              ? !1
              : ((e.suspended = !1),
                (e.readyFn = function () {
                  return !0;
                }),
                this.runTickLoop(),
                !0);
          }),
          (n.isThreadSuspended = function (t) {
            var e, n;
            return (e =
              (n = this._private_$8b.get(t)) == null ? void 0 : n.suspended) !=
              null
              ? e
              : !1;
          }),
          (n.isThreadReady = function (t) {
            var e = this._private_$8b.get(t);
            return !!e && !e.suspended && this.suspendedThreadReady(t);
          }),
          (n.suspendedThreadReady = function (t) {
            var e = this._private_$8b.get(t);
            if (!e) return !1;
            if (!e.readyFn)
              throw Error(
                "suspended thread [" +
                  t.id() +
                  "] is missing a readiness function",
              );
            if (this.isTrapped() || e.thread.isRejected()) return !0;
            if (!e.readyFn()) return !1;
            if (!e.thread.isImplicit()) return !0;
            var n = e.thread.task();
            return (
              !n.needsExclusiveLock() ||
              !this.isExclusivelyLocked() ||
              this.exclusivelyLockedBy(n.id())
            );
          }),
          (n.addPendingTaskStart = function () {
            this._private_$62++;
          }),
          (n.removePendingTaskStart = function () {
            this._private_$62--;
          }),
          (n.hasPendingSchedulerWork = function () {
            if (this._private_$62 > 0 || this._private_$4e) return !0;
            if (this._private_$8b.size === 0 || this._private_heldBySyncCall())
              return !1;
            for (var e of this._private_$8b.values())
              if (this.suspendedThreadReady(e.thread)) return !0;
            return !1;
          }),
          (n.hasSyncCallCandidate = function () {
            for (var e of this._private_$8b.keys())
              if (e.hasIndex() && this.suspendedThreadReady(e)) return !0;
            return !1;
          }),
          (n.hasRunningStackWithin = function (t) {
            if (this._private_$62 > 0 || this._private_$4e) return !0;
            for (var e = this.threads.data(), n = 2; n < e.length; n += 2) {
              var r = e[n];
              if (
                !(typeof r != "object" || !r) &&
                !(this._private_$8b.has(r) || !Z(r.task(), t))
              ) {
                var o = r.awaitedCallee();
                if (!(o !== null && !this._private_calleeLetsCallerRun(o)))
                  return !0;
              }
            }
            return !1;
          }),
          (n._private_calleeLetsCallerRun = function (t) {
            if (t.isResolvedState() || t.isRejected()) return !0;
            if (t.hasEntered()) return !1;
            for (var e of this._private_$16.deadlock.asyncState.values())
              if (e.componentIdx() === t.componentIdx())
                return !e.isTaskSuspended(t.id());
            return !0;
          }),
          (n.checkSyncCallBlocked = function () {
            return Y(this._private_$16.deadlock);
          }),
          (n.beginSyncCall = function (t) {
            this._private_$16.deadlock.storeAsyncState.syncCalls.push({
              componentIdx: this._private_$15,
              task: t,
            });
          }),
          (n.endSyncCall = function (t) {
            var e = this._private_$16.deadlock.storeAsyncState,
              n = e.syncCalls;
            if (n.length === 1 && n[0].task === t) n.pop();
            else {
              var r = n.findIndex(function (e) {
                return e.task === t;
              });
              if (r === -1) return;
              n.splice(r, 1);
            }
            for (
              var o = n.at(-1), a = e.heldResumptions, i = 0;
              i < a.length;
            ) {
              var l = a[i],
                s = l.task,
                u = l.resume;
              if (o !== void 0 && !Z(s, o)) {
                i++;
                continue;
              }
              (a.splice(i, 1), u());
            }
            for (var c of this._private_$16.deadlock.asyncState.values())
              c.hasPendingSchedulerWork() && c.runTickLoop();
          }),
          (n.resumeWhenNotHeld = function (t, n) {
            var e = this._private_$16.deadlock.storeAsyncState,
              r = e.syncCalls.at(-1);
            if (r === void 0 || t == null || Z(t, r)) {
              n();
              return;
            }
            e.heldResumptions.push({ task: t, resume: n });
          }),
          (n._private_heldBySyncCall = function () {
            var e = this._private_$16.deadlock.storeAsyncState.syncCalls.at(-1);
            return e !== void 0 && e.componentIdx !== this._private_$15;
          }),
          (n.stop = function () {
            var e;
            ((e = this._private_$92) == null || e.call(this),
              (this._private_$92 = null),
              ce.delete(this),
              this.abandonLockWaiters(),
              this.abandonEntrySlotWaiters());
            for (
              var t =
                  this._private_$16.deadlock.storeAsyncState.heldResumptions,
                n = 0;
              n < t.length;
            ) {
              if (t[n].task.componentIdx() !== this._private_$15) {
                n++;
                continue;
              }
              var r = t.splice(n, 1),
                o = r[0].resume;
              o();
            }
            for (var a of [].concat(Array.from(this._private_$8b.keys())))
              this.resumeThread(a);
          }),
          (n.runTickLoop = function () {
            var e = this;
            if (
              !(
                this._private_$16.storeTrap.stopped ||
                this._private_$92 !== null
              )
            ) {
              var t = function () {
                if ((ce.delete(e), e._private_$16.storeTrap.stopped)) {
                  e._private_$92 = null;
                  return;
                }
                var n = e.tick();
                if (e._private_$16.storeTrap.stopped || n === le) {
                  e._private_$92 = null;
                  return;
                }
                (n === ue && Q(e._private_$16.deadlock),
                  n === se
                    ? (e._private_$92 = M(t))
                    : ((e._private_$92 = me(t, 10)), ce.add(e)));
              };
              this._private_$92 = M(t);
            }
          }),
          (n.wakeIdleTickLoop = function () {
            !ce.delete(this) ||
              this._private_$92 === null ||
              (this._private_$92(),
              (this._private_$92 = null),
              this.runTickLoop());
          }),
          (n.tick = function () {
            var e = this._private_heldBySyncCall();
            for (var t of this._private_$8b) {
              var n = t[0],
                r = t[1];
              if (!r || !r.readyFn)
                throw Error(
                  "missing/invalid thread meta despite thread [" +
                    n.id() +
                    "] being present",
                );
              if (this.isTrapped() || r.thread.isRejected())
                return (this.resumeThread(n), se);
              if (!(e || !this.suspendedThreadReady(n)))
                return (this.resumeThread(n), se);
            }
            return this._private_$8b.size > 0 ? ue : le;
          }),
          (n.createWaitable = function (t) {
            var e = this._private_$16.Waitable;
            if (!e)
              throw TypeError(
                "this component state does not support waitables",
              );
            return new e({ target: t == null ? void 0 : t.target });
          }),
          babelHelpers.createClass(t, [
            {
              key: "mayLeave",
              get: function () {
                var e = this._private_$16.instanceFlags.get(this._private_$15);
                return e === void 0 ? this._private_$51 : e.value === 1;
              },
              set: function (t) {
                if (typeof t != "boolean")
                  throw TypeError("mayLeave must be a boolean");
                this._private_$51 = t;
                var e = this._private_$16.instanceFlags.get(this._private_$15);
                e !== void 0 && (e.value = +!!t);
              },
            },
          ])
        );
      })();
      return (
        (t.EVENT_HANDLER_EVENTS = ["backpressure-change"]),
        (t.TickResult = { DONE: le, RESUMED: se, IDLE: ue }),
        t
      );
    }
    var _e;
    function fe(e) {
      var t = _e != null ? _e : (_e = pe()),
        n = (function (t) {
          function n(n) {
            return t.call(this, e, n) || this;
          }
          return (babelHelpers.inheritsLoose(n, t), n);
        })(t);
      return N(n, {
        EVENT_HANDLER_EVENTS: {
          value: [].concat(Array.from(t.EVENT_HANDLER_EVENTS)),
          enumerable: !0,
        },
        TickResult: {
          value: babelHelpers.extends({}, t.TickResult),
          enumerable: !0,
        },
      });
    }
    var ge = function (t, n, r) {
      var e;
      if (r instanceof t.RuntimeError) e = r;
      else {
        var o,
          a = /call stack|stack overflow|too much recursion/i.test(
            (o = r == null ? void 0 : r.message) != null ? o : "",
          )
            ? t.stackOverflow
            : t.uncaughtException;
        e = new t.RuntimeError(a, { cause: r });
      }
      return (ie(t.lookup, n).markTrapped(e), e);
    };
    function he(e, t, n) {
      if (t == null) throw Error("missing component idx");
      var r = e.tasks.get(t);
      if (!(r === void 0 || r.length === 0)) {
        var o = r[r.length - 1];
        if (n)
          return o.task.id() === n
            ? o
            : r.find(function (e) {
                return e.task.id() === n;
              });
        var a = e.registers[m(t)];
        if (a && a.taskID !== void 0) {
          var i =
            o.task.id() === a.taskID
              ? o
              : r.find(function (e) {
                  return e.task.id() === a.taskID;
                });
          if (i) return i;
        }
        var l = r[r.length - 1];
        if (!(!l || !l.task)) return l;
      }
    }
    function ye(e, t) {
      var n = t.componentIdx,
        r = t.isAsync,
        o = t.isManualAsync,
        a = t.preserveFutureResult,
        i = t.entryFnName,
        l = t.callbackFnName,
        s = t.getCallbackFn,
        u = t.stringEncoding,
        c = t.errHandling,
        d = t.getCalleeParamsFn,
        m = t.resultPtr,
        p = t.callingWasmExport,
        _ = t.indexOnEntry;
      if (n == null)
        throw Error(
          "missing/invalid component instance index while starting task",
        );
      var f = e.tasks.get(n),
        g = s ? s() : null,
        h = new e.AsyncTask({
          componentIdx: n,
          isAsync: r,
          isManualAsync: o,
          preserveFutureResult: a,
          entryFnName: i,
          callbackFn: g,
          callbackFnName: l,
          stringEncoding: u,
          getCalleeParamsFn: d,
          resultPtr: m,
          errHandling: c,
          callingWasmExport: p,
        }),
        y = h.addThread(new e.AsyncThread({ componentIdx: n, task: h }), {
          indexOnEntry: _,
        }),
        C = h.id(),
        b = { id: C, componentIdx: n, task: h };
      return (
        e.taskIds.push(C),
        e.componentIdxs.push(n),
        f ? f.push(b) : ((f = [b]), e.tasks.set(n, [b])),
        { task: h, taskID: C, thread: y, threadID: y.id() }
      );
    }
    function Ce(e, t, n, r) {
      if ((r === void 0 && (r = {}), t == null))
        throw Error(
          "missing/invalid component instance index while ending current task",
        );
      var o = e.tasks.get(t);
      if (!o || !Array.isArray(o))
        throw Error(
          "missing/invalid tasks for component instance while ending task",
        );
      if (o.length == 0)
        throw Error(
          "no current tasks for component instance [" +
            t +
            "] while ending task",
        );
      var a = o.length - 1,
        i =
          n === void 0 || o[a].id === n
            ? a
            : o.findIndex(function (e) {
                return e.id === n;
              });
      if (i !== -1) {
        var l = o[i];
        r.preserveTask ||
          (i === a ? o.pop() : o.splice(i, 1),
          e.checkIdle == null || e.checkIdle());
        var s = e.taskIds,
          u = e.componentIdxs;
        if (s.length > 0 && s[s.length - 1] === l.id) (s.pop(), u.pop());
        else {
          var c = s.lastIndexOf(l.id);
          c !== -1 && (s.splice(c, 1), u.splice(c, 1));
        }
        return l.task;
      }
    }
    var be = Math.pow(2, 32),
      ve = Math.pow(2, 28) - 1,
      Se = function (t, n, r) {
        var e = n[r * 2],
          o = s(t, n, r, e),
          a = o >= be;
        return { rep: a ? o - be : o, scope: e, own: a };
      },
      Re = l,
      Le = be,
      Ee = function () {
        return new Map();
      },
      ke = function () {
        return [];
      },
      Ie = function () {
        return { borrows: [] };
      },
      Te = function () {
        return { value: 0 };
      },
      De = function () {
        return new Map();
      },
      xe = function (t, n) {
        var e = t.get(n);
        return (
          e === void 0 &&
            ((e = {
              next: 1,
              free: [],
              alloc: function () {
                if (this.free.length > 0) return this.free.pop();
                if (this.next > ve)
                  throw new WebAssembly.RuntimeError("handle table full");
                return this.next++;
              },
              release: function (t) {
                this.free.push(t);
              },
            }),
            t.set(n, e)),
          e
        );
      },
      $e = function (t, n, r, o) {
        var e;
        (o === void 0 && (o = !0), (r >>>= 0), o && n._createdReps.add(r));
        var a = xe(t, (e = n._componentIdx) != null ? e : n).alloc();
        return ((n[a * 2] = 0), (n[a * 2 + 1] = r + be), a);
      },
      Pe = function (t, n, r, o) {
        var e;
        o === void 0 && (o = !1);
        var a = n[r * 2],
          i = s(t, n, r, a),
          u = i >= be,
          c = u ? i - be : i;
        if (o && !u)
          throw new t.RuntimeError("cannot lift a borrow handle as own");
        if (u && a !== 0)
          throw new t.RuntimeError(
            "cannot remove owned resource while borrowed",
          );
        var d = u ? void 0 : t.scopeTasks.get(a);
        return (
          (n[r * 2] = l),
          (n[r * 2 + 1] = 0),
          xe(t.indexSpaces, (e = n._componentIdx) != null ? e : n).release(r),
          d == null || d.removeBorrowedHandle(),
          { rep: c, scope: a, own: u }
        );
      },
      Ne = function (t, n) {
        var e = n.componentIdx,
          r = n.dtor,
          o = n.rep;
        if (!t.storeTrap.stopped) {
          var a = ye(t.creation, {
              componentIdx: e,
              isAsync: !1,
              callingWasmExport: !0,
              entryFnName: "<resource-drop>",
            }),
            i = a.task,
            l = a.threadID;
          return (
            i.enterSync(),
            h(t.registers, {
              taskID: i.id(),
              threadID: l,
              componentIdx: e,
              fn: function () {
                try {
                  var e = r(o);
                  return (i.resolve([]), i.exit(), e);
                } catch (e) {
                  throw (
                    i.isResolvedState() || (i.setErrored(e), i.reject(e)),
                    i.isExited() || i.exit({ skipExclusiveLockCheck: !0 }),
                    e
                  );
                }
              },
            })
          );
        }
      },
      Me = function (t) {
        return typeof t == "number" && t === (t << 24) >> 24;
      },
      we = function (t) {
        return typeof t == "number" && t === (t & 255);
      },
      Ae = function (t) {
        return typeof t == "number" && t === (t << 16) >> 16;
      },
      Fe = function (t) {
        return typeof t == "number" && t === (t & 65535);
      },
      Oe = function (t) {
        return typeof t == "number" && t === (t | 0);
      },
      Be = function (t) {
        return typeof t == "number" && t === t >>> 0;
      },
      We = function (t) {
        return typeof t == "bigint" && t === BigInt.asIntN(64, t);
      },
      qe = function (t) {
        return typeof t == "bigint" && t === BigInt.asUintN(64, t);
      };
    function Ue(e, t) {
      throw TypeError("invalid " + e + " value [" + t + "]");
    }
    var Ve = function (t, n) {
        return (t.strict && !Be(n) && Ue("u32", n), n >>> 0);
      },
      He = function (t, n) {
        var e = BigInt(n);
        return (t.strict && !We(e) && Ue("s64", e), BigInt.asIntN(64, e));
      },
      Ge = function (t, n) {
        var e = BigInt(n);
        return (t.strict && !qe(e) && Ue("u64", e), BigInt.asUintN(64, e));
      },
      ze = function (t, n) {
        switch (t) {
          case "bool":
            return n === 0 || n === 1;
          case "s8":
            return Me(n);
          case "u8":
            return we(n);
          case "s16":
            return Ae(n);
          case "u16":
            return Fe(n);
          case "s32":
            return Oe(n);
          case "u32":
            return Be(n);
          case "s64":
            return We(n);
          case "u64":
            return qe(n);
          case "f32":
          case "f64":
            return typeof n == "number";
          default:
            return !1;
        }
      },
      je = function (t, n) {
        return (ze(t, n) || Ue(t, n), !0);
      };
    function Ke(e, t, n, r) {
      if (!(t === -1 || n == null || n === 0)) {
        var o = ie(e.lookup, t).threads.get(n);
        if (!(!o || (r !== void 0 && o.taskID() !== r)))
          return {
            id: n,
            componentIdx: t,
            taskID: o.taskID(),
            task: o.task(),
            thread: o,
          };
      }
    }
    var Qe = function () {},
      Xe = function () {
        return { view: new DataView(new ArrayBuffer(0)) };
      },
      Ye = function (t, n) {
        return t.view.buffer === n.buffer
          ? t.view
          : (t.view = new DataView(n.buffer));
      },
      Je = function (t) {
        return function () {
          for (var e = arguments.length, n = new Array(e), r = 0; r < e; r++)
            n[r] = arguments[r];
          var o = t.apply(this, n),
            a = function (t, n) {
              for (;;) {
                var e = o[t](n),
                  r = e.value,
                  i = e.done;
                if (i) return r;
                if (
                  r === null ||
                  (typeof r != "object" && typeof r != "function") ||
                  typeof r.then != "function"
                ) {
                  ((t = "next"), (n = r));
                  continue;
                }
                return Promise.resolve(r).then(
                  function (e) {
                    return a("next", e);
                  },
                  function (e) {
                    return a("throw", e);
                  },
                );
              }
            };
          return a("next", void 0);
        };
      },
      Ze = /[^\x00-\x7f]/;
    function et(e) {
      if (typeof e != "string")
        throw TypeError("expected a string, received [" + typeof e + "]");
      return e;
    }
    function tt(e) {
      if (e.length >= 256 && !Ze.test(e)) return e.length;
      for (var t = 0, n = 0; n < e.length; n++) {
        var r = e.charCodeAt(n);
        r < 128
          ? (t += 1)
          : r < 2048
            ? (t += 2)
            : r >= 55296 &&
                r <= 56319 &&
                n + 1 < e.length &&
                (e.charCodeAt(n + 1) & 64512) == 56320
              ? ((t += 4), n++)
              : (t += 3);
      }
      return t;
    }
    var nt = function () {
        return new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 });
      },
      rt = function () {
        return new TextDecoder("utf-16", { fatal: !0, ignoreBOM: !0 });
      },
      ot = function () {
        return new TextEncoder();
      },
      at = function () {
        return {
          littleEndian: new Uint8Array(new Uint16Array([1]).buffer)[0] === 1,
        };
      };
    function it(e, t, n, r) {
      for (
        var o = t.length, a = new Uint16Array(r.buffer, n, o), i = 0;
        i < o;
        i++
      ) {
        var l = t.charCodeAt(i);
        ((l & 63488) == 55296 &&
          (l < 56320 && i + 1 < o && (t.charCodeAt(i + 1) & 64512) == 56320
            ? ((a[i++] = l), (l = t.charCodeAt(i)))
            : (l = 65533)),
          (a[i] = l));
      }
      if (!e.littleEndian)
        for (var s = 0; s < o; s++) a[s] = ((a[s] & 255) << 8) | (a[s] >>> 8);
      return { ptr: n, len: o };
    }
    function lt(e, t, n, r, o, a) {
      a === void 0 && (a = !1);
      var i = new Uint8Array(o.buffer, n, r);
      if (a && r <= 32 && r === t.length) {
        for (var l = 0; l < r; l++) i[l] = t.charCodeAt(l);
        return { ptr: n, len: r };
      }
      var s = e.encodeInto(t, i),
        u = s.read,
        c = s.written;
      return (
        (u !== t.length || c !== r) && st(t, u, i, c),
        { ptr: n, len: r }
      );
    }
    function st(e, t, n, r) {
      var o = "failed to encode whole string";
      if (
        t >>> 0 !== t ||
        t > e.length ||
        r >>> 0 !== r ||
        r > n.length ||
        (t > 0 &&
          (e.charCodeAt(t - 1) & 64512) == 55296 &&
          (e.charCodeAt(t) & 64512) == 56320)
      )
        throw Error(o);
      for (var a = t; a < e.length; a++) {
        var i = e.charCodeAt(a),
          l = 3;
        if (i < 128) l = 1;
        else if (i < 2048) l = 2;
        else if ((i & 63488) == 55296) {
          var s = e.charCodeAt(a + 1);
          i < 56320 && (s & 64512) == 56320
            ? ((i = 65536 + ((i - 55296) << 10) + (s - 56320)), (l = 4), a++)
            : (i = 65533);
        }
        if (r + l > n.length) throw Error(o);
        if (l === 1) {
          n[r++] = i;
          continue;
        }
        (l === 2
          ? (n[r++] = 192 | (i >> 6))
          : l === 3
            ? (n[r++] = 224 | (i >> 12))
            : ((n[r++] = 240 | (i >> 18)), (n[r++] = 128 | ((i >> 12) & 63))),
          l > 2 && (n[r++] = 128 | ((i >> 6) & 63)),
          (n[r++] = 128 | (i & 63)));
      }
      if (r !== n.length) throw Error(o);
    }
    var ut = function (t, n, r, o) {
        var e = et(n);
        return it(t, e, r(0, 0, 2, e.length * 2), o);
      },
      ct = function (t, n, r, o, a) {
        a === void 0 && (a = !1);
        var e = et(n);
        if (e.length === 0) return { ptr: 1, len: 0 };
        var i = tt(e);
        return lt(t, e, r(0, 0, 1, i), i, o, a);
      },
      dt = async function (t, n, r, o) {
        var e = et(n);
        if (e.length === 0) return { ptr: 1, len: 0 };
        var a = tt(e);
        return lt(t, e, await r(0, 0, 1, a), a, o);
      },
      mt = function (t, n, r, o) {
        if (((r >>>= 0), (o >>>= 0), r % 2 != 0))
          throw RangeError("unaligned compact UTF-16 string");
        if (o & 2147483648)
          return t.decode(new Uint8Array(n.buffer, r, (o & 2147483647) * 2));
        for (
          var e = new Uint8Array(n.buffer, r, o), a = "", i = 0;
          i < e.length;
          i += 32768
        )
          a += String.fromCharCode.apply(String, e.subarray(i, i + 32768));
        return a;
      },
      pt = function (t, n, r, o) {
        if (typeof n != "string") throw TypeError("expected a string");
        if (n.length >= 2147483648)
          throw RangeError("compact UTF-16 string is too long");
        for (var e = 0; e < n.length; e++)
          if (n.charCodeAt(e) > 255) {
            var a = ut(t, n, r, o);
            return babelHelpers.extends({}, a, {
              len: (a.len | 2147483648) >>> 0,
            });
          }
        var i = r(0, 0, 2, n.length) >>> 0;
        if (i % 2 != 0) throw RangeError("unaligned compact UTF-16 allocation");
        for (
          var l = new Uint8Array(o.buffer, i, n.length), s = 0;
          s < n.length;
          s++
        )
          l[s] = n.charCodeAt(s);
        return { ptr: i, len: n.length };
      },
      _t = Math.pow(2, 28) - 1;
    function ft() {
      var e = (function () {
        function e(e, t, n) {
          var r;
          ((this._private_$18 = [0, null]),
            (this._private_$7f = 0),
            (this._private_$82 = null),
            (this._private_$16 = e),
            (this._private_$87 = t),
            (this.target = n == null ? void 0 : n.target),
            (this._private_$82 =
              (r = n == null ? void 0 : n.space) != null ? r : null));
        }
        var t = e.prototype;
        return (
          (t.data = function () {
            return this._private_$18;
          }),
          (t._private_slot = function (t) {
            if (!Number.isInteger(t) || t <= 0 || t > _t) return -1;
            var e = t * 2;
            return e < this._private_$18.length ? e : -1;
          }),
          (t.insert = function (t) {
            if (this._private_$82 !== null) {
              var e = this._private_$82.alloc();
              return (
                (this._private_$18[e * 2] = t),
                (this._private_$18[e * 2 + 1] = null),
                (this._private_$7f += 1),
                e
              );
            }
            var n = this._private_$18[0];
            if (n === 0) {
              var r = this._private_$18.length >> 1;
              if (r > _t)
                throw new this._private_$16.RuntimeError("handle table full");
              return (
                this._private_$18.push(t),
                this._private_$18.push(null),
                (this._private_$7f += 1),
                r
              );
            }
            var o = n * 2;
            if (this._private_$18[o] !== this._private_$87.free)
              throw Error(
                "corrupt rep table freelist: head does not point at a freed slot",
              );
            return (
              (this._private_$18[0] = this._private_$18[o + 1]),
              (this._private_$18[o] = t),
              (this._private_$18[o + 1] = null),
              (this._private_$7f += 1),
              n
            );
          }),
          (t.get = function (t) {
            if (t === 0)
              throw new this._private_$16.RuntimeError(
                "invalid resource rep during get, (cannot be 0)",
              );
            var e = this._private_slot(t);
            if (!(e < 0)) {
              var n = this._private_$18[e];
              if (n !== this._private_$87.free) return n;
            }
          }),
          (t.contains = function (t) {
            if (t === 0)
              throw new this._private_$16.RuntimeError(
                "invalid resource rep during contains, (cannot be 0)",
              );
            var e = this._private_slot(t);
            if (e < 0) return !1;
            var n = this._private_$18[e];
            return n !== this._private_$87.free && !!n;
          }),
          (t.remove = function (t) {
            if (t === 0)
              throw new this._private_$16.RuntimeError(
                "invalid resource rep during remove, (cannot be 0)",
              );
            var e = this._private_slot(t);
            if (e < 0)
              throw new this._private_$16.RuntimeError(
                "unknown handle index " + (t >>> 0),
              );
            if (this._private_$82 !== null) {
              var n = this._private_$18[e];
              if (n === void 0 || n === this._private_$87.free)
                throw new this._private_$16.RuntimeError(
                  "unknown handle index " + (t >>> 0),
                );
              return (
                (this._private_$18[e] = this._private_$87.free),
                (this._private_$18[e + 1] = null),
                --this._private_$7f,
                this._private_$82.release(t),
                n
              );
            }
            var r = this._private_$18[e];
            if (r === this._private_$87.free)
              throw new this._private_$16.RuntimeError(
                "double removal of rep [" + (t >>> 0) + "] (already freed)",
              );
            return (
              (this._private_$18[e] = this._private_$87.free),
              (this._private_$18[e + 1] = this._private_$18[0]),
              (this._private_$18[0] = t),
              --this._private_$7f,
              r
            );
          }),
          (t.size = function () {
            return this._private_$7f;
          }),
          (t.clear = function () {
            if (this._private_$82)
              for (var e = 1; e < this._private_$18.length / 2; e++)
                this._private_$18[e * 2 + 1] === null &&
                  this._private_$18[e * 2] !== this._private_$87.free &&
                  this._private_$82.release(e);
            ((this._private_$7f = 0), (this._private_$18 = [0, null]));
          }),
          e
        );
      })();
      return e;
    }
    var gt;
    function ht(e) {
      var t = gt != null ? gt : (gt = ft()),
        n = { free: Symbol("RepTable.free") },
        r = (function (t) {
          function r(r) {
            return t.call(this, e, n, r) || this;
          }
          return (babelHelpers.inheritsLoose(r, t), r);
        })(t);
      return N(r, { FREE: { value: n.free, enumerable: !0 } });
    }
    function yt(e, t, n, r, o) {
      if (!(!t || o.isNone)) {
        if (n % o.align32 !== 0)
          throw new e.RuntimeError("buffer pointer not aligned");
        if (n + r * o.size32 > t.buffer.byteLength)
          throw new e.RuntimeError("buffer pointer out of bounds of memory");
      }
    }
    function Ct() {
      var e = (function () {
        function e(t, n, r) {
          if (
            ((this.processed = 0),
            (this._private_$38 = null),
            (this._private_$37 = 0),
            (this._private_$3d = 0),
            (this._private_$3a = !0),
            (this._private_$16 = t),
            (this._private_$87 = n),
            r.capacity > e.MAX_LENGTH)
          )
            throw Error(
              "buffer size [" + r.capacity + "] greater than max length",
            );
          if (r.componentIdx === void 0)
            throw TypeError("missing/invalid component idx");
          if (r.capacity === void 0)
            throw TypeError("missing/invalid capacity");
          if (!r.elemMeta || typeof r.elemMeta.align32 != "number")
            throw TypeError("missing/invalid element metadata");
          if (!r.memory && r.start === void 0 && r.data === void 0)
            throw TypeError(
              "either memory and start ptr or data must be provided for managed buffers",
            );
          if (r.memory && r.start == null)
            throw TypeError(
              "missing/invalid start ptr, depsite memory being present",
            );
          if (
            (yt(t, r.memory, r.start, r.capacity, r.elemMeta),
            (this._private_$15 = r.componentIdx),
            (this._private_$52 = r.memory),
            (this._private_$83 = r.start),
            (this._private_ptr = this._private_$83),
            (this.capacity = r.capacity),
            (this._private_$1e = r.elemMeta),
            r.data !== void 0 && !Array.isArray(r.data))
          )
            throw TypeError("host-only data must be an array");
          ((this._private_$3e = r.data), (this.target = r.target));
        }
        e.constructedIn = function (t, n) {
          return (
            typeof t == "object" &&
            !!t &&
            "_private_$87" in t &&
            t._private_$87 === n
          );
        };
        var t = e.prototype;
        return (
          (t.setTarget = function (t) {
            this.target = t;
          }),
          (t.remaining = function () {
            return this.capacity - this.processed;
          }),
          (t.componentIdx = function () {
            return this._private_$15;
          }),
          (t.getElemMeta = function () {
            return this._private_$1e;
          }),
          (t.isHostOwned = function () {
            return !this._private_$52;
          }),
          (t.copyTo = function (n, r) {
            if (
              n === this ||
              !e.constructedIn(n, this._private_$87) ||
              this._private_$1e.payloadTypeName !== "U8" ||
              n._private_$1e.payloadTypeName !== "U8" ||
              (!this._private_$52 && !this._private_$38) ||
              (!n._private_$52 &&
                !n._private_$38 &&
                n._private_$3e.length !== 0)
            )
              return !1;
            if (
              !Number.isInteger(r) ||
              r < 0 ||
              r > this.remaining() ||
              r > n.remaining()
            )
              throw RangeError("byte copy exceeds remaining buffer capacity");
            var t = this._private_$52
              ? new Uint8Array(this._private_$52.buffer, this._private_ptr, r)
              : this._private_$38.subarray(
                  this._private_$3d,
                  this._private_$3d + r,
                );
            if (t.length !== r)
              throw RangeError("byte copy exceeds available host data");
            if (n._private_$52)
              (new Uint8Array(n._private_$52.buffer, n._private_ptr, r).set(t),
                (n._private_ptr += r));
            else {
              var o = n._private_$37 + r;
              if (!n._private_$38 || n._private_$38.length < o) {
                var a,
                  i,
                  l = new Uint8Array(
                    Math.min(
                      n.capacity,
                      Math.max(
                        o,
                        ((a =
                          (i = n._private_$38) == null ? void 0 : i.length) !=
                        null
                          ? a
                          : 0) * 2,
                        64,
                      ),
                    ),
                  );
                (n._private_$38 &&
                  l.set(n._private_$38.subarray(0, n._private_$37)),
                  (n._private_$38 = l));
              }
              (n._private_$38.set(t, n._private_$37), (n._private_$37 = o));
            }
            return (
              this._private_$52
                ? (this._private_ptr += r)
                : (this._private_$3d += r),
              (this.processed += r),
              (n.processed += r),
              !0
            );
          }),
          (t.writeBytesFrom = function (t) {
            if (
              !this._private_$52 ||
              this._private_$1e.payloadTypeName !== "U8"
            )
              throw TypeError(
                "writeBytesFrom requires a guest-memory U8 buffer",
              );
            if (t.length > this.remaining())
              throw RangeError("byte write exceeds remaining buffer capacity");
            (new Uint8Array(
              this._private_$52.buffer,
              this._private_ptr,
              t.length,
            ).set(t),
              (this._private_ptr += t.length),
              (this.processed += t.length));
          }),
          (t.readBytes = function (t) {
            if (
              !(
                this._private_$1e.payloadTypeName !== "U8" ||
                (!this._private_$52 && !this._private_$38)
              )
            ) {
              if (!Number.isInteger(t) || t <= 0 || t > this.capacity)
                throw RangeError("invalid byte read count");
              var e;
              if (this._private_$52)
                ((e = new Uint8Array(
                  this._private_$52.buffer,
                  this._private_ptr,
                  t,
                ).slice()),
                  (this._private_ptr += t));
              else {
                if (this._private_$3d + t > this._private_$37)
                  throw RangeError("byte read exceeds available host data");
                ((e = this._private_$38.slice(
                  this._private_$3d,
                  this._private_$3d + t,
                )),
                  (this._private_$3d += t));
              }
              return ((this.processed += t), e);
            }
          }),
          (t.read = function (t, n) {
            var e = this;
            if ((n === void 0 && (n = {}), this._private_$38))
              return Array.from(this.readBytes(t));
            if (t === void 0 || t <= 0)
              throw TypeError("missing/invalid count [" + t + "]");
            var r = this.capacity;
            if (t > r)
              throw Error(
                "cannot read [" +
                  t +
                  "] elements from buffer with capacity [" +
                  r +
                  "]",
              );
            var o = [];
            if (this._private_$1e.isNone)
              o = [].concat(Array.from(Array(t))).map(function () {
                return null;
              });
            else if (this.isHostOwned())
              ((o = this._private_$3e.slice(
                this._private_$3d,
                this._private_$3d + t,
              )),
                this._private_$3a
                  ? ((this._private_$3e = this._private_$3e.slice(
                      this._private_$3d + t,
                    )),
                    (this._private_$3a = !1),
                    (this._private_$3d = 0))
                  : (this._private_$3e.fill(
                      void 0,
                      this._private_$3d,
                      this._private_$3d + t,
                    ),
                    (this._private_$3d += t),
                    this._private_$3d === this._private_$3e.length
                      ? ((this._private_$3e = []), (this._private_$3d = 0))
                      : this._private_$3d >= 1024 &&
                        this._private_$3d * 2 >= this._private_$3e.length &&
                        ((this._private_$3e = this._private_$3e.slice(
                          this._private_$3d,
                        )),
                        (this._private_$3d = 0))));
            else if (this._private_$1e.payloadTypeName === "U8")
              ((o = Array.from(
                new Uint8Array(this._private_$52.buffer, this._private_ptr, t),
              )),
                (this._private_ptr += t));
            else {
              var a = t,
                i = this._private_ptr;
              if (this._private_$1e.stringEncoding === void 0)
                throw Error("string encoding unknown during read");
              var l = x({
                storagePtr: i,
                memory: this._private_$52,
                componentIdx: this._private_$15,
                stringEncoding: this._private_$1e.stringEncoding,
                liftResource: n.transferResources
                  ? function (t, n) {
                      var r = Pe(
                          e._private_$16,
                          e._private_$16.tables[n],
                          t,
                          !0,
                        ),
                        o = r.rep;
                      return { rep: o };
                    }
                  : void 0,
              });
              if (a < 0) throw Error("unexpectedly invalid count");
              for (; a > 0; ) {
                var s = this._private_$1e.liftFn(l),
                  u = s[0];
                (o.push(u), --a);
              }
              this._private_ptr = l.storagePtr;
            }
            return ((this.processed += t), o);
          }),
          (t.write = function (t, n) {
            var e = this;
            if ((n === void 0 && (n = {}), !Array.isArray(t)))
              throw TypeError("values input to write() must be an array");
            var r = this.remaining();
            if (t.length > r)
              throw Error(
                "cannot write [" +
                  t.length +
                  "] elements to managed buffer with remaining capacity [" +
                  r +
                  "]",
              );
            if (this._private_$1e.isNone) {
              if (
                !t.every(function (e) {
                  return e === null;
                })
              )
                throw Error(
                  "non-null values in write() to unit managed buffer",
                );
            } else if (this.isHostOwned()) {
              (this._private_$38 &&
                ((this._private_$3e = Array.from(
                  this._private_$38.subarray(
                    this._private_$3d,
                    this._private_$37,
                  ),
                )),
                (this._private_$38 = null),
                (this._private_$37 = 0),
                (this._private_$3d = 0),
                (this._private_$3a = !1)),
                this._private_$3a &&
                  ((this._private_$3e = this._private_$3e.slice(
                    this._private_$3d,
                  )),
                  (this._private_$3d = 0),
                  (this._private_$3a = !1)));
              for (var o of t) this._private_$3e.push(o);
            } else if (this._private_$1e.payloadTypeName === "U8")
              (new Uint8Array(
                this._private_$52.buffer,
                this._private_ptr,
                t.length,
              ).set(t),
                (this._private_ptr += t.length));
            else {
              var a,
                i,
                l = this._private_ptr;
              if (this._private_$1e.stringEncoding === void 0)
                throw Error("string encoding unknown during write");
              var s = x({
                memory: this._private_$52,
                storagePtr: l,
                componentIdx: this._private_$15,
                stringEncoding: this._private_$1e.stringEncoding,
                realloc:
                  (a = (i = this._private_$1e).getReallocFn) == null
                    ? void 0
                    : a.call(i),
                getReallocFn: this._private_$1e.getReallocFn,
                lowerResource: n.transferResources
                  ? function (t, n) {
                      var r = e._private_$16.tables[n];
                      return (
                        r ||
                          ((r = [Re, 0]),
                          (r._createdReps = new Set()),
                          (e._private_$16.tables[n] = r)),
                        $e(e._private_$16.indexSpaces, r, t.rep)
                      );
                    }
                  : void 0,
              });
              for (var u of t) ((s.vals = [u]), this._private_$1e.lowerFn(s));
              this._private_ptr = s.storagePtr;
            }
            this.processed += t.length;
          }),
          e
        );
      })();
      return ((e.MAX_LENGTH = Math.pow(2, 28) - 1), e);
    }
    var bt;
    function vt(e) {
      var t = bt != null ? bt : (bt = Ct()),
        n = {},
        r = (function (t) {
          function r(r) {
            return t.call(this, e, n, r) || this;
          }
          return (babelHelpers.inheritsLoose(r, t), r);
        })(t);
      return N(r, {
        MAX_LENGTH: { value: t.MAX_LENGTH, enumerable: !0 },
        validateGuestBuffer: {
          value: function (n, r, o, a) {
            return yt(e, n, r, o, a);
          },
        },
      });
    }
    function St() {
      var e = (function () {
        function e(e) {
          ((this._private_$6 = new Map()),
            (this._private_$5 = new Map()),
            (this._private_$0 = e));
        }
        var t = e.prototype;
        return (
          (t.getNextBufferID = function (t) {
            var e = this._private_$5.get(t);
            if (e === void 0)
              return (this._private_$5.set(t, BigInt(1)), BigInt(1));
            var n = e + BigInt(1);
            return (this._private_$5.set(t, n), n);
          }),
          (t.getBuffer = function (t, n) {
            var e;
            return (e = this._private_$6.get(t)) == null ? void 0 : e.get(n);
          }),
          (t.createBuffer = function (t) {
            if (!t || typeof t != "object")
              throw TypeError("missing/invalid argument object");
            if (t.start === void 0 && t.data === void 0)
              throw TypeError(
                "either a starting pointer or initial values must be provided",
              );
            if (t.start !== void 0 && t.componentIdx === void 0)
              throw TypeError("missing/invalid component idx");
            if (t.count === void 0)
              throw TypeError("missing/invalid obj count");
            if (!t.elemMeta)
              throw TypeError(
                "missing/invalid element metadata for use with managed buffer",
              );
            var e = t.componentIdx,
              n = this.getNextBufferID(e),
              r = new this._private_$0({
                componentIdx: e,
                memory: t.memory,
                start: t.start,
                capacity: t.count,
                elemMeta: t.elemMeta,
                data: t.data,
                target: t.target,
              });
            return { id: n, buffer: r };
          }),
          (t.deleteBuffer = function (t, n) {
            var e;
            return (e = this._private_$6.get(t)) == null ? void 0 : e.delete(n);
          }),
          e
        );
      })();
      return e;
    }
    var Rt;
    function Lt(e) {
      var t = Rt != null ? Rt : (Rt = St()),
        n = (function (t) {
          function n() {
            return t.call(this, e) || this;
          }
          return (babelHelpers.inheritsLoose(n, t), n);
        })(t);
      return n;
    }
    function Et(e, t, n, r) {
      (r === void 0 && (r = {}),
        !(e.copyTo != null && e.copyTo(t, n)) && t.write(e.read(n, r), r));
    }
    var kt = function (t) {
        return t;
      },
      It = function (t) {
        return t.RuntimeError;
      },
      Tt = function (t) {
        if (!t)
          throw Error("builtin stream class [ReadableStream] is not available");
        return t;
      },
      Dt = function (t) {
        return new t();
      },
      xt = function () {
        return Symbol.for("cabiDispose");
      },
      $t = function () {
        return Symbol("handle");
      },
      Pt = function () {
        return Symbol.for("cabiRep");
      },
      Nt = function () {
        return (
          (typeof Symbol == "function" ? Symbol.dispose : "@@dispose") ||
          Symbol.for("dispose")
        );
      },
      Mt = function () {
        return typeof Symbol == "function"
          ? Symbol.asyncIterator
          : "@@asyncIterator";
      },
      wt = function () {
        return typeof Symbol == "function" ? Symbol.iterator : "@@iterator";
      },
      At = function () {
        return new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;
      },
      Ft = function () {
        return Object.prototype.hasOwnProperty;
      },
      Ot = function () {
        return {
          NONE: 0,
          SUBTASK: 1,
          STREAM_READ: 2,
          STREAM_WRITE: 3,
          FUTURE_READ: 4,
          FUTURE_WRITE: 5,
          TASK_CANCELLED: 6,
        };
      },
      Bt = function () {
        return new Map();
      },
      Wt = function () {
        return {};
      },
      qt = function (t) {
        var e;
        return {
          node: !!(
            t &&
            (e = globalThis.process) != null &&
            (e = e.versions) != null &&
            e.node
          ),
          fs: void 0,
        };
      },
      Ut = function () {
        return Math.random() > 0.5;
      },
      Vt = async function () {
        throw new Error("getCoreModule callback is required");
      },
      Ht = function (t, n) {
        if (n && t.call(n, "payload")) return n.payload;
        if (n instanceof Error) throw n;
        return n;
      },
      Gt = function (t) {
        return typeof FinalizationRegistry > "u"
          ? { unregister: function () {} }
          : new FinalizationRegistry(t);
      },
      zt = function (t, n, r) {
        if (!r) {
          if (n === null || (typeof n != "object" && typeof n != "function"))
            return;
          var e = n;
          if (
            typeof (typeof Symbol == "function"
              ? Symbol.asyncDispose
              : "@@asyncDispose") == "symbol" &&
            typeof e[
              typeof Symbol == "function"
                ? Symbol.asyncDispose
                : "@@asyncDispose"
            ] == "function"
          )
            r =
              e[
                typeof Symbol == "function"
                  ? Symbol.asyncDispose
                  : "@@asyncDispose"
              ];
          else if (typeof e[t] == "function") r = e[t];
          else return;
        }
        var o = r,
          a = function (t) {
            return console.error(
              "[jco] error while disposing discarded host value",
              t,
            );
          };
        queueMicrotask(function () {
          try {
            var e = o.call(n);
            e && typeof e.then == "function" && e.then(void 0, a);
          } catch (e) {
            a(e);
          }
        });
      },
      jt = function (t, n) {
        var e = n != null ? n : {},
          r = e.componentIdx,
          o = e.memory,
          a = e.memoryIdx;
        if (r === void 0) throw TypeError("missing component idx");
        if (o === void 0 && a === void 0)
          throw TypeError("missing both memory & memory idx");
        var i = t.get(r);
        (i || ((i = {}), t.set(r, i)),
          (i[String(a)] = { memory: o, memoryIdx: a, componentIdx: r }));
      };
    function Kt(e, t) {
      var n,
        r = t != null ? t : {},
        o = r.componentIdx;
      if (t.componentIdx === void 0) throw TypeError("missing component idx");
      var a = e.get(o);
      return a
        ? t.memoryIdx === void 0
          ? Object.values(a)
          : (n = a[t.memoryIdx]) == null
            ? void 0
            : n.memory
        : [];
    }
    var Qt = function (t, n, r, o, a, i, l) {
      (o === void 0 && (o = !1),
        a === void 0 && (a = !1),
        i === void 0 && (i = !0),
        l === void 0 && (l = !1));
      var e = t.registers,
        s = t.RuntimeError;
      return function () {
        var d, m;
        ne(t.mayLeave, n);
        var p = (d = e[n]) != null ? d : null,
          _ = p
            ? Ke(t.threadLookup, p.componentIdx, p.threadID, p.taskID)
            : null,
          f = _
            ? (m = _.task.mayBlock()) != null
              ? m
              : (t.mayBlock === !1 ? void 0 : t.mayBlock.value) !== 0
            : !1;
        if (!p && !f && !l)
          throw new s("cannot block a synchronous task before returning");
        for (var g = arguments.length, h = new Array(g), y = 0; y < g; y++)
          h[y] = arguments[y];
        if (o || !f) {
          var C;
          try {
            C = r.apply(null, h);
          } catch (r) {
            throw ((e[n] = p), a || (e.current = p), oe(t.traps, n, r, i));
          }
          if (((e[n] = p), a || (e.current = p), c(C)))
            throw (
              Promise.resolve(C).catch(Qe),
              new s("cannot block a synchronous task before returning")
            );
          return C;
        }
        var b;
        try {
          b = r.apply(null, h);
        } catch (r) {
          throw ((e[n] = p), a || (e.current = p), oe(t.traps, n, r, i));
        }
        var v = ie(t.states, n);
        l && c(b) && (_ == null || _.task.endInitialInvocationOnBlock());
        var S = (async function () {
            return b;
          })(),
          R = u(),
          L = function (o) {
            return Xt(e, function () {
              ((e[n] = p), a || (e.current = p));
              try {
                R.resolve(o());
              } catch (e) {
                R.reject(oe(t.traps, n, e, i));
              }
              return R.promise;
            });
          },
          E = function (t) {
            v.resumeWhenNotHeld(_ == null ? void 0 : _.task, function () {
              return L(t);
            });
          };
        return (
          S.then(
            function (e) {
              return E(function () {
                return (v.throwIfInterrupted(), e);
              });
            },
            function (e) {
              return E(function () {
                throw e;
              });
            },
          ),
          R.promise
        );
      };
    };
    function Xt(e, t) {
      var n;
      e.resumed = ((n = e.resumed) != null ? n : Promise.resolve()).then(
        function () {
          return t().then(Qe, Qe);
        },
      );
    }
    function Yt(e, t, n, r) {
      return new e.Instance(t, { "": { fast: n, slow: new e.Suspending(r) } })
        .exports.run;
    }
    var Jt = function (t, n, r) {
        return Yt(
          t.WebAssembly,
          t.modules._conditionalSuspending1I32ToI32,
          n,
          r,
        );
      },
      Zt = function (t, n, r) {
        return Yt(
          t.WebAssembly,
          t.modules._conditionalSuspending2I32ToI32,
          n,
          r,
        );
      },
      en = function (t) {
        return !!t && typeof t.then == "function";
      };
    function tn(e) {
      var t = e.memory,
        n = e.ptr,
        r = e.event;
      if (!t) throw Error("unexpectedly missing memory");
      if (n == null) throw Error("unexpectedly missing pointer");
      if (!r) throw Error("event object missing");
      if (r.code === void 0) throw Error("invalid event object, missing code");
      if (r.payload0 === void 0)
        throw Error("invalid event object, missing payload0");
      if (r.payload1 === void 0)
        throw Error("invalid event object, missing payload1");
      var o = new DataView(t.buffer);
      return (
        o.setUint32(n >>> 0, r.payload0, !0),
        o.setUint32((n >>> 0) + 4, r.payload1, !0),
        r.code
      );
    }
    var nn =
      "waitable cannot be used synchronously while added to a waitable set";
    function rn(e, t) {
      return (
        e.setSyncWaiter(!0),
        t.finally(function () {
          return e.setSyncWaiter(!1);
        })
      );
    }
    function on() {
      var e = (function () {
        function e(e) {
          ((this._private_$60 = null),
            (this._private_$99 = null),
            (this._private_$33 = !1),
            (this._private_idx = null));
          var t = e.componentIdx;
          ((this._private_$15 = t),
            (this.target = e.target),
            this._private_resetPromise());
        }
        var t = e.prototype;
        return (
          (t.componentIdx = function () {
            return this._private_$15;
          }),
          (t.isInSet = function () {
            return this._private_$99 !== null;
          }),
          (t.hasSyncWaiter = function () {
            return this._private_$33;
          }),
          (t.setSyncWaiter = function (t) {
            this._private_$33 = t;
          }),
          (t.idx = function () {
            return this._private_idx;
          }),
          (t.setIdx = function (t) {
            if (t === 0) throw Error("waitable idx cannot be zero");
            this._private_idx = t;
          }),
          (t.setTarget = function (t) {
            this.target = t;
          }),
          (t._private_resetPromise = function () {
            var e = u(),
              t = e.promise,
              n = e.resolve,
              r = e.reject;
            ((this._private_$67 = t),
              (this._private_$71 = n),
              (this._private_$6b = r));
          }),
          (t.resolve = function () {
            this._private_$71();
          }),
          (t.reject = function (t) {
            this._private_$6b(t);
          }),
          (t.promise = function () {
            return this._private_$67;
          }),
          (t.hasPendingEvent = function () {
            return this._private_$60 !== null;
          }),
          (t.setPendingEvent = function (t) {
            ((this._private_$60 = t), de());
          }),
          (t.getPendingEvent = function () {
            if (this._private_$60 === null) return null;
            var e = this._private_$60;
            this._private_$60 = null;
            var t = e();
            return (this._private_resetPromise(), t);
          }),
          (t.join = function (t) {
            if (t === void 0)
              throw TypeError("waitable set must be not be undefined");
            (this._private_$99 && this._private_$99.removeWaitable(this),
              (this._private_$99 = t),
              t && t.addWaitable(this));
          }),
          (t.drop = function () {
            this.join(null);
          }),
          (t.waitForPendingEvent = async function (t) {
            var e = this,
              n = t.cstate;
            if (!n) throw TypeError("missing component state");
            if (this._private_$99 !== null || this._private_$33)
              throw Error("waitable is already in a set/has a sync waiter");
            this._private_$33 = !0;
            try {
              await n.waitUntil({
                cancellable: !1,
                readyFn: function () {
                  return e.hasPendingEvent();
                },
              });
            } finally {
              this._private_$33 = !1;
            }
          }),
          e
        );
      })();
      return e;
    }
    var an;
    function ln() {
      var e = an != null ? an : (an = on()),
        t = (function (e) {
          function t() {
            return e.apply(this, arguments) || this;
          }
          return (babelHelpers.inheritsLoose(t, e), t);
        })(e);
      return t;
    }
    function sn() {
      var e = (function () {
        function e(e, t) {
          if (
            ((this._private_$9a = []),
            (this._private_$9b = 0),
            (this._private_$1 = e),
            t === void 0)
          )
            throw TypeError("missing/invalid component idx");
          ((this._private_$15 = t),
            (this.target =
              "component [" + this._private_$15 + "] waitable set"));
        }
        var t = e.prototype;
        return (
          (t.componentIdx = function () {
            return this._private_$15;
          }),
          (t.numWaitables = function () {
            return this._private_$9a.length;
          }),
          (t.numWaiting = function () {
            return this._private_$9b;
          }),
          (t.incrementNumWaiting = function (t) {
            this._private_$9b += t != null ? t : 1;
          }),
          (t.decrementNumWaiting = function (t) {
            this._private_$9b -= t != null ? t : 1;
          }),
          (t.targets = function () {
            return this._private_$9a.map(function (e) {
              return e.target;
            });
          }),
          (t.setTarget = function (t) {
            this.target = t;
          }),
          (t.shuffleWaitables = function () {
            this._private_$9a = this._private_$9a
              .map(function (e) {
                return { value: e, sort: Math.random() };
              })
              .sort(function (e, t) {
                return e.sort - t.sort;
              })
              .map(function (e) {
                var t = e.value;
                return t;
              });
          }),
          (t.removeWaitable = function (t) {
            if (
              this._private_$9a.find(function (e) {
                return e === t;
              })
            )
              return (
                (this._private_$9a = this._private_$9a.filter(function (e) {
                  return e !== t;
                })),
                t
              );
          }),
          (t.addWaitable = function (t) {
            (this.removeWaitable(t), this._private_$9a.push(t));
          }),
          (t.hasPendingEvent = function () {
            return this._private_$9a.some(function (e) {
              return e.hasPendingEvent();
            });
          }),
          (t.getPendingEvent = function () {
            for (var e of this._private_$9a)
              if (e.hasPendingEvent()) return e.getPendingEvent();
            throw Error("no waitables had a pending event");
          }),
          (t._private_eventAfterWait = function (t) {
            return t
              ? this.getPendingEvent()
              : {
                  code: this._private_$1.TASK_CANCELLED,
                  payload0: 0,
                  payload1: 0,
                };
          }),
          (t.tryWait = function (t) {
            var e = t.readyFn,
              n = t.task,
              r = t.cancellable;
            if (n.deliverPendingCancel({ cancellable: r }))
              return this._private_eventAfterWait(!1);
            var o = this.hasPendingEvent();
            return e() && o ? this.getPendingEvent() : null;
          }),
          (t.waitUntil = function (t) {
            var e = this,
              n = this.tryWait(t);
            if (n !== null) return n;
            var r = t.readyFn,
              o = t.task,
              a = t.cancellable,
              i = function () {
                return r() && e.hasPendingEvent();
              };
            return (
              this.incrementNumWaiting(),
              o.suspendUntil({ readyFn: i, cancellable: a }).then(
                function (t) {
                  if (!t && o.isErrored())
                    throw (e.decrementNumWaiting(), o.isErrored());
                  var n = e._private_eventAfterWait(t);
                  return (e.decrementNumWaiting(), n);
                },
                function (t) {
                  throw (e.decrementNumWaiting(), t);
                },
              )
            );
          }),
          (t.waitUntilCallback = function (t, n) {
            var e = this,
              r = this.tryWait(t);
            if (r !== null) {
              n(r);
              return;
            }
            var o = t.readyFn,
              a = t.task,
              i = t.cancellable;
            (this.incrementNumWaiting(),
              a.suspendUntilCallback(
                {
                  readyFn: function () {
                    return o() && e.hasPendingEvent();
                  },
                  cancellable: i,
                },
                function (t) {
                  var r = e._private_eventAfterWait(t);
                  (e.decrementNumWaiting(), n(r));
                },
              ));
          }),
          e
        );
      })();
      return e;
    }
    var un;
    function cn(e) {
      var t = un != null ? un : (un = sn()),
        n = (function (t) {
          function n(n) {
            return t.call(this, e, n) || this;
          }
          return (babelHelpers.inheritsLoose(n, t), n);
        })(t);
      return n;
    }
    function dn(e, t) {
      var n = e.WaitableSet,
        r = ie(e.lookup, t);
      if (!r) throw Error("missing async state for component idx [" + t + "]");
      var o = new n(t),
        a = r.handles.insert(o);
      if (typeof a != "number")
        throw Error("invalid/missing waitable set rep [" + a + "]");
      return a;
    }
    function mn(e, t, n, r, o) {
      o === void 0 && (o = !1);
      var a = e.RuntimeError,
        i = e.WaitableSet,
        l = t.componentIdx,
        s = t.memoryIdx,
        u = t.getMemoryFn,
        c = he(e.taskLookup, l);
      if (!c) throw Error("invalid/missing async task meta");
      var d = c.task;
      if (!d) throw Error("invalid/missing async task");
      if (d.componentIdx() !== l)
        throw Error(
          "task component [" +
            d.componentIdx() +
            "] !== executing component [" +
            l +
            "]",
        );
      var m = u(),
        p = ie(e.lookup, l).handles.get(n);
      if (!(p instanceof i))
        throw new a(
          "non-waitable set returned from component state handles @ [" +
            (n >>> 0) +
            "]",
        );
      var _ = function (t) {
          return tn({
            memory: m,
            ptr: r,
            event: t,
            componentIdx: l,
            task: d,
            memoryIdx: s,
          });
        },
        f = {
          readyFn: function () {
            return !0;
          },
          task: d,
          cancellable: !1,
        },
        g = o ? p.tryWait(f) : p.waitUntil(f);
      return g === null ? -1 : en(g) ? g.then(_) : _(g);
    }
    function pn(e, t, n, r) {
      var o = e.RuntimeError,
        a = e.WaitableSet,
        i = e.events,
        l = t.componentIdx,
        s = t.memoryIdx,
        u = t.getMemoryFn,
        c = he(e.taskLookup, l);
      if (!c) throw Error("invalid/missing current task meta");
      if (c.componentIdx !== l)
        throw Error(
          "task component idx [" +
            c.componentIdx +
            "] != component instance ID [" +
            l +
            "]",
        );
      var d = c.task;
      if (!d) throw Error("invalid/missing async task in task meta");
      if (d.componentIdx() !== l)
        throw Error(
          "task component idx [" +
            d.componentIdx() +
            "] does not match generated [" +
            l +
            "]",
        );
      var m = ie(e.lookup, d.componentIdx()),
        p = n === 0 ? void 0 : m.handles.get(n);
      if (!(p instanceof a)) throw new o("unknown handle index " + (n >>> 0));
      var _;
      return (
        (_ = p.hasPendingEvent()
          ? p.getPendingEvent()
          : { code: i.NONE, payload0: 0, payload1: 0 }),
        tn({
          event: _,
          ptr: r,
          memory: u(),
          componentIdx: l,
          task: d,
          memoryIdx: s,
        })
      );
    }
    function _n(e, t, n) {
      var r = he(e.taskLookup, t);
      if (!r) throw Error("invalid/missing async task");
      if (r.componentIdx !== t)
        throw Error(
          "task component idx [" +
            r.componentIdx +
            "] != component instance ID [" +
            t +
            "]",
        );
      var o = ie(e.lookup, t);
      if (!o.mayLeave)
        throw new e.RuntimeError(
          "component instance is not marked as may leave, cannot drop waitable set",
        );
      fn(e, { state: o, waitableSetRep: n });
    }
    function fn(e, t) {
      var n = e.RuntimeError,
        r = e.WaitableSet,
        o = t.state,
        a = t.waitableSetRep;
      if (!o) throw TypeError("missing component state");
      var i = o.handles.get(a);
      if (!(i instanceof r))
        throw new n(
          "cannot remove waitable set: no set present with rep [" +
            (a >>> 0) +
            "]",
        );
      if (i.hasPendingEvent())
        throw new n(
          "waitable set cannot be removed with pending items remaining",
        );
      if (i.numWaitables() > 0)
        throw new n("waitable set still contains waitables");
      if (i.numWaiting() > 0)
        throw new n("cannot drop waitable set with waiters");
      o.handles.remove(a);
    }
    function gn(e, t, n, r) {
      var o = e.RuntimeError,
        a = e.Waitable,
        i = e.WaitableSet,
        l = ie(e.lookup, t);
      if (!l)
        throw Error(
          "invalid/missing async state for component instance [" + t + "]",
        );
      if (!l.mayLeave)
        throw new o(
          "component instance is not marked as may leave, cannot join waitable",
        );
      var s = l.handles.get(n);
      if (!s)
        throw new o(
          "missing waitable obj (rep [" +
            (n >>> 0) +
            "]), component idx [" +
            t +
            "])",
        );
      var u = s.getWaitable ? s.getWaitable() : s;
      if (!(u instanceof a)) throw new o("handle does not name a waitable");
      if (u.hasSyncWaiter()) throw new o(nn);
      var c = r === 0 ? null : l.handles.get(r);
      if (r !== 0 && !(c instanceof i))
        throw new o(
          "missing waitable set [" +
            (r >>> 0) +
            "] in component idx [" +
            t +
            "]",
        );
      u.join(c != null ? c : null);
    }
    var hn = 4294967295,
      yn = function () {
        return new Map();
      },
      Cn = function () {
        return [];
      },
      bn = function () {
        return [];
      },
      vn = function (t) {
        if (t === !1) return !1;
        var e = t.Global;
        if (!e)
          throw TypeError("async task registers require WebAssembly.Global");
        return new e({ value: "i32", mutable: !0 }, 0);
      };
    function Sn(e, t) {
      if (!(!t || t.componentIdx === -1 || !t.threadID)) {
        var n = ie(e.lookup, t.componentIdx),
          r = n.threads,
          o = r.get(t.threadID);
        return o && o.taskID() === t.taskID ? o : void 0;
      }
    }
    function Rn(e, t) {
      var n = e.storage;
      if (n !== t) {
        for (var r = 0; r < 2; r++)
          (n !== void 0 && (n[r] = e.slots[r].value),
            t !== void 0 && (e.slots[r].value = t[r]));
        ((e.storage = t), (e.loaded.value = t === void 0 ? 0 : 1));
      }
    }
    function Ln(e, t) {
      var n = e.registers;
      if (n.freshContextSlots !== void 0) {
        Rn(t, void 0);
        return;
      }
      var r = Sn(e, n[t.componentIdx]);
      t.followsExecutingTask = r === void 0;
      var o = r != null ? r : Sn(e, n.current);
      Rn(
        t,
        (o == null ? void 0 : o.componentIdx()) === t.componentIdx
          ? o.storage
          : void 0,
      );
    }
    function En(e) {
      var t = e.contextSlots;
      if (t !== void 0) for (var n of t.components) Ln(t.context, n);
    }
    function kn(e, t, n, r) {
      r === void 0 && (r = !1);
      var o = e.registers;
      return function () {
        var a = ie(e.lookup, t),
          i = a.mayLeave;
        if (((a.mayLeave = !1), r)) {
          var l,
            s = [0, 0];
          o.freshContextSlots = s;
          var u =
            (l = o.contextSlots) == null
              ? void 0
              : l.components.find(function (e) {
                  return e.componentIdx === t;
                });
          u !== void 0 && Rn(u, s);
        }
        try {
          return n.apply(void 0, arguments);
        } finally {
          (r && (o.freshContextSlots = void 0), (a.mayLeave = i));
        }
      };
    }
    var In = [],
      Tn = "initial",
      Dn = "cancel-pending",
      xn = "cancel-delivered",
      $n = "resolved";
    function Pn() {
      var e = (function () {
        function e(e, t, n) {
          var r,
            o,
            a,
            i,
            l = this;
          if (
            ((this._private_$c = !0),
            (this._private_$4d = !1),
            (this._private_$59 = null),
            (this._private_$66 = null),
            (this._private_$13 = !1),
            (this._private_$12 = !1),
            (this._private_$6d = !1),
            (this._private_$53 = null),
            (this._private_$52 = null),
            (this._private_$4c = void 0),
            (this._private_$8 = null),
            (this._private_$9 = null),
            (this._private_$63 = null),
            (this._private_$2d = null),
            (this._private_$a = null),
            (this._private_$36 = !1),
            (this._private_$2a = !1),
            (this._private_$8c = !1),
            (this._private_$7c = null),
            (this._private_$7d = null),
            (this._private_$5b = null),
            (this._private_$7b = null),
            (this._private_$75 = 0),
            (this._private_$76 = null),
            (this._private_$77 = !1),
            (this._private_$8a = null),
            (this._private_$20 = !1),
            (this._private_$28 = !1),
            (this._private_$26 = null),
            (this.cancelled = !1),
            (this.cancelRequested = !1),
            (this.alwaysTaskReturn = !1),
            (this.returnCalls = 0),
            (this.tmpRetI64HighBits = 0),
            (this._private_$16 = e),
            (this._private_$87 = t),
            (this._private_id = ++t.id),
            (this._private_$78 = ++this._private_$16.scopeCounter.value),
            (r = t.scopeTasks) == null || r.set(this._private_$78, this),
            (n == null ? void 0 : n.componentIdx) === void 0)
          )
            throw TypeError("missing component id during task creation");
          if (
            ((this._private_$15 = n.componentIdx),
            (this._private_$85 = Tn),
            (this._private_$44 = (o = n.isAsync) != null ? o : !1),
            (this._private_$46 = (a = n.isManualAsync) != null ? a : !1),
            (this._private_$65 = (i = n.preserveFutureResult) != null ? i : !1),
            (this._private_$22 = n.entryFnName),
            (this._private_$c = n.callingWasmExport !== !1),
            this._private_$44 || this._private_$46)
          ) {
            var s;
            (this._private_ensureCompletionPromise(),
              ((s = this._private_$59) != null
                ? s
                : (this._private_$59 = [])
              ).push(function (e) {
                l._private_$5b === null &&
                  ((l._private_$14 = e), (l._private_$12 = !0));
              }));
          }
          (n.callbackFn && (this._private_$8 = n.callbackFn),
            n.callbackFnName && (this._private_$9 = n.callbackFnName),
            n.getCalleeParamsFn && (this._private_$2d = n.getCalleeParamsFn),
            n.parentSubtask && (this._private_$5b = n.parentSubtask),
            n.errHandling && (this._private_$25 = n.errHandling),
            n.stringEncoding && (this._private_$7d = n.stringEncoding));
        }
        var t = e.prototype;
        return (
          (t.taskState = function () {
            return this._private_$85;
          }),
          (t.id = function () {
            return this._private_id;
          }),
          (t.componentIdx = function () {
            return this._private_$15;
          }),
          (t.entryFnName = function () {
            return this._private_$22;
          }),
          (t.resourceScopeId = function () {
            return this._private_$78;
          }),
          (t.addBorrowedHandle = function () {
            if (this._private_$77)
              throw Error("cannot add a borrow to an exited resource scope");
            this._private_$75++;
          }),
          (t.removeBorrowedHandle = function () {
            if (this._private_$75 === 0)
              throw Error("resource borrow count underflow");
            this._private_$75--;
          }),
          (t.addResourceLender = function (t, n) {
            var e;
            if (this._private_$77)
              throw Error("cannot add a lender to an exited resource scope");
            ((e = this._private_$76) != null
              ? e
              : (this._private_$76 = [])
            ).push({ table: t, handle: n });
          }),
          (t.validateResourceBorrowScope = function () {
            var e;
            if (!this._private_$77) {
              if (this._private_$16.storeTrap.stopped) {
                var t;
                ((this._private_$76 = null),
                  (this._private_$77 = !0),
                  (t = this._private_$87.scopeTasks) == null ||
                    t.delete(this._private_$78));
                return;
              }
              if (this._private_$75 !== 0)
                throw new this._private_$16.RuntimeError(
                  "borrow handles still remain at the end of the call",
                );
              for (var n of (r = this._private_$76) != null ? r : In) {
                var r,
                  o = n.table,
                  a = n.handle,
                  i = a * 2,
                  l = o[i];
                if (!Number.isInteger(l) || l <= 0 || l >= Math.pow(2, 30))
                  throw Error("invalid resource lender state at scope exit");
                o[i] = l - 1;
              }
              ((this._private_$76 = null),
                (this._private_$77 = !0),
                (e = this._private_$87.scopeTasks) == null ||
                  e.delete(this._private_$78));
            }
          }),
          (t._private_ensureCompletionPromise = function () {
            if (this._private_$11 === void 0) {
              var e = u(),
                t = e.promise,
                n = e.resolve,
                r = e.reject;
              ((this._private_$11 = t),
                (this._private_$72 = n),
                (this._private_$6c = r),
                t.then(Qe, Qe));
            }
            return this._private_$11;
          }),
          (t._private_settleCompletionPromise = function () {
            if (!(this._private_$13 || !this._private_$12)) {
              ((this._private_$13 = !0),
                this._private_ensureCompletionPromise());
              var e = this._private_$72,
                t = this._private_$6c;
              this._private_$26 === null
                ? this._private_$6d
                  ? t(this._private_$14)
                  : this._private_$65 &&
                      this._private_$16.FutureValue &&
                      this._private_$14 instanceof this._private_$16.FutureValue
                    ? this._private_$14.resolveAsValue(e)
                    : e(this._private_$14)
                : t(this._private_$26);
            }
          }),
          (t.completionPromise = function () {
            return this._private_ensureCompletionPromise();
          }),
          (t.settleCompletion = function () {
            this._private_settleCompletionPromise();
          }),
          (t.exitPromise = function () {
            if (this._private_$27 === void 0)
              if (this._private_$28) this._private_$27 = Promise.resolve();
              else {
                var e = u(),
                  t = e.promise,
                  n = e.resolve;
                ((this._private_$27 = t), (this._private_$73 = n));
              }
            return this._private_$27;
          }),
          (t.waitForProgress = function () {
            var e,
              t = u(),
              n = t.promise,
              r = t.resolve;
            return (
              ((e = this._private_$66) != null
                ? e
                : (this._private_$66 = [])
              ).push(r),
              n
            );
          }),
          (t.notifyProgress = function () {
            var e = this._private_$66;
            if (e !== null) {
              this._private_$66 = null;
              for (var t of e) t();
            }
          }),
          (t.isAsync = function () {
            return this._private_$44;
          }),
          (t.isManualAsync = function () {
            return this._private_$46;
          }),
          (t.isSync = function () {
            return !this.isAsync();
          }),
          (t.getErrHandling = function () {
            return this._private_$25;
          }),
          (t.hasCallback = function () {
            return this._private_$8 !== null;
          }),
          (t.getReturnMemoryIdx = function () {
            return this._private_$53;
          }),
          (t.setReturnMemoryIdx = function (t) {
            t !== null && (this._private_$53 = t);
          }),
          (t.getReturnMemory = function () {
            return this._private_$52;
          }),
          (t.getReturnStringEncoding = function () {
            return this._private_$7d;
          }),
          (t.getLiftMemory = function () {
            return this._private_$4c;
          }),
          (t.setLiftMemory = function (t) {
            this._private_$4c = t;
          }),
          (t.setReturnMemory = function (t) {
            t !== null && (this._private_$52 = t);
          }),
          (t.setReturnLowerFns = function (t) {
            this._private_$7b = t;
          }),
          (t.getReturnLowerFns = function () {
            return this._private_$7b;
          }),
          (t.setCalleeIsAsync = function (t) {
            if (typeof t != "boolean")
              throw TypeError("callee async state must be a boolean");
            this._private_$a = t;
          }),
          (t.setParentSubtask = function (t) {
            if (
              !(
                !t ||
                !this._private_$16.AsyncSubtask ||
                !(t instanceof this._private_$16.AsyncSubtask)
              )
            ) {
              if (this._private_$5b)
                throw Error("parent subtask can only be set once");
              this._private_$5b = t;
            }
          }),
          (t.getParentSubtask = function () {
            return this._private_$5b;
          }),
          (t.getRootTask = function () {
            for (var e = this.getParentSubtask(), t = this; e; )
              ((t = e.getParentTask()), (e = t.getParentSubtask()));
            return t;
          }),
          (t.setPostReturnFn = function (t) {
            if (t) {
              if (this._private_$63)
                throw Error("postReturn fn can only be set once");
              this._private_$63 = t;
            }
          }),
          (t.setCallbackFn = function (t, n) {
            if (t) {
              if (this._private_$8)
                throw Error("callback fn can only be set once");
              ((this._private_$8 = t), (this._private_$9 = n));
            }
          }),
          (t.getCallbackFnName = function () {
            if (this._private_$9) return this._private_$9;
          }),
          (t.runCallbackFn = function () {
            for (
              var e = this, t = arguments.length, n = new Array(t), r = 0;
              r < t;
              r++
            )
              n[r] = arguments[r];
            if (!this._private_$8)
              throw Error("no callback function has been set for task");
            return this._private_$8._jcoMaySuspend === !1
              ? h(this._private_$16.registers, {
                  taskID: this._private_id,
                  threadID: this.defaultThread().id(),
                  componentIdx: this._private_$15,
                  fn: function () {
                    return e._private_$8.apply(null, n);
                  },
                })
              : y(this._private_$16.registers, {
                  taskID: this._private_id,
                  threadID: this.defaultThread().id(),
                  componentIdx: this._private_$15,
                  fn: function () {
                    return e._private_$8.apply(null, n);
                  },
                });
          }),
          (t.getCalleeParams = function () {
            if (!this._private_$2d)
              throw Error("missing/invalid getCalleeParamsFn");
            return this._private_$2d();
          }),
          (t.mayBlock = function () {
            return (
              this.isAsync() ||
              this.isManualAsync() ||
              this.isResolvedState() ||
              this._private_$2a
            );
          }),
          (t.setFuncTypeIsAsync = function (t) {
            this._private_$2a = t;
          }),
          (t.beginSyncCall = function () {
            this._private_$8c ||
              this._private_$2a ||
              this._private_$15 === -1 ||
              this.isResolvedState() ||
              ((this._private_$8c = !0),
              ie(this._private_$16.lookup, this._private_$15).beginSyncCall(
                this,
              ));
          }),
          (t._private_beginGuestSyncCall = function () {
            this._private_$c && this.beginSyncCall();
          }),
          (t._private_endSyncCall = function () {
            this._private_$8c &&
              ((this._private_$8c = !1),
              ie(this._private_$16.lookup, this._private_$15).endSyncCall(
                this,
              ));
          }),
          (t.setReturnResultTypeIdx = function (t) {
            this._private_$7c = t;
          }),
          (t.returnResultTypeIdx = function () {
            return this._private_$7c;
          }),
          (t.mayEnter = function (t) {
            var e = ie(this._private_$16.lookup, this._private_$15);
            return !(
              e.hasBackpressure() ||
              !e.callingSyncImport() ||
              !Reflect.get(e, "callingSyncExport") ||
              t.isAsync
            );
          }),
          (t.enterSync = function () {
            if (this.needsExclusiveLock()) {
              var e = ie(this._private_$16.lookup, this._private_$15);
              e.isExclusivelyLocked()
                ? (this._private_$4d = !0)
                : e.exclusiveLock(this._private_id);
            }
            return (
              this._private_indexImplicitThread(),
              this._private_beginGuestSyncCall(),
              !0
            );
          }),
          (t.tryEnter = function () {
            if (this._private_$20)
              throw Error(
                "task with ID [" +
                  this._private_id +
                  "] should not be entered twice",
              );
            if (this.deliverPendingCancel({ cancellable: !0 }))
              return (this.cancel(), !1);
            var e = ie(this._private_$16.lookup, this._private_$15);
            return this._private_isAsyncEntry()
              ? e.numWaitingToEnter() > 0 || !this._private_mayEnter(e)
                ? null
                : (this.needsExclusiveLock() &&
                    e.exclusiveLock(this._private_id),
                  this.deliverPendingCancel({ cancellable: !0 })
                    ? (e.exclusiveRelease(this._private_id), this.cancel(), !1)
                    : ((this._private_$20 = !0),
                      this._private_indexImplicitThread(),
                      this._private_beginGuestSyncCall(),
                      !0))
              : ((this._private_$20 = !0),
                this._private_indexImplicitThread(),
                this._private_beginGuestSyncCall(),
                !0);
          }),
          (t.enter = async function (t) {
            if (t != null && t.isHost) return this.enterHost();
            if (this._private_$20)
              throw Error(
                "task with ID [" +
                  this._private_id +
                  "] should not be entered twice",
              );
            if (this.deliverPendingCancel({ cancellable: !0 }))
              return (this.cancel(), !1);
            var e = ie(this._private_$16.lookup, this._private_$15);
            if (!this._private_isAsyncEntry())
              return (
                (this._private_$20 = !0),
                this._private_indexImplicitThread(),
                this._private_beginGuestSyncCall(),
                this._private_$20
              );
            var n = !1;
            try {
              return ((n = await this._private_enterImplicitThread(e)), n);
            } finally {
              n || this.endInitialInvocation();
            }
          }),
          (t.endInitialInvocation = function () {
            this._private_$36 &&
              ((this._private_$36 = !1),
              ie(this._private_$16.lookup, this._private_$15).endEntry(
                this._private_id,
              ));
          }),
          (t.endFirstSlice = function () {
            this.endInitialInvocation();
          }),
          (t.endInitialInvocationOnBlock = function () {
            for (var e = this; ; ) {
              e.endInitialInvocation();
              var t = e.getParentSubtask();
              if (!t || t.isAsync) return;
              e = t.getParentTask();
            }
          }),
          (t._private_isAsyncEntry = function () {
            return (
              this._private_$15 !== -1 && this._private_$c && this._private_$2a
            );
          }),
          (t._private_mayEnter = function (t) {
            return t.entrySlotBusy(this._private_id) || t.hasBackpressure()
              ? !1
              : !this.needsExclusiveLock() || !t.isExclusivelyLocked();
          }),
          (t._private_enterImplicitThread = async function (t) {
            t.numWaitingToEnter() === 0 &&
              t.entrySlotBusy(this._private_id) &&
              (await t.waitForEntrySlot(this._private_id));
            try {
              return await this._private_enterImplicitThreadAfterSlotWait(t);
            } finally {
              t.passEntrySlot(this._private_id);
            }
          }),
          (t._private_enterImplicitThreadAfterSlotWait = async function (t) {
            var e = this;
            if (this.isResolvedState() || this.isCancelled()) return !1;
            var n = !0;
            if (t.numWaitingToEnter() > 0 || !this._private_mayEnter(t)) {
              (t.passEntrySlot(this._private_id), t.addWaitingToEnter());
              try {
                do
                  n = await this.waitUntil({
                    readyFn: function () {
                      return e._private_mayEnter(t);
                    },
                    cancellable: !0,
                  });
                while (
                  n &&
                  !this.isResolvedState() &&
                  !this.isCancelled() &&
                  !this._private_mayEnter(t)
                );
              } finally {
                t.removeWaitingToEnter();
              }
              if (this.isResolvedState() || this.isCancelled()) return !1;
              if (!n && this._private_$85 === xn) return (this.cancel(), !1);
            }
            try {
              t.throwIfInterrupted();
            } catch (e) {
              return (this.setErrored(e), !1);
            }
            return n
              ? this.deliverPendingCancel({ cancellable: !0 })
                ? (this.cancel(), !1)
                : (this.needsExclusiveLock() &&
                    t.exclusiveLock(this._private_id),
                  t.beginEntry(this._private_id),
                  (this._private_$36 = !0),
                  (this._private_$20 = !0),
                  this._private_indexImplicitThread(),
                  this._private_beginGuestSyncCall(),
                  this._private_$20)
              : !1;
          }),
          (t.isRunningState = function () {
            return this._private_$85 !== $n;
          }),
          (t.isResolvedState = function () {
            return this._private_$85 === $n;
          }),
          (t.isResolved = function () {
            return this._private_$85 === $n;
          }),
          (t.isExited = function () {
            return this._private_$28;
          }),
          (t.hasEntered = function () {
            return this._private_$20;
          }),
          (t.waitUntil = async function (t) {
            var e = t.readyFn,
              n = t.cancellable;
            return await this.suspendUntil({ readyFn: e, cancellable: n });
          }),
          (t.yieldUntil = async function (t) {
            var e = t.readyFn,
              n = t.cancellable;
            return {
              code: (await this.immediateSuspend({
                readyFn: e,
                cancellable: n,
              }))
                ? this._private_$16.events.NONE
                : this._private_$16.events.TASK_CANCELLED,
              payload0: 0,
              payload1: 0,
            };
          }),
          (t.suspendUntil = async function (t) {
            var e = t.cancellable,
              n = t.readyFn;
            return this.deliverPendingCancel({ cancellable: e })
              ? !1
              : await this.immediateSuspendUntil({
                  readyFn: n,
                  cancellable: e,
                });
          }),
          (t.suspendUntilCallback = function (t, n) {
            var e = this,
              r = t.cancellable,
              o = t.readyFn;
            if (this.deliverPendingCancel({ cancellable: r })) {
              n(!1);
              return;
            }
            ie(this._private_$16.lookup, this._private_$15).suspendTask({
              task: this,
              cancellable: !!r,
              readyFn: function () {
                return r && e._private_$85 === Dn ? !0 : o();
              },
              onResume: function (o) {
                (o && e.deliverPendingCancel({ cancellable: r }) && (o = !1),
                  n(o));
              },
            });
          }),
          (t.immediateSuspendUntil = async function (t) {
            var e = t.cancellable,
              n = t.readyFn;
            return n() && this._private_$16.determinism === "random" && Ut()
              ? !0
              : await this.immediateSuspend({ cancellable: e, readyFn: n });
          }),
          (t.immediateSuspend = async function (t) {
            var e = ie(this._private_$16.lookup, this._private_$15),
              n = this._private_$20
                ? e.threads.get(
                    _(this._private_$16.registers, this._private_$15).threadID,
                  )
                : this.defaultThread();
            if (!n || n.task() !== this)
              throw Error("invalid current thread for wait");
            return n.suspend(babelHelpers.extends({}, t, { releaseLock: !1 }));
          }),
          (t.deliverPendingCancel = function (t) {
            var e = t.cancellable;
            return e && this._private_$85 === Dn
              ? ((this._private_$85 = xn), !0)
              : !1;
          }),
          (t.isCancelled = function () {
            return this.cancelled;
          }),
          (t.cancellationRequested = function () {
            return this.cancelRequested;
          }),
          (t.requestCancellation = function () {
            if (!(this.isResolvedState() || this.cancelRequested)) {
              if (
                ((this.cancelRequested = !0),
                this._private_$85 === Tn &&
                  ((this._private_$85 = Dn), !this._private_$20))
              ) {
                (this.deliverPendingCancel({ cancellable: !0 }), this.cancel());
                var e = ie(this._private_$16.lookup, this._private_$15);
                (e.resumeTaskByID(this._private_id),
                  e.cancelExclusiveLockWaiter(this._private_id),
                  this.exit({ skipExclusiveLockCheck: !0 }));
                return;
              }
              ie(this._private_$16.lookup, this._private_$15).runTickLoop();
            }
          }),
          (t.cancel = function (t) {
            var e;
            if (this.taskState() !== xn)
              throw new this._private_$16.RuntimeError(
                "`task.cancel` called by task which has not been cancelled",
              );
            (this.validateResourceBorrowScope(),
              (this.cancelled = !0),
              this.onResolve(
                (e = t == null ? void 0 : t.error) != null ? e : null,
              ),
              (this._private_$85 = $n),
              this._private_endSyncCall(),
              this._private_$20 || this.notifyProgress());
          }),
          (t.onResolve = function (t) {
            var e,
              n = this,
              r = (e = this._private_$59) != null ? e : In;
            this._private_$59 = null;
            for (var o of r)
              try {
                o(t);
              } catch (e) {
                throw e;
              }
            if (this._private_$6d) {
              var a;
              (a = this._private_$5b) == null || a.reject(t);
              return;
            }
            var i = this._private_$5b && !this._private_$5b.isResolved(),
              l = !this.isCancelled();
            if (i && l) {
              var s = this._private_$5b.getCallMetadata();
              if (s.returnFn && !s.returnFnCalled) {
                var u = this._private_$5b.getParentTask();
                ((s.returnFnResult = h(this._private_$16.registers, {
                  taskID: u.id(),
                  threadID: s.callerThreadID,
                  componentIdx: u.componentIdx(),
                  fn: function () {
                    return s.returnFn.apply(null, [t, s.resultPtr]);
                  },
                })),
                  (s.returnFnCalled = !0));
              }
            }
            if (this._private_$63 && l)
              try {
                h(this._private_$16.registers, {
                  taskID: this._private_id,
                  threadID: this.defaultThread().id(),
                  componentIdx: this._private_$15,
                  fn: function () {
                    return n._private_$63(t);
                  },
                });
              } catch (e) {
                throw (
                  (e = ge(this._private_$16.postReturn, this._private_$15, e)),
                  this.reject(e),
                  e
                );
              }
            i && this._private_$5b.onResolve(t);
          }),
          (t.registerOnResolveHandler = function (t) {
            var e;
            ((e = this._private_$59) != null
              ? e
              : (this._private_$59 = [])
            ).push(t);
          }),
          (t.isRejected = function () {
            return this._private_$6d;
          }),
          (t.isErrored = function () {
            return this._private_$26;
          }),
          (t.setErrored = function (t) {
            this._private_$26 === null && (this._private_$26 = t);
          }),
          (t.stop = function (t) {
            (this.reject(t),
              (this._private_$12 = !0),
              this._private_settleCompletionPromise());
          }),
          (t.reject = function (t) {
            if ((this.setErrored(t), !this._private_$6d)) {
              if (this.isResolvedState()) {
                var e;
                ((this._private_$6d = !0), (this._private_$26 = t));
                var n =
                  (e = this._private_$5b) == null ? void 0 : e.getParentTask();
                n && n.reject(t);
                return;
              }
              ((this._private_$6d = !0),
                (this.cancelRequested = !0),
                (this._private_$85 = Dn),
                this.deliverPendingCancel({ cancellable: !0 }),
                this.cancel({ error: t }),
                this._private_$28 &&
                  this._private_$29 === void 0 &&
                  this._private_settleCompletionPromise());
            }
          }),
          (t.resolve = function (t) {
            if (this._private_$85 === $n)
              throw this._private_$26 !== null
                ? this._private_$26
                : new this._private_$16.RuntimeError(
                    "task has already resolved",
                  );
            switch (
              (this.validateResourceBorrowScope(),
              (this._private_$85 = $n),
              this._private_endSyncCall(),
              t.length)
            ) {
              case 0:
                this.onResolve(void 0);
                break;
              case 1:
                this.onResolve(t[0]);
                break;
              default:
                throw Error("unexpected number of results");
            }
          }),
          (t.exit = function (t) {
            if (
              (this.endInitialInvocation(),
              this._private_endSyncCall(),
              this._private_$28)
            )
              throw Error("task has already exited");
            this.validateResourceBorrowScope();
            var e =
              this._private_$15 === -1
                ? null
                : ie(this._private_$16.lookup, this._private_$15);
            if (!e && this._private_$15 !== -1)
              throw Error(
                "missing async state for component [" + this._private_$15 + "]",
              );
            if (
              e &&
              !(t != null && t.skipExclusiveLockCheck) &&
              !this._private_$4d &&
              this.needsExclusiveLock() &&
              !e.exclusivelyLockedBy(this._private_id)
            )
              throw Error(
                "task [" +
                  this._private_id +
                  "] exit: component [" +
                  this._private_$15 +
                  "] should have been exclusively locked by it",
              );
            (e && e.exclusiveRelease(this._private_id), this.notifyProgress());
            try {
              var n;
              (this._private_$5b === null &&
                (this._private_$44 || this._private_$46) &&
                this._private_settleCompletionPromise(),
                (n = this._private_$73) == null || n.call(this));
            } catch (e) {
              throw e;
            }
            ((this._private_$28 = !0),
              this.removeThread(this.defaultThread()),
              this._private_$29 !== void 0 &&
                Ce(
                  this._private_$16.clearing,
                  this._private_$15,
                  this._private_id,
                  { preserveTask: !0 },
                ));
          }),
          (t.needsExclusiveLock = function () {
            return this._private_$15 === -1 ||
              !this._private_$c ||
              !this._private_$2a
              ? !1
              : !this._private_liftIsAsync() || this.hasCallback();
          }),
          (t._private_liftIsAsync = function () {
            var e;
            return (e = this._private_$a) != null ? e : this._private_$44;
          }),
          (t.createSubtask = function (t) {
            var e,
              n = t.componentIdx,
              r = t.childTask,
              o = t.callMetadata,
              a = t.fnName,
              i = t.isAsync,
              l = t.isManualAsync;
            if (!ie(this._private_$16.lookup, this._private_$15))
              throw Error(
                "invalid/missing async state for component idx [" + n + "]",
              );
            var s = this._private_$16,
              u = s.AsyncSubtask,
              c = s.Waitable;
            if (!u || !c)
              throw TypeError("this task context does not support subtasks");
            var d = new c({
                componentIdx: this._private_$15,
                target: "subtask (internal ID [" + this._private_id + "])",
              }),
              m = new u({
                componentIdx: n,
                childTask: r,
                parentTask: this,
                callMetadata: o,
                isAsync: i,
                isManualAsync: l,
                fnName: a,
                waitable: d,
              });
            return (
              ((e = this._private_$8a) != null
                ? e
                : (this._private_$8a = [])
              ).push(m),
              m.setTarget(
                "subtask (internal ID [" +
                  m.id() +
                  "], waitable [" +
                  d.idx() +
                  "], component [" +
                  n +
                  "])",
              ),
              m
            );
          }),
          (t.getLatestSubtask = function () {
            var e;
            return (e = this._private_$8a) == null ? void 0 : e.at(-1);
          }),
          (t.getSubtaskByWaitableRep = function (t) {
            var e;
            if (t === void 0) throw TypeError("missing rep");
            return (e = this._private_$8a) == null
              ? void 0
              : e.find(function (e) {
                  return e.waitableRep() === t;
                });
          }),
          (t.currentSubtask = function () {
            var e;
            if (!(this._private_$8a === null || this._private_$8a.length === 0))
              return (e = this._private_$8a) == null ? void 0 : e.at(-1);
          }),
          (t.removeSubtask = function (t) {
            var e = this._private_$8a;
            if (e === null || e.length === 0)
              throw Error("cannot end current subtask: no current subtask");
            return (
              e[e.length - 1] === t
                ? e.pop()
                : (this._private_$8a = e.filter(function (e) {
                    return e !== t;
                  })),
              t
            );
          }),
          (t.cancellationPending = function () {
            return this._private_$85 === Dn;
          }),
          (t.enterHost = function () {
            var e;
            if (this._private_$20)
              throw Error(
                "task with ID [" +
                  this._private_id +
                  "] should not be entered twice",
              );
            if (this.deliverPendingCancel({ cancellable: !0 }))
              return (this.cancel(), !1);
            (ie(this._private_$16.lookup, this._private_$15),
              (this._private_$20 = !0));
            var t =
              (e = this._private_$5b) == null ? void 0 : e.getParentTask();
            return (
              ((t == null ? void 0 : t.taskState()) === xn ||
                (t && !t.hasCallback())) &&
                t.notifyProgress(),
              this._private_$20
            );
          }),
          (t.defaultThread = function () {
            return this._private_$29;
          }),
          (t.removeThread = function (t) {
            this.settleCompletion();
            var e =
              this._private_$15 === -1
                ? null
                : ie(this._private_$16.lookup, this._private_$15);
            (e && t.hasIndex() && e.threads.remove(t.id()),
              this._private_$91
                ? (this._private_$91[this._private_$91.length - 1] === t
                    ? this._private_$91.pop()
                    : (this._private_$91 = this._private_$91.filter(
                        function (e) {
                          return e !== t;
                        },
                      )),
                  (this._private_$29 = this._private_$91[0]))
                : this._private_$29 === t && (this._private_$29 = void 0),
              En(this._private_$16.registers),
              e &&
                this._private_$29 === void 0 &&
                !this.isResolvedState() &&
                !this.isRejected() &&
                e.noteUnresolvedExit(this),
              e == null || e.checkSyncCallBlocked(),
              this._private_$28 &&
                this._private_$29 === void 0 &&
                Ce(
                  this._private_$16.clearing,
                  this._private_$15,
                  this._private_id,
                ));
          }),
          (t.addThread = function (t, n) {
            var e;
            return (
              this._private_$15 === -1 &&
                t.setId(++this._private_$87.hostThreadID),
              this._private_$91
                ? this._private_$91.push(t)
                : this._private_$29 &&
                  (this._private_$91 = [this._private_$29, t]),
              (e = this._private_$29) != null || (this._private_$29 = t),
              this._private_$15 !== -1 &&
                !(n != null && n.indexOnEntry) &&
                this._private_insertThread(t),
              t
            );
          }),
          (t._private_insertThread = function (t) {
            var e = ie(this._private_$16.lookup, this._private_$15);
            (t.setId(e.threads.insert(t)), En(this._private_$16.registers));
          }),
          (t._private_indexImplicitThread = function () {
            var e = this.defaultThread();
            this._private_$15 === -1 ||
              !e ||
              e.hasIndex() ||
              this._private_insertThread(e);
          }),
          (t.calleeIsAsync = function () {
            return this._private_$a === !0;
          }),
          babelHelpers.createClass(e, [
            {
              key: "storage",
              get: function () {
                return this.defaultThread().storage;
              },
            },
          ])
        );
      })();
      return (
        (e.State = {
          INITIAL: Tn,
          CANCELLED: "cancelled",
          CANCEL_PENDING: Dn,
          CANCEL_DELIVERED: xn,
          RESOLVED: $n,
        }),
        (e.BlockResult = {
          CANCELLED: "block.cancelled",
          NOT_CANCELLED: "block.not-cancelled",
        }),
        e
      );
    }
    var Nn;
    function Mn(e) {
      return {
        get: function () {
          return e.id;
        },
        set: function (n) {
          e.id = n;
        },
        enumerable: !0,
      };
    }
    function wn(e) {
      var t = Nn != null ? Nn : (Nn = Pn()),
        n = {
          id: BigInt(0),
          hostThreadID: 0,
          scopeTasks: e.canCreateBorrowHandles === !1 ? void 0 : e.scopeTasks,
        },
        r = (function (t) {
          function r(r) {
            return t.call(this, e, n, r) || this;
          }
          return (babelHelpers.inheritsLoose(r, t), r);
        })(t);
      return N(r, {
        _ID: Mn(n),
        State: { value: babelHelpers.extends({}, t.State), enumerable: !0 },
        BlockResult: {
          value: babelHelpers.extends({}, t.BlockResult),
          enumerable: !0,
        },
      });
    }
    var An = [];
    function Fn() {
      var e = (function () {
        function e(e, t, n) {
          if (
            ((this._private_$85 = 0),
            (this._private_$f = null),
            (this._private_$d = !1),
            (this._private_$4a = null),
            (this._private_$8 = null),
            (this._private_$63 = null),
            (this._private_$58 = null),
            (this._private_$7 = {}),
            (this._private_$74 = !1),
            (this._private_$59 = null),
            (this._private_$5a = null),
            (this._private_$79 = null),
            (this._private_$7a = !1),
            (this._private_$3f = null),
            (this.cancelProgress = null),
            (this._private_$16 = e),
            typeof n.componentIdx != "number")
          )
            throw Error("invalid componentIdx for subtask creation");
          if (
            ((this._private_$15 = n.componentIdx),
            (this._private_id = ++t.id),
            (this.fnName = n.fnName),
            !n.parentTask)
          )
            throw Error("missing parent task during subtask creation");
          if (
            ((this._private_$5c = n.parentTask),
            n.childTask && (this._private_$f = n.childTask),
            !n.waitable)
          )
            throw Error("missing/invalid waitable");
          ((this._private_$98 = n.waitable),
            n.callMetadata && (this._private_$7 = n.callMetadata),
            (this._private_$4a = []),
            (this.target = n.target),
            (this.isAsync = n.isAsync),
            (this.isManualAsync = n.isManualAsync));
        }
        var t = e.prototype;
        return (
          (t.id = function () {
            return this._private_id;
          }),
          (t.parentTaskID = function () {
            var e;
            return (e = this._private_$5c) == null ? void 0 : e.id();
          }),
          (t.childTaskID = function () {
            var e;
            return (e = this._private_$f) == null ? void 0 : e.id();
          }),
          (t.state = function () {
            return this._private_$85;
          }),
          (t.getWaitable = function () {
            return this._private_$98;
          }),
          (t.waitable = function () {
            return this._private_$98;
          }),
          (t.waitableRep = function () {
            return this._private_$98.idx();
          }),
          (t.ensureHandle = function () {
            var e = this._private_$98.idx();
            if (e != null) return e;
            var t = this._private_getComponentState().handles.insert(this);
            return (
              this._private_$98.setIdx(t),
              this._private_$98.setTarget(
                "waitable for subtask (waitable id [" +
                  t +
                  "], subtask internal ID [" +
                  this.id() +
                  "])",
              ),
              t
            );
          }),
          (t.join = function (t) {
            return this._private_$98.join(t);
          }),
          (t.getPendingEvent = function () {
            return this._private_$98.getPendingEvent();
          }),
          (t.hasPendingEvent = function () {
            return this._private_$98.hasPendingEvent();
          }),
          (t.setPendingEvent = function (t) {
            return this._private_$98.setPendingEvent(t);
          }),
          (t.setTarget = function (t) {
            this.target = t;
          }),
          (t.getResult = function () {
            if (!this._private_$7a)
              throw Error("subtask result has not been set");
            return this._private_$79;
          }),
          (t.setResult = function (t) {
            if (this._private_$7a)
              throw Error("subtask result has already been set");
            ((this._private_$79 = t), (this._private_$7a = !0));
          }),
          (t.componentIdx = function () {
            return this._private_$15;
          }),
          (t.setChildTask = function (t) {
            if (!t)
              throw Error("cannot set missing/invalid child task on subtask");
            if (this._private_$f)
              throw Error("child task is already set on subtask");
            if (this._private_$5c === t) throw Error("parent cannot be child");
            this._private_$f = t;
          }),
          (t.getChildTask = function () {
            return this._private_$f;
          }),
          (t.getParentTask = function () {
            return this._private_$5c;
          }),
          (t.setCallbackFn = function (t, n) {
            if (t) {
              if (this._private_$8)
                throw Error("callback fn can only be set once");
              this._private_$8 = t;
            }
          }),
          (t.getCallbackFnName = function () {
            var e;
            return (e = this._private_$8) == null ? void 0 : e.name;
          }),
          (t.setPostReturnFn = function (t) {
            if (t) {
              if (this._private_$63)
                throw Error("postReturn fn can only be set once");
              this._private_$63 = t;
            }
          }),
          (t.setOnProgressFn = function (t) {
            if (this._private_$58)
              throw Error("on progress fn can only be set once");
            this._private_$58 = t;
          }),
          (t.isNotStarted = function () {
            return this._private_$85 == 0;
          }),
          (t.cancellationRequested = function () {
            return this._private_$d;
          }),
          (t.requestCancellation = function () {
            if (this._private_$d)
              throw Error(
                "cancellation has already been requested for this subtask",
              );
            if (((this._private_$d = !0), !this._private_$74)) {
              if (this._private_$f) {
                this._private_$f.requestCancellation();
                return;
              }
              (this.onResolve(null), this._private_disposeHostPendingResult());
            }
          }),
          (t.setHostPendingResult = function (t) {
            c(t) &&
              ((this._private_$3f = t),
              this._private_$74 &&
                this._private_$85 !== 2 &&
                this._private_disposeHostPendingResult());
          }),
          (t._private_disposeHostPendingResult = function () {
            var e = this._private_$3f;
            e &&
              ((this._private_$3f = null),
              zt(this._private_$16.disposeSymbol, e));
          }),
          (t.registerOnStartHandler = function (t) {
            var e;
            ((e = this._private_$5a) != null
              ? e
              : (this._private_$5a = [])
            ).push(t);
          }),
          (t.onStart = function (t) {
            var e, n;
            ((e = this._private_$58) == null || e.call(this),
              this._private_$5c.notifyProgress(),
              (this._private_$85 = 1));
            var r;
            return (
              this._private_$7.startFn &&
                (r = this._private_$7.startFn.apply(
                  null,
                  (n = t == null ? void 0 : t.startFnParams) != null ? n : [],
                )),
              r
            );
          }),
          (t.registerOnResolveHandler = function (t) {
            var e;
            ((e = this._private_$59) != null
              ? e
              : (this._private_$59 = [])
            ).push(t);
          }),
          (t.reject = function (t) {
            var e;
            if (!this._private_$74) {
              if (
                ((e = this._private_$58) == null || e.call(this),
                this._private_$85 >= 2)
              )
                throw Error("cannot reject a completed subtask");
              ((this._private_$85 = this._private_$85 === 0 ? 3 : 4),
                (this._private_$74 = !0),
                (this._private_$3f = null),
                this._private_$5c.removeSubtask(this),
                this._private_$5c.reject(t));
            }
          }),
          (t.onResolve = function (t) {
            var e, n, r, o, a;
            if (this._private_$74)
              throw Error("subtask has already been resolved");
            if (
              ((e = this._private_$58) == null || e.call(this),
              t === null && this._private_$d)
            ) {
              if (this._private_$85 >= 2)
                throw Error(
                  "resolved subtask must have been started before cancellation",
                );
              this._private_$85 = this._private_$85 === 0 ? 3 : 4;
            } else {
              if (this._private_$85 !== 1)
                throw Error(
                  "resolved subtask must have been started before completion",
                );
              ((this._private_$85 = 2), (this._private_$3f = null));
            }
            this.setResult(t);
            for (var i of (l = this._private_$59) != null ? l : An) {
              var l;
              try {
                i(t);
              } catch (e) {
                throw e;
              }
            }
            var s = this.getCallMetadata(),
              u =
                (n =
                  (r = s.memory) != null
                    ? r
                    : (o = this._private_$5c) == null
                      ? void 0
                      : o.getReturnMemory()) != null
                  ? n
                  : (a = Kt(this._private_$16.memories, {
                        componentIdx: this._private_$5c.componentIdx(),
                      })[0]) == null
                    ? void 0
                    : a.memory;
            if (
              this._private_$85 === 2 &&
              s &&
              !s.returnFn &&
              (this.isAsync || s.funcTypeIsAsync) &&
              s.resultPtr &&
              u
            ) {
              var c = s.resultPtr,
                d = s.realloc,
                m = s.lowers;
              m &&
                m.length > 0 &&
                m[0]({
                  componentIdx: this._private_$15,
                  memory: u,
                  realloc: d,
                  vals: [t],
                  storagePtr: c,
                  stringEncoding: s.stringEncoding,
                });
            }
            if (
              ((this._private_$74 = !0),
              this._private_$5c.removeSubtask(this),
              !this.isAsync)
            ) {
              this.deliverResolve();
              var p = this.waitableRep();
              if (p)
                try {
                  if (
                    this._private_getComponentState().handles.remove(p) !== this
                  )
                    throw Error(
                      "unexpectedly received non-self Subtask from handle removal",
                    );
                  this.drop();
                } catch (e) {}
            }
          }),
          (t.getStateNumber = function () {
            return this._private_$85;
          }),
          (t.isReturned = function () {
            return this._private_$85 === 2;
          }),
          (t.getCallMetadata = function () {
            return this._private_$7;
          }),
          (t.isResolved = function () {
            return this._private_$85 >= 2;
          }),
          (t.addLender = function (t) {
            if (!t || typeof t.lends != "number")
              throw Error("missing/invalid lender handle [" + t + "]");
            if (this._private_$4a === null || this.isResolved())
              throw Error(
                "subtask has no lendors or has already been resolved",
              );
            (t.lends++, this._private_$4a.push(t));
          }),
          (t.deliverResolve = function () {
            if (this.resolveDelivered() || !this.isResolved())
              throw Error(
                "subtask cannot deliver resolution twice, and the subtask must be resolved",
              );
            for (var e of this._private_$4a) e.lends--;
            this._private_$4a = null;
          }),
          (t.resolveDelivered = function () {
            if (this._private_$4a === null && !this.isResolved())
              throw Error(
                "invalid subtask state, lenders missing and subtask has not been resolved",
              );
            return this._private_$4a === null;
          }),
          (t.drop = function () {
            if (!this._private_$98)
              throw Error("missing/invalid inner waitable");
            if (!this.resolveDelivered())
              throw new this._private_$16.RuntimeError(
                "cannot drop a subtask which has not yet resolved",
              );
            this._private_$98 && this._private_$98.drop();
          }),
          (t._private_getComponentState = function () {
            var e = ie(this._private_$16.lookup, this._private_$15);
            if (!e)
              throw Error(
                "invalid/missing async state for component [" +
                  this._private_$15 +
                  "]",
              );
            return e;
          }),
          (t.getWaitableHandleIdx = function () {
            if (!this._private_$98) throw Error("missing/invalid waitable");
            return this.waitableRep();
          }),
          e
        );
      })();
      return (
        (e.State = {
          STARTING: 0,
          STARTED: 1,
          RETURNED: 2,
          CANCELLED_BEFORE_STARTED: 3,
          CANCELLED_BEFORE_RETURNED: 4,
        }),
        e
      );
    }
    var On;
    function Bn(e) {
      return {
        get: function () {
          return e.id;
        },
        set: function (n) {
          e.id = n;
        },
        enumerable: !0,
      };
    }
    function Wn(e) {
      var t = On != null ? On : (On = Fn()),
        n = { id: BigInt(0) },
        r = (function (t) {
          function r(r) {
            return t.call(this, e, n, r) || this;
          }
          return (babelHelpers.inheritsLoose(r, t), r);
        })(t);
      return N(r, {
        _ID: Bn(n),
        State: { value: babelHelpers.extends({}, t.State), enumerable: !0 },
      });
    }
    function qn(e, t, n) {
      var r = ie(e.lookup, t);
      if (!r.mayLeave)
        throw new e.RuntimeError(
          "component is not marked as may leave, cannot drop subtask",
        );
      var o = r.handles.get(n);
      if (!(o instanceof e.AsyncSubtask))
        throw new e.RuntimeError("invalid subtask handle for drop");
      (r.handles.remove(n), o.drop());
    }
    function Un(e, t, n, r, o) {
      o === void 0 && (o = !1);
      var a = ie(e.lookup, t);
      if (!a.mayLeave)
        throw new e.RuntimeError(
          "component instance is not marked as may leave, cannot cancel subtask",
        );
      var i = a.handles.get(r);
      if (!(i instanceof e.AsyncSubtask))
        throw new e.RuntimeError(
          "missing/invalid subtask [" +
            r +
            "] specified for cancel in component instance",
        );
      if (i.resolveDelivered())
        throw new e.RuntimeError(
          "`subtask.cancel` called after terminal status delivered",
        );
      if (i.waitable().isInSet()) throw new e.RuntimeError(nn);
      var l = function () {
        return (
          i.hasPendingEvent() && i.getPendingEvent(),
          i.resolveDelivered() || i.deliverResolve(),
          i.getStateNumber()
        );
      };
      if (i.cancellationRequested()) {
        if (!o)
          throw new e.RuntimeError(
            "cancellation has already been requested for this subtask",
          );
        if (i.isResolved()) return l();
        if (i.cancelProgress) {
          var s = i.cancelProgress;
          return (
            (i.cancelProgress = null),
            s.then(function () {
              if (i.isResolved()) return l();
              if (n) return 4294967295;
              var r = _(e.registers, t),
                o = r.taskID,
                a = he(e, t, o);
              if (!a || !a.task) throw Error("invalid/missing async task");
              return rn(
                i.waitable(),
                a.task.waitUntil({
                  cancellable: !1,
                  readyFn: function () {
                    return i.isResolved();
                  },
                }),
              ).then(l);
            })
          );
        }
        var u = _(e.registers, t),
          c = u.taskID,
          d = he(e, t, c);
        if (!d || !d.task) throw Error("invalid/missing async task");
        return rn(
          i.waitable(),
          d.task.waitUntil({
            cancellable: !1,
            readyFn: function () {
              return i.isResolved();
            },
          }),
        ).then(l);
      }
      var m = !1;
      if (!i.isResolved()) {
        var p = i.getChildTask();
        if (
          (i.requestCancellation(),
          !i.isResolved() && p != null && p.hasCallback())
        ) {
          var f = ie(e.lookup, p.componentIdx());
          if (
            f.suspendedTaskCancellable(p.id()) &&
            f.suspendedTaskReady(p.id())
          ) {
            var g = p.waitForProgress();
            if (!f.resumeTaskByID(p.id()))
              throw Error("failed to resume cancelled callback task");
            ((m = !0), (i.cancelProgress = g));
          }
        }
        if (!i.isResolved()) {
          if (n) return m ? 4294967294 : 4294967295;
          if (!o) return 4294967294;
          var h = _(e.registers, t),
            y = h.taskID,
            C = he(e, t, y);
          if (!C || !C.task) throw Error("invalid/missing async task");
          return rn(
            i.waitable(),
            C.task.waitUntil({
              cancellable: !1,
              readyFn: function () {
                return i.isResolved();
              },
            }),
          ).then(l);
        }
      }
      return l();
    }
    function Vn(e, t) {
      for (
        var n = arguments.length, r = new Array(n > 2 ? n - 2 : 0), o = 2;
        o < n;
        o++
      )
        r[o - 2] = arguments[o];
      var a = t.componentIdx,
        i = t.isAsync,
        l = t.isManualAsync,
        s = t.resultLowerFns,
        d = t.hasResultPointer,
        m = t.funcTypeIsAsync,
        p = t.memoryIdx,
        f = t.getMemoryFn,
        g = t.getReallocFn,
        C = t.stringEncoding,
        b = t.importFn;
      ne(e.mayLeave, a);
      var v = _(e.registers, a),
        S = v.taskID,
        R = v.threadID,
        L = he(e, a, S);
      if (!L) throw Error("invalid/missing async task meta");
      var E = L.task;
      if (!E) throw Error("invalid/missing async task");
      var k = ie(e.lookup, a);
      if (!E.mayBlock() && m && !i)
        throw Error(
          "non async exports cannot synchronously call async functions",
        );
      var I = f(),
        T = d ? r[r.length - 1] >>> 0 : void 0,
        D = E.createSubtask({
          componentIdx: a,
          parentTask: E,
          fnName: b.fnName,
          isAsync: i,
          isManualAsync: l,
          callMetadata: {
            memoryIdx: p,
            memory: I,
            realloc: g == null ? void 0 : g(),
            getReallocFn: g,
            resultPtr: T,
            lowers: s,
            funcTypeIsAsync: m,
            stringEncoding: C,
          },
        });
      if (
        (E.setReturnMemoryIdx(p),
        E.setReturnMemory(f()),
        D.onStart(),
        !l && !i && !m)
      ) {
        if ((b.apply(void 0, r), !m && !D.isReturned()))
          throw Error(
            "post-execution subtasks must either be async or returned",
          );
        return D.getResult();
      }
      if (!l && !i && m) {
        var x = u(),
          $ = x.promise,
          P = x.resolve,
          N = x.reject;
        return (
          queueMicrotask(async function () {
            try {
              var t = y(e.registers, {
                taskID: E.id(),
                threadID: R,
                componentIdx: E.componentIdx(),
                fn: function () {
                  return b.apply(void 0, r);
                },
              });
              (c(t) && E.endInitialInvocationOnBlock(),
                await t,
                D.isResolved() ||
                  (await E.suspendUntil({
                    readyFn: function () {
                      return D.isResolved();
                    },
                  })),
                P(D.getResult()));
            } catch (e) {
              N(e);
            }
          }),
          $
        );
      }
      D.setOnProgressFn(function () {
        D.setPendingEvent(function () {
          return (
            D.isResolved() && D.deliverResolve(),
            {
              code: e.events.SUBTASK,
              payload0: D.waitableRep(),
              payload1: D.getStateNumber(),
            }
          );
        });
      });
      var M = !i && !m && l,
        w;
      M && (w = u());
      var A = function () {
        var e = D.getStateNumber();
        if (e < 0 || e >= 16)
          throw Error("invalid subtask state, out of valid range");
        var t;
        if (D.isReturned()) {
          if (
            (D.hasPendingEvent() && D.getPendingEvent(),
            D.resolveDelivered() || D.deliverResolve(),
            D.waitableRep() !== null && k.handles.remove(D.waitableRep()) !== D)
          )
            throw Error("subtask handle cleanup removed unexpected entry");
          (D.drop(), (t = e));
        } else t = (Number(D.ensureHandle()) << 4) | e;
        return t;
      };
      if (i)
        try {
          if (
            !D.cancellationRequested() &&
            E.taskState() !== e.AsyncTask.State.CANCEL_PENDING
          ) {
            var F = h(e.registers, {
              taskID: E.id(),
              threadID: R,
              componentIdx: E.componentIdx(),
              fn: function () {
                return b.apply(void 0, r);
              },
            });
            Promise.resolve(F).catch(function (e) {
              (E.setErrored(e), E.reject(e));
            });
          }
          return A();
        } catch (e) {
          throw (E.setErrored(e), E.reject(e), e);
        }
      return (
        queueMicrotask(async function () {
          try {
            if (
              D.cancellationRequested() ||
              E.taskState() === e.AsyncTask.State.CANCEL_PENDING
            )
              return;
            (await y(e.registers, {
              taskID: E.id(),
              threadID: R,
              componentIdx: E.componentIdx(),
              fn: function () {
                return b.apply(void 0, r);
              },
            }),
              M && w.resolve(D.getResult()));
          } catch (e) {
            if (M) {
              w.reject(e);
              return;
            }
            (E.setErrored(e), E.reject(e));
          }
        }),
        M
          ? w.promise
          : new Promise(function (e, t) {
              setTimeout(function () {
                try {
                  e(A());
                } catch (e) {
                  t(e);
                }
              }, 0);
            })
      );
    }
    function Hn(e, t, n, r) {
      var o = ye(e.creation, {
          componentIdx: t,
          isAsync: n,
          isManualAsync: r,
          callingWasmExport: !1,
        }),
        a = o.task,
        i = o.taskID,
        l = o.threadID;
      return (
        a.registerOnResolveHandler(function () {
          C(e.registers, {
            taskID: i,
            threadID: l,
            componentIdx: a.componentIdx(),
          });
        }),
        g(e.registers, { componentIdx: t, taskID: i, threadID: l }),
        o
      );
    }
    function Gn(e, t, n) {
      e.enterSync();
      try {
        var r = t.apply(void 0, n);
        return (e.resolve([r]), r);
      } catch (t) {
        throw (e.reject(t), t);
      } finally {
        e.exit();
      }
    }
    function zn(e, t, n) {
      for (
        var r = arguments.length, o = new Array(r > 3 ? r - 3 : 0), a = 3;
        a < r;
        a++
      )
        o[a - 3] = arguments[a];
      ne(e.mayLeave, t);
      var i = ye(e.creation, {
          componentIdx: t,
          isAsync: !1,
          callingWasmExport: !1,
        }),
        l = i.task,
        s = i.taskID,
        u = i.threadID;
      return h(e.registers, {
        componentIdx: t,
        taskID: s,
        threadID: u,
        fn: function () {
          return Gn(l, n, o);
        },
      });
    }
    function jn(e, t) {
      for (
        var n = arguments.length, r = new Array(n > 2 ? n - 2 : 0), o = 2;
        o < n;
        o++
      )
        r[o - 2] = arguments[o];
      var a = t.componentIdx,
        i = t.isAsync,
        l = t.isManualAsync,
        s = t.resultLowerFns,
        d = t.hasResultPointer,
        m = t.funcTypeIsAsync,
        p = t.memoryIdx,
        f = t.getMemoryFn,
        g = t.getReallocFn,
        h = t.importFn,
        y = t.stringEncoding;
      if ((ne(e.mayLeave, a), t.directSync)) {
        var C,
          b = _(e.registers),
          v = (C = e.tasks.get(a)) == null ? void 0 : C.at(-1),
          S = b ? b.componentIdx : e.creation.componentIdxs.at(-1),
          R = b ? b.taskID : e.creation.taskIds.at(-1);
        return v && S === a && v.id === R
          ? h.apply(void 0, r)
          : zn.apply(void 0, [e, a, h].concat(r));
      }
      var L = _(e.registers, a),
        E = L && he(e, a, L.taskID),
        k;
      if (!E) {
        if (m || (i && !l))
          throw Error(
            "p3 async wasm exports cannot use backwards compat auto-task init",
          );
        var I = Hn(e, a, i, l);
        ((k = I.task), (E = he(e, a, I.taskID)));
      }
      if (!E) throw Error("invalid/missing async task meta");
      var T = E.task;
      if (!T) throw Error("invalid/missing async task");
      if ((ie(e.lookup, a), !T.mayBlock() && m && !i))
        throw Error(
          "non async exports cannot synchronously call async functions",
        );
      var D = f(),
        x = d ? r[r.length - 1] >>> 0 : void 0,
        $ = T.createSubtask({
          componentIdx: a,
          parentTask: T,
          fnName: h.fnName,
          isAsync: i,
          isManualAsync: l,
          callMetadata: {
            memoryIdx: p,
            memory: D,
            realloc: g == null ? void 0 : g(),
            getReallocFn: g,
            resultPtr: x,
            lowers: s,
            funcTypeIsAsync: m,
            stringEncoding: y,
          },
        });
      if (
        (T.setReturnMemoryIdx(p),
        T.setReturnMemory(f()),
        $.onStart(),
        !l && !i && !m)
      ) {
        if ((k && k.enterSync(), h.apply(void 0, r), !m && !$.isReturned()))
          throw Error(
            "post-execution subtasks must either be async or returned",
          );
        var P = $.getResult();
        return (k && (k.resolve([P]), k.exit()), P);
      }
      if (!l && !i && m) {
        var N = u(),
          M = N.promise,
          w = N.resolve,
          A = N.reject;
        return (
          queueMicrotask(async function () {
            try {
              (await h.apply(void 0, r),
                $.isResolved() ||
                  (await T.suspendUntil({
                    readyFn: function () {
                      return $.isResolved();
                    },
                  })),
                w($.getResult()));
            } catch (e) {
              A(e);
            }
          }),
          M
        );
      }
      var F = $.getStateNumber();
      if (F < 0 || F >= 16)
        throw Error("invalid subtask state, out of valid range");
      if (
        ($.setOnProgressFn(function () {
          $.setPendingEvent(function () {
            return (
              $.isResolved() && $.deliverResolve(),
              {
                code: e.events.SUBTASK,
                payload0: $.waitableRep(),
                payload1: $.getStateNumber(),
              }
            );
          });
        }),
        !i && !m && l)
      ) {
        k && k.enterSync();
        try {
          var O = h.apply(void 0, r),
            B = c(O);
          return (
            k && k.resolve([B ? void 0 : O]),
            B
              ? Promise.resolve(O).then(function () {
                  return $.getResult();
                })
              : $.getResult()
          );
        } catch (e) {
          throw (k && k.reject(e), e);
        } finally {
          k && k.exit();
        }
      }
      return (
        queueMicrotask(async function () {
          try {
            k && (await k.enter());
            var e = await h.apply(void 0, r);
            k && k.resolve([e]);
          } catch (e) {
            (T.setErrored(e), T.reject(e));
          }
        }),
        (Number($.ensureHandle()) << 4) | F
      );
    }
    var Kn = "not-started",
      Qn = "running",
      Xn = "completed";
    function Yn() {
      var e = (function () {
        function e(e, t) {
          if (
            ((this._private_id = null),
            (this._private_$84 = null),
            (this._private_$2 = null),
            (this.storage = [0, 0]),
            (this._private_$16 = e),
            (t == null ? void 0 : t.componentIdx) === void 0)
          )
            throw TypeError("missing component id during thread creation");
          if (((this._private_$15 = t.componentIdx), !(t != null && t.task)))
            throw TypeError("missing task during thread creation");
          ((this._private_$8f = t.task),
            t.startFn
              ? ((this._private_$84 = t.startFn), (this._private_$85 = Kn))
              : (this._private_$85 = Qn),
            (this._private_$43 = !t.startFn));
        }
        var t = e.prototype;
        return (
          (t.isImplicit = function () {
            return this._private_$43;
          }),
          (t.id = function () {
            return this._private_id;
          }),
          (t.awaitedCallee = function () {
            return this._private_$2;
          }),
          (t.setAwaitedCallee = function (t) {
            this._private_$2 = t;
          }),
          (t.hasIndex = function () {
            return this._private_id !== null;
          }),
          (t.setId = function (t) {
            if (this._private_id !== null)
              throw Error("thread id can only be assigned once");
            this._private_id = t;
          }),
          (t.componentIdx = function () {
            return this._private_$15;
          }),
          (t.task = function () {
            return this._private_$8f;
          }),
          (t.taskID = function () {
            return this._private_$8f.id();
          }),
          (t.state = function () {
            return this._private_$85;
          }),
          (t.isCancelled = function () {
            return this._private_$8f.isCancelled();
          }),
          (t.isRejected = function () {
            return this._private_$8f.isRejected();
          }),
          (t.notifyProgress = function () {
            return this._private_$8f.notifyProgress();
          }),
          (t.entryFnName = function () {
            return this._private_$8f.entryFnName();
          }),
          (t.getParentSubtask = function () {
            return this._private_$8f.getParentSubtask();
          }),
          (t.suspend = async function (t) {
            var e = ie(this._private_$16.lookup, this._private_$15),
              n = this._private_$8f;
            (n.endInitialInvocationOnBlock(), n.settleCompletion());
            var r = t.cancellable,
              o = t.readyFn,
              a = t.releaseLock,
              i = a === void 0 ? !1 : a;
            if (n.deliverPendingCancel({ cancellable: r })) return !1;
            var l =
              i && n.needsExclusiveLock() && e.exclusivelyLockedBy(n.id());
            l && e.exclusiveRelease(n.id());
            try {
              var s = await e.suspendThread(
                babelHelpers.extends({}, t, {
                  cancellable: !!r,
                  thread: this,
                  readyFn: function () {
                    return (r && n.cancellationPending()) || o();
                  },
                }),
              );
              return (
                e.throwIfInterrupted(),
                s && n.deliverPendingCancel({ cancellable: r }) ? !1 : !!s
              );
            } finally {
              l &&
                !e.exclusivelyLockedBy(n.id()) &&
                (await e.acquireExclusiveLock(n.id()));
            }
          }),
          (t.start = function () {
            var e = this;
            if (this._private_$85 !== Kn)
              throw Error(
                "cannot start thread [" +
                  this._private_id +
                  "] in state [" +
                  this._private_$85 +
                  "]",
              );
            this._private_$85 = Qn;
            var t = this._private_$84;
            ((this._private_$84 = null),
              y(this._private_$16.registers, {
                threadID: this._private_id,
                taskID: this._private_$8f.id(),
                componentIdx: this._private_$15,
                fn: async function () {
                  return (
                    ie(
                      e._private_$16.lookup,
                      e._private_$15,
                    ).throwIfInterrupted(),
                    t()
                  );
                },
              })
                .then(function () {
                  ((e._private_$85 = Xn), e._private_$8f.removeThread(e));
                })
                .catch(function (t) {
                  ((t = oe(e._private_$16.traps, e._private_$15, t)),
                    (e._private_$85 = Xn),
                    e._private_$8f.setErrored(t),
                    e._private_$8f.reject(t),
                    e._private_$8f.removeThread(e));
                }));
          }),
          e
        );
      })();
      return ((e.State = { NOT_STARTED: Kn, RUNNING: Qn, COMPLETED: Xn }), e);
    }
    var Jn;
    function Zn(e) {
      var t = Jn != null ? Jn : (Jn = Yn()),
        n = (function (t) {
          function n(n) {
            return t.call(this, e, n) || this;
          }
          return (babelHelpers.inheritsLoose(n, t), n);
        })(t);
      return N(n, {
        State: { value: babelHelpers.extends({}, t.State), enumerable: !0 },
      });
    }
    function er(e) {
      var t = e.memory.buffer,
        n = e.memoryView;
      return (
        (n === void 0 || n.buffer !== t) &&
          (e.memoryView = n = new DataView(t)),
        n
      );
    }
    var tr = function (t) {
        return new t({ target: "global stream map" });
      },
      nr = function () {
        return {};
      };
    function rr(e, t, n) {
      var r = n.tableIdx,
        o = n.elemMeta;
      if (r === void 0) throw Error("missing table idx while adding stream");
      if (o === void 0)
        throw Error("missing element metadata while adding stream");
      var a = e.tables[r],
        i = a.table,
        l = a.componentIdx;
      if (!i)
        throw Error(
          "missing global stream table lookup for table [" +
            r +
            "] while creating stream",
        );
      if (l !== t.componentIdx())
        throw Error("component idx mismatch while creating stream");
      var s = t.createWaitable(),
        u = t.createWaitable(),
        c = new e.InternalStream({
          tableIdx: r,
          elemMeta: o,
          readWaitable: s,
          writeWaitable: u,
        });
      c.setGlobalStreamMapRep(e.streams.insert(c));
      var d = c.readEnd();
      if (
        (d.setWaitableIdx(t.handles.insert(d)),
        d.setHandle(i.insert(d)),
        d.streamTableIdx() !== r)
      )
        throw Error("unexpectedly mismatched stream table");
      var m = d.waitableIdx(),
        p = d.handle();
      (s.setTarget("waitable for read end (waitable [" + m + "])"),
        d.setTarget("stream read end (waitable [" + m + "])"));
      var _ = c.writeEnd();
      if (
        (_.setWaitableIdx(t.handles.insert(_)),
        _.setHandle(i.insert(_)),
        _.streamTableIdx() !== r)
      )
        throw Error("unexpectedly mismatched stream table");
      var f = _.waitableIdx(),
        g = _.handle();
      return (
        u.setTarget("waitable for stream write end (waitable [" + f + "])"),
        _.setTarget("stream write end (waitable [" + f + "])"),
        {
          writeEnd: _,
          writeEndWaitableIdx: f,
          writeEndHandle: g,
          readEndWaitableIdx: m,
          readEndHandle: p,
          readEnd: d,
        }
      );
    }
    function or(e, t) {
      var n = t.tableIdx,
        r = t.streamEndHandle,
        o = t.streamEndWaitableIdx;
      if (n === void 0)
        throw Error("missing table idx while getting stream end");
      var a = e.tables[n],
        i = a.table,
        l = a.componentIdx,
        s = ie(e.lookup, l),
        u;
      if (o !== void 0) u = s.handles.get(o);
      else if (r !== void 0) {
        if (!i)
          throw Error(
            "missing/invalid table [" + n + "] while getting stream end",
          );
        u = i.get(r);
      } else
        throw TypeError(
          "must specify either waitable idx or handle to retrieve stream",
        );
      if (!(u instanceof e.StreamEnd))
        throw new e.RuntimeError(
          "missing stream end (tableIdx [" +
            n +
            "], handle [" +
            r +
            "], waitableIdx [" +
            o +
            "])",
        );
      if (u.streamTableIdx() !== n)
        throw new e.RuntimeError(
          "stream end table idx [" +
            u.streamTableIdx() +
            "] does not match [" +
            n +
            "]",
        );
      return u;
    }
    function ar(e, t) {
      var n = t.tableIdx,
        r = t.streamWaitableIdx;
      if (n === void 0)
        throw Error("missing table idx while removing stream end");
      if (r === void 0)
        throw Error(
          "missing stream end waitable idx while removing stream end",
        );
      var o = e.tables[n],
        a = o.table,
        i = o.componentIdx;
      if (!a)
        throw Error(
          "missing/invalid table [" + n + "] while removing stream end",
        );
      var l = ie(e.lookup, i),
        s = l.handles.get(r);
      if (!(s instanceof e.StreamEnd) || s.streamTableIdx() !== n)
        throw new e.RuntimeError("invalid stream end for table [" + n + "]");
      var u = s.handle(),
        c = l.handles.remove(r);
      if (!c)
        throw Error(
          "failed to remove streamEnd from handles (waitable idx [" +
            r +
            "]), component [" +
            i +
            "])",
        );
      if (((c = a.remove(u)), !c))
        throw Error(
          "failed to remove streamEnd from table (handle [" +
            u +
            "]), table [" +
            n +
            "], component [" +
            i +
            "])",
        );
      return s;
    }
    var ir = function (t) {
        return new t({ target: "global future map" });
      },
      lr = function () {
        return {};
      },
      sr = function () {
        return Symbol.for("nested-future");
      };
    function ur(e, t, n) {
      var r = n.tableIdx,
        o = n.elemMeta,
        a = n.hostInjectFn;
      if (r === void 0) throw Error("missing table idx while adding future");
      if (o === void 0)
        throw Error("missing element metadata while adding future");
      var i = e.tables[r],
        l = i.table,
        s = i.componentIdx;
      if (!l)
        throw Error(
          "missing global future table lookup for table [" +
            r +
            "] while creating future",
        );
      if (s !== t.componentIdx())
        throw Error("component idx mismatch while creating future");
      var u = t.createWaitable(),
        c = t.createWaitable(),
        d = new e.InternalFuture({
          tableIdx: r,
          componentIdx: t.componentIdx(),
          elemMeta: o,
          readWaitable: u,
          writeWaitable: c,
          hostInjectFn: a,
        });
      d.setGlobalFutureMapRep(e.futures.insert(d));
      var m = d.readEnd();
      if (
        (m.setWaitableIdx(t.handles.insert(m)),
        m.setHandle(l.insert(m)),
        m.futureTableIdx() !== r)
      )
        throw Error("unexpectedly mismatched future table");
      var p = m.waitableIdx(),
        _ = m.handle();
      (u.setTarget("waitable for read end (waitable [" + p + "])"),
        m.setTarget("future read end (waitable [" + p + "])"));
      var f = d.writeEnd();
      if (
        (f.setWaitableIdx(t.handles.insert(f)),
        f.setHandle(l.insert(f)),
        f.futureTableIdx() !== r)
      )
        throw Error("unexpectedly mismatched future table");
      var g = f.waitableIdx(),
        h = f.handle();
      return (
        c.setTarget("waitable for future write end (waitable [" + g + "])"),
        f.setTarget("future write end (waitable [" + g + "])"),
        {
          writeEnd: f,
          writeEndWaitableIdx: g,
          writeEndHandle: h,
          readEndWaitableIdx: p,
          readEndHandle: _,
          readEnd: m,
        }
      );
    }
    function cr(e, t) {
      var n = t.tableIdx,
        r = t.futureEndHandle,
        o = t.futureEndWaitableIdx;
      if (n === void 0)
        throw Error("missing table idx while getting future end");
      var a = e.tables[n],
        i = a.table,
        l = a.componentIdx,
        s = ie(e.lookup, l),
        u;
      if (o !== void 0) u = s.handles.get(o);
      else if (r !== void 0) {
        if (!i)
          throw Error(
            "missing/invalid table [" + n + "] while getting future end",
          );
        u = i.get(r);
      } else
        throw TypeError(
          "must specify either waitable idx or handle to retrieve future",
        );
      if (!(u instanceof e.FutureEnd))
        throw new e.RuntimeError(
          "missing future end (tableIdx [" +
            n +
            "], handle [" +
            r +
            "], waitableIdx [" +
            o +
            "])",
        );
      if (u.futureTableIdx() !== n)
        throw new e.RuntimeError(
          "future end table idx [" +
            u.futureTableIdx() +
            "] does not match [" +
            n +
            "]",
        );
      return u;
    }
    function dr(e, t) {
      var n = t.tableIdx,
        r = t.futureWaitableIdx;
      if (n === void 0)
        throw Error("missing table idx while removing future end");
      if (r === void 0)
        throw Error(
          "missing future end waitable idx while removing future end",
        );
      var o = e.tables[n],
        a = o.table,
        i = o.componentIdx;
      if (!a)
        throw Error(
          "missing/invalid table [" + n + "] while removing future end",
        );
      var l = ie(e.lookup, i),
        s = l.handles.get(r);
      if (!(s instanceof e.FutureEnd) || s.futureTableIdx() !== n)
        throw new e.RuntimeError("invalid future end for table [" + n + "]");
      var u = s.handle(),
        c = l.handles.remove(r);
      if (!c)
        throw Error(
          "failed to remove futureEnd from handles (waitable idx [" +
            r +
            "]), component [" +
            i +
            "])",
        );
      if (((c = a.remove(u)), !c))
        throw Error(
          "failed to remove futureEnd from table (handle [" +
            u +
            "]), table [" +
            n +
            "], component [" +
            i +
            "])",
        );
      return s;
    }
    var mr = function (t, n, r, o) {
        o === void 0 && (o = !1);
        e: if (o && r instanceof Uint8Array && r.length > 0 && r.length <= 32) {
          var e = r.length;
          if (e === 2) {
            var a = r[0],
              i = r[1];
            if ((a | i) >= 128) break e;
            return String.fromCharCode(a, i);
          }
          for (var l = "", s = 0; s + 4 <= e; s += 4) {
            var u = r[s],
              c = r[s + 1],
              d = r[s + 2],
              m = r[s + 3];
            if ((u | c | d | m) >= 128) break e;
            l += String.fromCharCode(u, c, d, m);
          }
          for (; s < e; s++) {
            var p = r[s];
            if (p >= 128) break e;
            l += String.fromCharCode(p);
          }
          return l;
        }
        try {
          return n.decode(r);
        } catch (e) {
          if (!(e instanceof TypeError)) throw e;
          var _;
          try {
            _ = ArrayBuffer.isView(r)
              ? new Uint8Array(r.buffer, r.byteOffset, r.byteLength)
              : new Uint8Array(r);
          } catch (t) {
            throw e;
          }
          for (var f = 0; f < _.length; f++) {
            var g = _[f];
            if (!(g < 128)) {
              var h =
                g >= 194 && g <= 223
                  ? 1
                  : g >= 224 && g <= 239
                    ? 2
                    : g >= 240 && g <= 244
                      ? 3
                      : -1;
              if (h < 0) throw new t("invalid utf-8");
              for (var y = 1; y <= h; y++) {
                if (f + y >= _.length)
                  throw new t("incomplete utf-8 byte sequence");
                var C = _[f + y];
                if (
                  C < 128 ||
                  C > 191 ||
                  (y === 1 &&
                    ((g === 224 && C < 160) ||
                      (g === 237 && C > 159) ||
                      (g === 240 && C < 144) ||
                      (g === 244 && C > 143)))
                )
                  throw new t("invalid utf-8");
              }
              f += h;
            }
          }
          throw e;
        }
      },
      pr = function () {
        return { scratch: new DataView(new ArrayBuffer(8)) };
      },
      _r;
    function fr(e) {
      if ((_r || (_r = P(fr, hr, yr)), e.useDirectParams)) {
        if (e.params.length === 0)
          throw Error("expected at least a single i32 argument");
        var t = e.params[0] & 255;
        return ((e.params = e.params.slice(1)), [t, e]);
      }
      return [yr(e), e];
    }
    function gr(e) {
      return e.useDirectParams ? hr(e) : yr(e);
    }
    function hr(e) {
      return T(e, "expected at least a single i32 argument") & 255;
    }
    function yr(e) {
      var t;
      if (e.storageLen !== void 0 && e.storageLen < 1)
        throw Error(
          "insufficient storage ([" +
            e.storageLen +
            "] bytes) for lift (u8 requires 1 byte)",
        );
      return (
        (t = er(e).getUint8(e.storagePtr)),
        (e.storagePtr += 1),
        e.storageLen !== void 0 && --e.storageLen,
        t
      );
    }
    function Cr(e) {
      return e.useDirectParams ? br(e) : vr(e);
    }
    function br(e) {
      return T(e, "expected at least a single i32 argument") & 65535;
    }
    function vr(e) {
      var t;
      if (e.storageLen !== void 0 && e.storageLen < 2)
        throw Error(
          "insufficient storage ([" +
            e.storageLen +
            "] bytes) for lift (u16 requires 2 bytes)",
        );
      ((t = er(e).getUint16(e.storagePtr, !0)),
        (e.storagePtr += 2),
        e.storageLen !== void 0 && (e.storageLen -= 2));
      var n = e.storagePtr % 2;
      return (n !== 0 && (e.storagePtr += 2 - n), t);
    }
    var Sr;
    function Rr(e) {
      return (
        Sr || (Sr = P(Rr, Er, kr)),
        [e.useDirectParams ? Er(e) : kr(e), e]
      );
    }
    function Lr(e) {
      return e.useDirectParams ? Er(e) : kr(e);
    }
    function Er(e) {
      var t;
      if (E(e) === 0) throw Error("expected at least a single i34 argument");
      return ((t = k(e, 0) >>> 0), I(e, 1), t);
    }
    function kr(e) {
      var t;
      if (e.storageLen !== void 0 && e.storageLen < 4)
        throw Error(
          "insufficient storage ([" +
            e.storageLen +
            "] bytes) for lift (u32 requires 4 bytes)",
        );
      return (
        (t = er(e).getUint32(e.storagePtr, !0)),
        (e.storagePtr += 4),
        e.storageLen !== void 0 && (e.storageLen -= 4),
        t
      );
    }
    var Ir;
    function Tr(e) {
      return (
        Ir || (Ir = P(Tr, Dr, xr)),
        [e.useDirectParams ? Dr(e) : xr(e), e]
      );
    }
    function Dr(e) {
      var t;
      if (E(e) === 0) throw Error("expected at least one single i64 argument");
      if (typeof k(e, 0) != "bigint") throw Error("expected bigint");
      return ((t = BigInt.asUintN(64, k(e, 0))), I(e, 1), t);
    }
    function xr(e) {
      var t;
      if (e.storageLen !== void 0 && e.storageLen < 8)
        throw Error(
          "insufficient storage ([" +
            e.storageLen +
            "] bytes) for lift (u64 requires 8 bytes)",
        );
      return (
        (t = er(e).getBigUint64(e.storagePtr, !0)),
        (e.storagePtr += 8),
        e.storageLen !== void 0 && (e.storageLen -= 8),
        t
      );
    }
    function $r(e, t) {
      switch (t.stringEncoding) {
        case "utf8":
          return Nr(e, t);
        case "utf16":
          return Mr(e, t);
        case "compact-utf16": {
          var n = Rr(t),
            r = n[0],
            o = n[1],
            a = Rr(o),
            i = a[0],
            l = a[1];
          return [mt(e.utf16, t.memory, r, i), l];
        }
        default:
          throw Error(
            "missing/unrecognized/unsupported string encoding [" +
              t.stringEncoding +
              "]",
          );
      }
    }
    function Pr(e, t, n, r, o) {
      if (n % o !== 0) throw new e("wasm trap: unaligned pointer");
      var a = t.buffer.byteLength;
      if (n > a || r < 0 || r > Math.floor((a - n) / o))
        throw new e("string pointer/length out of bounds of memory");
    }
    function Nr(e, t) {
      var n;
      if (t.useDirectParams) {
        if (E(t) < 2) throw Error("expected at least two u32 arguments");
        var r = k(t, 0);
        if (
          (typeof r == "bigint" ? (r = Number(r)) : (r >>>= 0),
          !Number.isSafeInteger(r))
        )
          throw Error("invalid offset");
        var o = k(t, 1);
        if (!Number.isSafeInteger(o)) throw Error("invalid len");
        return (
          Pr(e.RuntimeError, t.memory, r, o, 1),
          (n = mr(e.RuntimeError, e.utf8, new DataView(t.memory.buffer, r, o))),
          I(t, 2),
          [n, t]
        );
      }
      var a = t.storagePtr % 4;
      a !== 0 && (t.storagePtr += 4 - a);
      var i = er(t),
        l = i.getUint32(t.storagePtr, !0),
        s = i.getUint32(t.storagePtr + 4, !0);
      return (
        Pr(e.RuntimeError, t.memory, l, s, 1),
        (n = mr(e.RuntimeError, e.utf8, new Uint8Array(t.memory.buffer, l, s))),
        (t.storagePtr += 8),
        t.storageLen !== void 0 && (t.storageLen -= 8),
        [n, t]
      );
    }
    function Mr(e, t) {
      var n;
      if (t.useDirectParams) {
        if (E(t) < 2) throw Error("expected at least two u32 arguments");
        var r = k(t, 0);
        if (
          (typeof r == "bigint" ? (r = Number(r)) : (r >>>= 0),
          !Number.isSafeInteger(r))
        )
          throw Error("invalid offset");
        var o = k(t, 1);
        if (!Number.isSafeInteger(o)) throw Error("invalid len");
        return (
          Pr(e.RuntimeError, t.memory, r, o, 2),
          (n = e.utf16.decode(new DataView(t.memory.buffer, r, o * 2))),
          I(t, 2),
          [n, t]
        );
      }
      var a = t.storagePtr % 4;
      a !== 0 && (t.storagePtr += 4 - a);
      var i = er(t),
        l = i.getUint32(t.storagePtr, !0),
        s = i.getUint32(t.storagePtr + 4, !0);
      return (
        Pr(e.RuntimeError, t.memory, l, s, 2),
        (n = e.utf16.decode(new DataView(t.memory.buffer, l, s * 2))),
        (t.storagePtr += 8),
        t.storageLen !== void 0 && (t.storageLen -= 8),
        [n, t]
      );
    }
    function wr(e, t) {
      var n = t.caseMetas,
        r = t.variantSize32,
        o = t.variantAlign32,
        a = t.variantPayloadOffset32,
        i = t.variantFlatCount,
        l = t.variantPayloadFlatTypes,
        s = t.isEnum;
      return function (u) {
        var t = u.useDirectParams,
          c,
          d = u.storagePtr,
          m = n.length;
        if (n.length < 256) c = gr(u);
        else if (m >= 256 && m < 65536) c = Cr(u);
        else if (m >= 65536 && m < 4294967296) c = Lr(u);
        else throw Error("unsupported number of variant cases [" + m + "]");
        var p = n[c],
          _ = p[0],
          f = p[1],
          g = p[4],
          h = p[5];
        if (a === void 0) throw Error("unexpectedly missing payload offset");
        d !== void 0 && (u.storagePtr = d + a);
        var y;
        if (f === null)
          ((y = { tag: _ }), d !== void 0 && (u.storagePtr = d + r));
        else {
          if (u.useDirectParams) {
            if (!l || !h)
              throw Error(
                "missing variant flat type metadata during direct-param lift",
              );
            for (var C = e.scratch, b = 0; b < h.length; b++) {
              var v = l[b],
                S = h[b];
              if (v !== S) {
                var R = k(u, b);
                if (v === "i64" && S === "i32")
                  u.params[b] = Number(BigInt.asIntN(32, R));
                else if (v === "i64" && S === "f32")
                  (C.setInt32(0, Number(BigInt.asIntN(32, R)), !0),
                    (u.params[b] = C.getFloat32(0, !0)));
                else if (v === "i64" && S === "f64")
                  (C.setBigInt64(0, R, !0),
                    (u.params[b] = C.getFloat64(0, !0)));
                else if (v === "i32" && S === "f32")
                  (C.setInt32(0, R, !0), (u.params[b] = C.getFloat32(0, !0)));
                else
                  throw Error(
                    "invalid variant payload coercion [" +
                      v +
                      "] -> [" +
                      S +
                      "]",
                  );
              }
            }
          }
          var L = f(u),
            T = L[0],
            D = L[1];
          ((y = { tag: _, val: T }), (u = D));
        }
        if (t) {
          if (i == null)
            throw Error("cannot lift variant with unknown flat count");
          if (g == null)
            throw Error("cannot lift case with unknown flat count");
          var x = i - g - +!s;
          if (x < 0) throw Error("invalid variant flat count metadata");
          if (E(u) < x)
            throw Error(
              "expected at least [" +
                x +
                "] remaining variant payload params, but got [" +
                E(u) +
                "]",
            );
          I(u, x);
        }
        if (u.storagePtr !== void 0) {
          var $ = u.storagePtr % o;
          $ !== 0 && (u.storagePtr += o - $);
        }
        return [y, u];
      };
    }
    function Ar(e, t) {
      t.isEnum = !0;
      var n = wr(e, t);
      return function (t) {
        var e = n(t);
        return ((e[0] = e[0].tag), e);
      };
    }
    function Fr(e, t) {
      var n = t.payloadMaybeNull,
        r = wr(e, t);
      return function (t) {
        var e = r(t);
        if (!n) {
          var o = e[0];
          e[0] = o.tag === "none" ? void 0 : o.val;
        }
        return e;
      };
    }
    function Or(e, t) {
      var n = wr(e, t);
      return function (t) {
        var e = n(t),
          r = e[0];
        return ("val" in r || (r.val = void 0), e);
      };
    }
    function Br(e, t, n, r, o, a) {
      throw Error("flat lift for borrowed resources is not supported!");
    }
    function Wr(e, t) {
      var n = t.streamTableIdx,
        r = t.componentIdx;
      return function (o) {
        var t = e.tables[n];
        if (t.componentIdx !== r)
          throw Error("unexpectedly mismatched component idx");
        var a = t.table;
        if (r === void 0 || !a)
          throw Error(
            "invalid global stream table state for table [" + n + "]",
          );
        var i;
        if (o.useDirectParams) ((i = k(o, 0)), I(o, 1));
        else {
          var l = Rr(o),
            s = l[0],
            u = l[1];
          ((o = u), (i = s));
        }
        if (!i) throw new e.RuntimeError("missing stream idx");
        if (!ie(e.lookup, r))
          throw Error("missing async state for component [" + r + "]");
        var c = or(e, { tableIdx: n, streamEndWaitableIdx: i });
        if (!c)
          throw Error(
            "missing stream end [" +
              i +
              "] (table [" +
              n +
              "]) in component [" +
              r +
              "] during lift",
          );
        if (o.isBorrowed)
          throw Error("cannot lift flat stream of borrowed type");
        if (c.isWritable())
          throw new e.RuntimeError("only readable streams can be lifted");
        if (c.isDoneState())
          throw new e.RuntimeError(
            "cannot lift stream after being notified that the writable end dropped",
          );
        if (!c.isIdleState())
          throw new e.RuntimeError("streams must be in idle state");
        if (c.isInSet())
          throw new e.RuntimeError(
            "cannot lift stream while it's in a waitable set",
          );
        return [
          new e.Stream({
            globalRep: c.globalStreamMapRep(),
            isReadable: c.isReadable(),
            isWritable: c.isWritable(),
            writeFn: function (t) {
              return c.write(t);
            },
            readFn: function (t) {
              return c.read(t);
            },
            dropFn: function () {
              return c.drop({ allowPendingEvent: !0 });
            },
          }),
          o,
        ];
      };
    }
    function qr(e, t) {
      return typeof t != "object" || !t
        ? !1
        : t instanceof e.Stream ||
            e.asyncIteratorSymbol in t ||
            e.iteratorSymbol in t ||
            t instanceof e.ReadableStream;
    }
    function Ur(e, t) {
      if (!qr(e.lowerable, t))
        throw Error(
          "cannot generate read fn: object is not a stream lowerable object",
        );
      var n = e.lowerable,
        r = n.asyncIteratorSymbol,
        o = n.iteratorSymbol,
        a = n.ReadableStream,
        i = t,
        l = function (r) {
          return function (n) {
            return r.return
              ? zt(e.disposeSymbol, r, function () {
                  return r.return(n);
                })
              : zt(e.disposeSymbol, t);
          };
        },
        s;
      if (r in i) {
        var u = i[r]();
        ((s = function () {
          return u.next();
        }),
          (s.drop = l(u)));
      } else if (o in i) {
        var c = i[o]();
        ((s = async function () {
          return c.next();
        }),
          (s.drop = l(c)),
          (s.sourceIsSync = !0));
      } else if (t instanceof a) {
        var d = t.getReader();
        ((s = function () {
          return d.read();
        }),
          (s.drop = function (t) {
            return zt(e.disposeSymbol, d, function () {
              return d.cancel(t).finally(function () {
                return d.releaseLock();
              });
            });
          }));
      } else throw Error("invalid stream object, cannot generate read fn");
      var m = s.drop;
      return (
        (s.drop = function (e) {
          return ((s.dropped = !0), m(e));
        }),
        s
      );
    }
    function Vr(e, t) {
      var n = t.readFn,
        r = t.hostWriteEnd,
        o = t.readEnd;
      if (!o) throw TypeError("missing read end");
      var a = function () {},
        i = function () {
          r.hasPendingEvent() && r.getPendingEvent();
        },
        l = r.getElemMeta(),
        s = new e.PendingValueQueue(n, l);
      return (
        r.setSourceRebufferFn(function (e) {
          return s.prepend(e);
        }),
        o.setHostSource == null ||
          o.setHostSource({
            values: s,
            close: function () {
              (r.getPendingEvent(), r.drop());
            },
          }),
        async function (t) {
          var e,
            n = t.count;
          if (n < 0) throw Error("invalid count");
          if (o.hasPendingEvent()) return i;
          if (r.isDoneState()) return a;
          var u = [],
            c = function () {
              return !!(
                o.getPendingBufferMeta != null &&
                o.getPendingBufferMeta().buffer
              );
            },
            d = function () {
              n -= s.drainInto(u, n);
            },
            m = async function (t, n) {
              (n === void 0 && (n = !1), i());
              var e = r.writeMany(t, { dropAfterCopy: n });
              (r.hasPendingEvent() ? e.catch(function () {}) : await e, i());
            },
            p = function () {
              return (s.prepend(u), a);
            };
          if (
            (o.setHostCancelFn == null ||
              o.setHostCancelFn(function () {
                var e =
                  o.getPendingBufferMeta == null
                    ? void 0
                    : o.getPendingBufferMeta().buffer;
                if (!e || (s.length === 0 && u.length === 0)) return !1;
                u.length > 0 && s.prepend(u.splice(0));
                var t = [];
                if ((s.drainInto(t, e.remaining()), t.length === 0)) return !1;
                i();
                var n = e.remaining(),
                  a = r.writeMany(t);
                return !r.hasPendingEvent() && e.remaining() === n
                  ? (s.prepend(t), !1)
                  : (a.catch(function () {}), i(), !0);
              }),
            !c())
          )
            return a;
          if (n === 0) {
            if (s.length === 0 && !s.done) {
              var _,
                f =
                  (_ =
                    s.readSourceOrPromise == null
                      ? void 0
                      : s.readSourceOrPromise(t.componentIdx)) != null
                    ? _
                    : s.readSource(t.componentIdx);
              if (
                (typeof f != "number" && (await f), o.hasPendingEvent() || !c())
              )
                return a;
            }
            return (
              s.length > 0
                ? o.resetAndNotifyPending(o.constructor.CopyResult.COMPLETED)
                : s.done && (r.getPendingEvent(), r.drop()),
              a
            );
          }
          var g =
            o.getPendingBufferMeta == null ? void 0 : o.getPendingBufferMeta();
          if (
            l.payloadTypeName === "U8" &&
            g != null &&
            (e = g.buffer) != null &&
            e.writeBytesFrom &&
            !g.buffer.isHostOwned() &&
            g.rejectLength === void 0
          ) {
            for (
              var h = g.buffer,
                y = Math.min(n, h.remaining()),
                C = 0,
                b = function () {
                  for (; C < y; ) {
                    var e = s.takeBytesView(y - C);
                    if (!e) return s.length === 0;
                    (h.writeBytesFrom(e), (C += e.length));
                  }
                  return !0;
                },
                v = b();
              v && C < y && !s.done && (C === 0 || s.sourceIsSync);
            ) {
              var S,
                R =
                  (S =
                    s.readSourceOrPromise == null
                      ? void 0
                      : s.readSourceOrPromise(t.componentIdx)) != null
                    ? S
                    : s.readSource(t.componentIdx),
                L = typeof R == "number" ? R : await R;
              if (
                o.hasPendingEvent() ||
                (o.getPendingBufferMeta == null
                  ? void 0
                  : o.getPendingBufferMeta().buffer) !== h
              )
                return a;
              if (((v = b()), C > 0 && !s.sourceIsSync)) break;
              L === 0 && !s.done && --y;
            }
            if (C > 0) {
              var E = s.done && s.length === 0;
              return (
                E && r.setCopyState(o.constructor.CopyState.DONE),
                g.onCopyFn(
                  function () {
                    return o.resetPendingBufferMeta();
                  },
                  E
                    ? o.constructor.CopyResult.DROPPED
                    : o.constructor.CopyResult.COMPLETED,
                ),
                a
              );
            }
            if (v) return (s.done && (r.getPendingEvent(), r.drop()), a);
          }
          for (d(); n > 0 && !s.done && (u.length === 0 || s.sourceIsSync); ) {
            var k,
              I =
                (k =
                  s.readSourceOrPromise == null
                    ? void 0
                    : s.readSourceOrPromise(t.componentIdx)) != null
                  ? k
                  : s.readSource(t.componentIdx),
              T = typeof I == "number" ? I : await I;
            if (o.hasPendingEvent() || !c()) return p();
            if (
              (d(),
              (u.length > 0 && !s.sourceIsSync) ||
                (T === 0 && !s.done && --n, s.done))
            )
              break;
          }
          return (
            s.done && u.length === 0 && s.length > 0 && c() && d(),
            s.done && u.length === 0
              ? (r.getPendingEvent(), r.drop(), a)
              : c()
                ? (await m(u, s.done), a)
                : p()
          );
        }
      );
    }
    function Hr(e, t, n, r) {
      var o = t.componentIdx,
        a = t.futureTableIdx,
        i = t.memoryIdx,
        l = t.getMemoryFn,
        s = t.reallocIdx,
        u = t.getReallocFn,
        c = t.stringEncoding,
        d = t.isAsync,
        m = t.elemMeta;
      r >>>= 0;
      var p = he(e.taskLookup, o);
      if (!p) throw Error("missing task metadata during future operation");
      var _ = p.task;
      if (!_) throw Error("missing task in metadata during future operation");
      if (!ie(e.lookup, o).mayLeave)
        throw Error("component instance is not marked as may leave");
      if (!_.mayBlock() && !d)
        throw new e.RuntimeError(
          "cannot block a synchronous task before returning",
        );
      var f = cr(e.ends, { tableIdx: a, futureEndWaitableIdx: n });
      if (!f)
        throw Error(
          "missing future with waitable idx [" +
            n +
            "] (component [" +
            o +
            "])",
        );
      if (!(f instanceof e.FutureEnd))
        throw new e.RuntimeError(
          "invalid future end, expected [FutureReadableEnd]",
        );
      if (f.isDoneState()) {
        var g = f.isWritable()
          ? "cannot write to future after previous write succeeded or readable end dropped"
          : "cannot read from future after previous read succeeded";
        throw new e.RuntimeError(g);
      }
      if (!f.isIdleState())
        throw new e.RuntimeError(
          "cannot have concurrent operations active on a future/stream",
        );
      if (!d && f.isInSet()) throw new e.RuntimeError(nn);
      if (f.hasPendingEvent()) {
        var h = f.getPendingEvent(),
          y = h.code,
          C = h.payload0,
          b = h.payload1;
        if (y !== e.events.FUTURE_READ)
          throw Error(
            "mismatched event code [" +
              y +
              "] (expected ASYNC_EVENT_CODE.FUTURE_READ)",
          );
        if (C !== f.waitableIdx()) throw Error("mismatched future end index");
        return b;
      }
      if (
        (f.guestRead({
          componentIdx: o,
          stringEncoding: c,
          elemMeta: m,
          memory: l == null ? void 0 : l(),
          realloc: u == null ? void 0 : u(),
          getReallocFn: u,
          ptr: r,
        }),
        !f.hasPendingEvent())
      )
        return d
          ? (f.setCopyState(e.Base.CopyState.ASYNC_COPYING), hn)
          : (f.setCopyState(e.Base.CopyState.SYNC_COPYING),
            rn(
              f.getWaitable(),
              _.suspendUntil({
                readyFn: function () {
                  return f.hasPendingEvent();
                },
              }),
            ).then(function (t) {
              var n;
              if (!t || !f.hasPendingEvent())
                throw (n = _.isErrored()) != null
                  ? n
                  : new e.RuntimeError(
                      "synchronous future operation interrupted before completion",
                    );
              var r = f.getPendingEvent(),
                o = r.code,
                a = r.payload0,
                i = r.payload1;
              if (o !== e.events.FUTURE_READ)
                throw Error(
                  "mismatched event code [" +
                    o +
                    "] (expected ASYNC_EVENT_CODE.FUTURE_READ)",
                );
              if (a !== f.waitableIdx())
                throw Error("mismatched future end index");
              return i;
            }));
      var v = f.getPendingEvent(),
        S = v.code,
        R = v.payload0,
        L = v.payload1;
      if (S !== e.events.FUTURE_READ)
        throw Error(
          "mismatched event code [" +
            S +
            "] (expected ASYNC_EVENT_CODE.FUTURE_READ)",
        );
      if (R !== f.waitableIdx()) throw Error("mismatched future end index");
      return L;
    }
    var Gr = {
      end: "FutureReadableEnd",
      busyDrop: "cannot remove busy future",
    };
    function zr(e, t, n, r) {
      var o = n.componentIdx,
        a = n.futureTableIdx;
      if (!ie(e.tables.lookup, o).mayLeave)
        throw Error("component instance is not marked as may leave");
      var i = cr(e.tables, { tableIdx: a, futureEndWaitableIdx: r });
      if (!(i instanceof e.FutureEnd))
        throw new e.RuntimeError(
          "invalid future end, expected [" + t.end + "]",
        );
      if (i.isCopying()) throw new e.RuntimeError(t.busyDrop);
      if (dr(e.tables, { tableIdx: a, futureWaitableIdx: r }) !== i)
        throw Error("removed future end does not match validated future end");
      i.drop();
    }
    function jr(e, t, n) {
      zr(e, Gr, t, n);
    }
    function Kr(e, t) {
      var n = t.promise,
        r = t.hostWriteEnd,
        o = t.stringEncoding,
        a = t.getReallocFn;
      n instanceof Promise && n.catch(function () {});
      var i = !1,
        l = async function (l) {
          var t = l.count;
          if (t !== 1) throw Error("invalid count");
          if (r.isDoneState())
            return function () {
              throw Error(
                "cannot inject write: host must write to future before closing",
              );
            };
          var s;
          try {
            s = await ee(
              e.tracking,
              function () {
                return n;
              },
              l.componentIdx,
            );
          } catch (t) {
            var u;
            if (r.isPeerDropped()) return function () {};
            if (
              !(
                (u = r.getElemMeta().payloadTypeName) != null &&
                u.startsWith("Result(")
              )
            )
              throw Error("cannot inject write: promise failed");
            s = { tag: "err", val: Ht(e.hasOwnProperty, t) };
          }
          if (r.isPeerDropped()) return function () {};
          try {
            (s &&
              typeof s == "object" &&
              s[e.nestedSymbol] &&
              (s = Promise.resolve(s)),
              (i = await r.hostWrite({
                stringEncoding: o,
                value: s,
                getReallocFn: a,
              })));
          } catch (e) {
            throw Error("cannot inject write: promise failed");
          }
          return (
            r.getPendingEvent(),
            r.drop(),
            function () {
              r.hasPendingEvent() && r.getPendingEvent();
            }
          );
        };
      return (
        (l.drop = function () {
          i || zt(e.disposeSymbol, n);
        }),
        l
      );
    }
    function Qr(e) {
      return typeof e != "object" || !e
        ? !1
        : e instanceof Promise || ("then" in e && typeof e.then == "function");
    }
    function Xr(e, t, n) {
      if (e.asBigInt) {
        if (typeof t != "bigint") throw TypeError("flags must be a bigint");
        if (t < BigInt(0) || t >> BigInt(n.length) !== BigInt(0))
          throw TypeError("flags have extraneous bits set");
        return Number(t);
      }
      var r = 0;
      if (typeof t == "object" && t)
        for (var o of n.entries()) {
          var a = o[0],
            i = o[1];
          t[i] === !0 && (r |= 1 << a);
        }
      else if (t != null)
        throw TypeError(
          "only an object, undefined or null can be converted to flags",
        );
      return r;
    }
    function Yr(e, t) {
      if (t.vals.length !== 1)
        throw Error(
          "unexpected number [" + t.vals.length + "] of vals (expected 1)",
        );
      if ((e.strict && !we(t.vals[0]) && Ue("u8", t.vals[0]), !t.memory))
        throw Error("missing memory for lower");
      (er(t).setUint8(t.storagePtr, t.vals[0]), (t.storagePtr += 1));
    }
    function Jr(e, t) {
      if (!t.memory) throw Error("missing memory for lower");
      if (t.vals.length !== 1)
        throw Error(
          "unexpected number [" + t.vals.length + "] of vals (expected 1)",
        );
      var n = t.storagePtr % 2;
      (n !== 0 && (t.storagePtr += 2 - n),
        e.strict && !Fe(t.vals[0]) && Ue("u16", t.vals[0]),
        er(t).setUint16(t.storagePtr, t.vals[0], !0),
        (t.storagePtr += 2));
    }
    function Zr(e, t) {
      if (t.vals.length !== 1)
        throw Error(
          "expected single value to lower, got [" + t.vals.length + "]",
        );
      var n = t.storagePtr % 4;
      (n !== 0 && (t.storagePtr += 4 - n),
        e.strict && !Be(t.vals[0]) && Ue("u32", t.vals[0]),
        er(t).setUint32(t.storagePtr, t.vals[0], !0),
        (t.storagePtr += 4));
    }
    function eo(e, t) {
      if (t.vals.length !== 1) throw Error("unexpected number of vals");
      var n = t.storagePtr % 8;
      (n !== 0 && (t.storagePtr += 8 - n),
        e.strict && !We(t.vals[0]) && Ue("s64", t.vals[0]),
        er(t).setBigInt64(t.storagePtr, t.vals[0], !0),
        (t.storagePtr += 8));
    }
    function to(e, t) {
      if (t.vals.length !== 1) throw Error("unexpected number of vals");
      var n = t.storagePtr % 8;
      (n !== 0 && (t.storagePtr += 8 - n),
        e.strict && !qe(t.vals[0]) && Ue("u64", t.vals[0]),
        er(t).setBigUint64(t.storagePtr, t.vals[0], !0),
        (t.storagePtr += 8));
    }
    function no(e, t) {
      switch (t.stringEncoding) {
        case "utf8":
          return oo(e.utf8, t);
        case "utf16":
          return ro(e.utf16, t);
        case "compact-utf16": {
          if (!t.realloc)
            throw Error("missing realloc during flat string lower");
          var n = pt(e.utf16, t.vals[0], t.realloc, t.memory),
            r = n.ptr,
            o = n.len,
            a = er(t);
          (a.setUint32(t.storagePtr, r, !0),
            a.setUint32(t.storagePtr + 4, o, !0),
            (t.storagePtr += 8));
          return;
        }
        default:
          throw Error(
            "missing/unrecognized/unsupported string encoding [" +
              t.stringEncoding +
              "]",
          );
      }
    }
    function ro(e, t) {
      if (!t.realloc) throw Error("missing realloc during flat string lower");
      var n = ut(e, t.vals[0], t.realloc, t.memory),
        r = n.ptr,
        o = n.len,
        a = er(t);
      (a.setUint32(t.storagePtr, r, !0),
        a.setUint32(t.storagePtr + 4, o, !0),
        (t.storagePtr += 8));
    }
    function oo(e, t) {
      if (!t.realloc) throw Error("missing realloc during flat string lower");
      var n = ct(e, t.vals[0], t.realloc, t.memory),
        r = n.ptr,
        o = n.len,
        a = er(t);
      (a.setUint32(t.storagePtr, r, !0),
        a.setUint32(t.storagePtr + 4, o, !0),
        (t.storagePtr += 8));
    }
    function ao(e) {
      var t = e.fieldMetas,
        n = e.size32,
        r = e.align32;
      return function (o) {
        var e = o.storagePtr,
          a = o.vals[0];
        for (var i of t) {
          var l = i[0],
            s = i[1],
            u = i[2],
            c = i[3];
          {
            var d = o.storagePtr % c;
            d !== 0 && (o.storagePtr += c - d);
            var m = o.storagePtr;
            ((o.vals = [a[l]]),
              s(o),
              (o.storagePtr = Math.max(o.storagePtr, m + u)));
          }
        }
        o.storagePtr = Math.max(o.storagePtr, e + n);
        var p = o.storagePtr % r;
        p !== 0 && (o.storagePtr += r - p);
      };
    }
    function io(e, t) {
      var n = t.variantSize32,
        r = t.variantAlign32,
        o = t.variantPayloadOffset32,
        a = t.caseMetas,
        i = Object.create(null);
      for (var l of a.entries()) {
        var s = l[0],
          u = l[1],
          c = u[0];
        i[c] = { discriminant: s, meta: u };
      }
      return function (l) {
        var t = l.vals[0],
          s = t.tag,
          u = t.val,
          c = i[s];
        if (!c)
          throw Error(
            "missing tag [" + s + "] (valid tags: " + Object.keys(i) + ")",
          );
        var d = c.meta,
          m = d[1],
          p = l.storagePtr;
        if (((l.vals = [c.discriminant]), a.length < 256)) Yr(e, l);
        else if (a.length >= 256 && a.length < 65536) Jr(e, l);
        else if (a.length >= 65536 && a.length < 4294967296) Zr(e, l);
        else throw Error("unsupported number of cases [" + a.length + "]");
        ((l.storagePtr = p + o),
          (l.vals = [u]),
          m && m(l),
          (l.storagePtr = Math.max(l.storagePtr, p + n)));
        var _ = l.storagePtr % r;
        _ !== 0 && (l.storagePtr += r - _);
      };
    }
    function lo(e, t) {
      var n = t.elemLowerFn,
        r = t.knownLen,
        o = t.size32,
        a = t.elemSize32,
        i = t.elemAlign32,
        l = t.typedArray;
      if (!n) throw TypeError("missing/invalid element lower fn for list");
      return function (s) {
        if (s.useDirectParams) {
          if (E(s) < 2) throw Error("insufficient params left to lower list");
          var t = k(s, 0) >>> 0,
            u = k(s, 1);
          I(s, 2);
          var c = s.vals[0];
          if (!c) throw Error("missing direct param value");
          if (u !== c.length)
            throw Error("list length does not match allocated storage");
          for (
            var d = D({
                storagePtr: t,
                memory: s.memory,
                stringEncoding: s.stringEncoding,
                componentIdx: s.componentIdx,
                realloc: s.realloc,
                lowerResource: s.lowerResource,
                vals: [],
              }),
              m = 0;
            m < c.length;
            m++
          ) {
            var p = t + m * a;
            ((d.storagePtr = p),
              (d.vals = c.slice(m, m + 1)),
              n(d),
              (d.storagePtr = Math.max(d.storagePtr, p + a)));
          }
          s.storagePtr = d.storagePtr;
          return;
        }
        var _ = s.vals[0],
          f = r === void 0 ? 8 : o != null ? o : _.length * a;
        if (s.storageLen !== void 0 && f > s.storageLen)
          throw Error("not enough storage remaining for list flat lower");
        if (r === void 0) {
          if (!s.realloc)
            throw Error("missing realloc during flat string lower");
          var g = s.realloc(0, 0, i, a * _.length);
          ((s.vals[0] = g),
            Zr(e.numeric, s),
            (s.vals[0] = _.length),
            Zr(e.numeric, s));
          var h = s.storagePtr;
          if (
            ((s.storagePtr = g),
            l !== void 0 && _ instanceof l && (e.littleEndian || a === 1))
          )
            new Uint8Array(s.memory.buffer, g, _.byteLength).set(
              new Uint8Array(_.buffer, _.byteOffset, _.byteLength),
            );
          else
            for (var y of _.entries()) {
              var C = y[0],
                b = y[1];
              {
                var v = g + C * a;
                ((s.storagePtr = v),
                  (s.vals = [b]),
                  n(s),
                  (s.storagePtr = Math.max(s.storagePtr, v + a)));
              }
            }
          s.storagePtr = h;
        } else {
          if (_.length !== r)
            throw TypeError(
              "invalid list input of length [" +
                _.length +
                "], must be length [" +
                r +
                "]",
            );
          var S = s.storagePtr;
          for (var R of _.entries()) {
            var L = R[0],
              T = R[1];
            {
              var x = S + L * a;
              ((s.storagePtr = x),
                (s.vals = [T]),
                n(s),
                (s.storagePtr = Math.max(s.storagePtr, x + a)));
            }
          }
        }
      };
    }
    function so(e) {
      var t = e.elemLowerMetas,
        n = e.size32,
        r = e.align32;
      return function (o) {
        var e = o.storagePtr,
          a = o.vals[0];
        for (var i of t.entries()) {
          var l = i[0],
            s = i[1],
            u = s[0],
            c = s[1],
            d = s[2];
          {
            var m = o.storagePtr % d;
            m !== 0 && (o.storagePtr += d - m);
            var p = o.storagePtr;
            ((o.vals = [a[l]]),
              u(o),
              (o.storagePtr = Math.max(o.storagePtr, p + c)));
          }
        }
        o.storagePtr = Math.max(o.storagePtr, e + n);
        var _ = o.storagePtr % r;
        _ !== 0 && (o.storagePtr += r - _);
      };
    }
    function uo(e, t) {
      var n = t.names,
        r = t.align32,
        o = t.intSizeBytes;
      return function (a) {
        if (a.vals.length !== 1) throw Error("unexpected number of vals");
        var t = Xr(e, a.vals[0], n),
          i = a.storagePtr % r;
        i !== 0 && (a.storagePtr += r - i);
        var l = er(a);
        if (o === 1) l.setUint8(a.storagePtr, t);
        else if (o === 2) l.setUint16(a.storagePtr, t, !0);
        else if (o === 4) l.setUint32(a.storagePtr, t, !0);
        else throw Error("unrecognized flag size [" + o + " bytes]");
        a.storagePtr += o;
      };
    }
    function co(e, t) {
      var n = io(e, t);
      return function (t) {
        var e = t.vals[0];
        ((typeof e == "object" &&
          e &&
          Object.keys(e).length === 2 &&
          "tag" in e) ||
          (t.vals[0] = { tag: e }),
          n(t));
      };
    }
    function mo(e, t) {
      var n = t.payloadMaybeNull,
        r = io(e, t);
      return function (t) {
        var e = t.vals[0];
        (e == null
          ? (t.vals[0] = { tag: "none" })
          : n
            ? (typeof e != "object" ||
                Object.keys(e).length !== 2 ||
                !("tag" in e) ||
                (e.tag !== "some" && e.tag !== "none") ||
                !("val" in e)) &&
              (t.vals[0] = { tag: "some", val: e })
            : (t.vals[0] = { tag: "some", val: e }),
          r(t));
      };
    }
    function po(e, t) {
      var n = io(e, t);
      return function (t) {
        var e = t.vals[0];
        ((typeof e == "object" &&
          e &&
          Object.keys(e).length === 2 &&
          "tag" in e &&
          (e.tag === "ok" || e.tag === "err") &&
          "val" in e) ||
          (t.vals[0] = { tag: "ok", val: e }),
          n(t));
      };
    }
    function _o(e, t) {
      var n = t.lowerFn,
        r = t.componentIdx,
        o = t.tableIdx;
      return function (a) {
        if (a.componentIdx !== r)
          throw Error(
            "component index mismatch (expected [" +
              r +
              "], lift called from [" +
              a.componentIdx +
              "])",
          );
        var t = a.vals[0];
        if (t == null) throw Error("missing resource");
        var i = a.lowerResource ? a.lowerResource(t, o) : n(t);
        ((a.vals[0] = i), Zr(e, a));
      };
    }
    function fo(e, t) {
      var n = t.componentIdx,
        r = t.futureTableIdx,
        o = t.elemMeta;
      return function (a) {
        var t = a.vals[0];
        if (!t) throw Error("missing external future value");
        Qr(t) || (t = Promise.resolve(t));
        var i = t[e.resourceRep],
          l;
        if (i) {
          var s = e.futures.get(i);
          if (!s)
            throw Error("missing host future with global rep [" + i + "]");
          l = s.returnToGuest();
        } else {
          var u = ie(e.lookup, n);
          if (!u) throw Error("missing async state for component [" + n + "]");
          o.stringEncoding = "utf8";
          var c = ur(e.creation, u, { tableIdx: r, elemMeta: o }),
            d = c.writeEnd,
            m = c.readEnd,
            p = Kr(e.injection, {
              promise: t,
              stringEncoding: o.stringEncoding,
              hostWriteEnd: d,
            });
          (m.setHostInjectFn(p), (l = m.waitableIdx()));
        }
        return (
          a.storagePtr !== void 0 &&
            a.storagePtr !== null &&
            ((a.vals[0] = l), Zr(e.numeric, a)),
          l
        );
      };
    }
    function go(e, t) {
      var n = t.componentIdx,
        r = t.streamTableIdx,
        o = t.elemMeta;
      return function (a) {
        var t = a.vals[0];
        if (!t) throw Error("missing external stream value");
        var i, l;
        if (t instanceof e.lowerable.Stream) {
          i = t[e.resourceRep];
          var s = e.streams.get(i);
          if (!s || !(s instanceof e.InternalStream))
            throw Error("failed to find internal stream with rep [" + i + "]");
          l = s.readEnd().waitableIdx();
        } else if (qr(e.lowerable, t))
          if (((i = t[e.resourceRep]), i)) {
            var u = e.streams.get(i);
            if (!u)
              throw Error("missing host stream with global rep [" + i + "]");
            l = u.returnToGuest();
          } else {
            var c = ie(e.lookup, n);
            if (!c)
              throw Error("missing async state for component [" + n + "]");
            var d = rr(e.creation, c, { tableIdx: r, elemMeta: o }),
              m = d.writeEnd,
              p = d.readEnd,
              _ = Ur(e.source, t),
              f = Vr(e.injection, { readFn: _, hostWriteEnd: m, readEnd: p });
            (p.setHostInjectFn(f),
              p.setHostDropFn(_.drop),
              (l = p.waitableIdx()));
          }
        else
          throw Error("object does not conform to supported stream interfaces");
        return (
          a.storagePtr !== void 0 &&
            a.storagePtr !== null &&
            ((a.vals[0] = l), Zr(e.numeric, a)),
          l
        );
      };
    }
    var ho;
    function yo() {
      var e = (function () {
        function e(e, t, n, r) {
          if (
            ((this._private_$1d = !1),
            (this._private_$19 = !1),
            (this._private_$35 = 0),
            (this._private_$1a = e),
            (this._private_$87 = t),
            typeof n != "function")
          )
            throw TypeError("future start operation must be a function");
          ((this._private_$83 = n),
            (this._private_$1c = r),
            (this._private_$90 = this._private_then.bind(this)));
        }
        var t = e.prototype;
        return (
          (t._private_read = function () {
            return (
              this._private_$7e ||
                (this._private_$7e = Promise.resolve().then(this._private_$83)),
              this._private_$7e
            );
          }),
          (t.resolveAsValue = function (t) {
            this._private_$35++;
            try {
              t(this);
            } finally {
              this._private_$35--;
            }
          }),
          (t._private_deliver = function (t, n) {
            if (
              typeof n == "object" &&
              n &&
              "_private_$87" in n &&
              n._private_$87 === this._private_$87
            ) {
              n.resolveAsValue(t);
              return;
            }
            t(n);
          }),
          (t._private_then = function (t, n) {
            var e = this,
              r = function () {
                return Error("future was dropped");
              };
            return (
              this._private_$1d ? Promise.reject(r()) : this._private_read()
            ).then(function (o) {
              if (e._private_$1d) {
                if (typeof n == "function") return n(r());
                throw r();
              }
              return ((e._private_$19 = !0), e._private_deliver(t, o.value));
            }, n);
          }),
          (t._private_drop = function () {
            var e,
              t,
              n = this;
            this._private_$1d ||
              ((this._private_$1d = !0),
              (e = this._private_$1c) == null || e.call(this),
              (t = this._private_$7e) == null ||
                t.then(
                  function (e) {
                    n._private_$19 || zt(n._private_$1a, e.value);
                  },
                  function () {},
                ));
          }),
          babelHelpers.createClass(e, [
            {
              key: "then",
              get: function () {
                return this._private_$35 === 0 ? this._private_$90 : void 0;
              },
            },
          ])
        );
      })();
      return (
        function () {
          ho = function (t) {
            return t._private_drop();
          };
        }.call(e),
        e
      );
    }
    var Co;
    function bo(e) {
      var t = Co != null ? Co : (Co = yo()),
        n = {},
        r = (function (t) {
          function r(r, o) {
            return t.call(this, e, n, r, o) || this;
          }
          babelHelpers.inheritsLoose(r, t);
          var o = r.prototype;
          return (
            (o[e] = function () {
              ho(this);
            }),
            r
          );
        })(t);
      return r;
    }
    function vo(e, t) {
      if (
        !(t.buffer && t.componentIdx !== -1 && t.componentIdx != null) ||
        !t.hostHeld
      ) {
        var n = t.endHostWait;
        ((t.endHostWait = null), n == null || n());
        return;
      }
      if (!(t.endHostWait || e.storeTrap.stopped)) {
        var r = u(),
          o = r.promise,
          a = r.resolve;
        ((t.endHostWait = a),
          Promise.resolve(
            ee(
              e,
              function () {
                return o;
              },
              t.componentIdx,
            ),
          ).catch(Qe));
      }
    }
    function So(e, t) {
      var n,
        r = (function () {
          function r(e) {
            var t, r;
            if (
              ((this._private_$17 = n.CopyState.IDLE),
              (this._private_$1d = !1),
              !e.pendingBufferMeta ||
                ((this._private_$5f = e.pendingBufferMeta), !e.waitable))
            )
              throw Error("missing pending buffer");
            if (
              ((this._private_$98 = e.waitable),
              e.isPeerDroppedFn !== void 0 &&
                typeof e.isPeerDroppedFn != "function")
            )
              throw TypeError("isPeerDroppedFn must be a function");
            if (
              ((this._private_$47 =
                (t = e.isPeerDroppedFn) != null
                  ? t
                  : function () {
                      return !1;
                    }),
              e.notifyPeerDroppedFn !== void 0 &&
                typeof e.notifyPeerDroppedFn != "function")
            )
              throw TypeError("notifyPeerDroppedFn must be a function");
            this._private_$55 =
              (r = e.notifyPeerDroppedFn) != null ? r : function () {};
          }
          var o = r.prototype;
          return (
            (o.getWaitable = function () {
              return this._private_$98;
            }),
            (o.setWaitable = function (t) {
              this._private_$98 = t;
            }),
            (o.setCopyState = function (t) {
              this._private_$17 = t;
            }),
            (o.getCopyState = function () {
              return this._private_$17;
            }),
            (o.isDoneState = function () {
              return this.getCopyState() === n.CopyState.DONE;
            }),
            (o.isCancelledState = function () {
              return this.getCopyState() === n.CopyState.CANCELLED;
            }),
            (o.isIdleState = function () {
              return this.getCopyState() === n.CopyState.IDLE;
            }),
            (o.isCopying = function () {
              switch (this._private_$17) {
                case n.CopyState.IDLE:
                case n.CopyState.DONE:
                  return !1;
                case n.CopyState.SYNC_COPYING:
                case n.CopyState.ASYNC_COPYING:
                case n.CopyState.CANCELLING_COPY:
                  return !0;
                default:
                  throw Error("invalid/unknown copying state");
              }
            }),
            (o.setPendingBufferMeta = function (t) {
              var e = t.componentIdx,
                n = t.buffer,
                r = t.isWrite,
                o = t.onCopyDoneFn;
              ((this._private_$5f.componentIdx = e),
                (this._private_$5f.buffer = n),
                (this._private_$5f.isWrite = r),
                (this._private_$5f.onCopyDoneFn = o),
                this._private_trackHostWait());
            }),
            (o.markHostHeld = function () {
              ((this._private_$5f.hostHeld = !0),
                this._private_trackHostWait());
            }),
            (o.clearHostHeld = function () {
              ((this._private_$5f.hostHeld = !1),
                this._private_trackHostWait());
            }),
            (o._private_trackHostWait = function () {
              t && vo(t, this._private_$5f);
            }),
            (o.resetPendingBufferMeta = function () {
              this.setPendingBufferMeta({
                componentIdx: null,
                buffer: null,
                isWrite: null,
                onCopyDoneFn: null,
              });
            }),
            (o.getPendingBufferMeta = function () {
              return this._private_$5f;
            }),
            (o.resetAndNotifyPending = function (t) {
              var e = this._private_$5f.onCopyDoneFn;
              (this.resetPendingBufferMeta(), e && e(t));
            }),
            (o.setPendingEvent = function (t) {
              if (!this._private_$98) throw Error("missing/invalid waitable");
              this._private_$98.setPendingEvent(t);
            }),
            (o.hasPendingEvent = function () {
              if (!this._private_$98) throw Error("missing/invalid waitable");
              return this._private_$98.hasPendingEvent();
            }),
            (o.isInSet = function () {
              if (!this._private_$98) throw Error("missing/invalid waitable");
              return this._private_$98.isInSet();
            }),
            (o.getPendingEvent = function () {
              if (!this._private_$98) throw Error("missing/invalid waitable");
              return this._private_$98.getPendingEvent();
            }),
            (o.isDropped = function () {
              return this._private_$1d;
            }),
            (o.isPeerDropped = function () {
              return this._private_$47();
            }),
            (o.notifyDropped = function () {
              var t = this;
              if (
                !(
                  this.isDropped() ||
                  this.isDoneState() ||
                  this.hasPendingEvent()
                )
              ) {
                var r = this.isReadable() ? e.FUTURE_READ : e.FUTURE_WRITE;
                this.setPendingEvent(function () {
                  return (
                    t.setCopyState(n.CopyState.DONE),
                    {
                      code: r,
                      payload0: t.waitableIdx(),
                      payload1: n.CopyResult.DROPPED,
                    }
                  );
                });
              }
            }),
            (o.onInstanceStop = function () {
              this._private_$1d ||
                (this.resetPendingBufferMeta(),
                this.notifyDropped(),
                (this._private_$1d = !0),
                this._private_$55(),
                this._private_$98.drop());
            }),
            (o.drop = function () {
              if (this.isDropped()) throw Error("future already dropped");
              if (this._private_$5f.buffer) {
                if (!this._private_$5f.isWrite)
                  throw Error(
                    "non-writable pending buffer during drop (reader blocked)",
                  );
                this.resetAndNotifyPending(n.CopyResult.DROPPED);
              }
              ((this._private_$1d = !0),
                this._private_$55(),
                this._private_$98.drop());
            }),
            r
          );
        })();
      return (
        (r.CopyResult = { COMPLETED: 0, DROPPED: 1, CANCELLED: 2 }),
        (r.CopyState = {
          IDLE: 1,
          SYNC_COPYING: 2,
          ASYNC_COPYING: 3,
          CANCELLING_COPY: 4,
          DONE: 5,
        }),
        (n = r),
        r
      );
    }
    function Ro(e) {
      var t = e.FutureEnd,
        n = e.FutureValue,
        r = (function (r) {
          function o(e) {
            var t;
            if (((t = r.call(this, e) || this), !e.elemMeta))
              throw Error("missing/invalid element meta");
            if (((t._private_$1e = e.elemMeta), e.tableIdx === void 0))
              throw Error("missing index for future table idx");
            return (
              (t._private_$2c = e.tableIdx),
              (t._private_$3c = e.hostInjectFn),
              (t._private_$45 = e.hostOwned),
              t
            );
          }
          babelHelpers.inheritsLoose(o, r);
          var a = o.prototype;
          return (
            (a.isReadable = function () {
              return !0;
            }),
            (a.isWritable = function () {
              return !1;
            }),
            (a.setTarget = function (t) {
              this.target = t;
            }),
            (a.getElemMeta = function () {
              return babelHelpers.extends({}, this._private_$1e);
            }),
            (a.futureTableIdx = function () {
              return this._private_$2c;
            }),
            (a.setFutureTableIdx = function (t) {
              this._private_$2c = t;
            }),
            (a.globalFutureMapRep = function () {
              return this._private_$2e;
            }),
            (a.setGlobalFutureMapRep = function (t) {
              this._private_$2e = t;
            }),
            (a.waitableIdx = function () {
              return this.getWaitable().idx();
            }),
            (a.setWaitableIdx = function (t) {
              var e = this.getWaitable();
              (e.setIdx(t),
                e.setTarget(
                  "waitable for FutureReadableEnd (waitable [" + t + "])",
                ));
            }),
            (a.handle = function () {
              return this._private_$30;
            }),
            (a.setHandle = function (t) {
              this._private_$30 = t;
            }),
            (a.setHostInjectFn = function (t) {
              if (this._private_$3c)
                throw Error("host injection fn is already set");
              this._private_$3c = t;
            }),
            (a.promise = function () {
              var e = this;
              return this._private_$67
                ? this._private_$67
                : ((this._private_$67 = new n(
                    function () {
                      return e.hostRead({ stringEncoding: "utf8" });
                    },
                    function () {
                      return e.hostDrop();
                    },
                  )),
                  this._private_$67);
            }),
            (a.cancel = function () {
              this.resetAndNotifyPending(t.CopyResult.CANCELLED);
            }),
            (a._read = function (r) {
              var n = r.buffer,
                o = r.onCopyDoneFn,
                a = r.componentIdx;
              if (!n) throw Error("missing buffer for future read");
              if (this.isDropped())
                throw Error("cannot read from dropped future");
              if (n.remaining() !== 1)
                throw Error(
                  "invalid remaining values in buffer (expecetd one, received [" +
                    n.remaining() +
                    "]",
                );
              var i = this.getPendingBufferMeta();
              if (!i) throw Error("missing pending buffer metadata");
              if (!i.buffer) {
                this.setPendingBufferMeta({
                  buffer: n,
                  componentIdx: a,
                  isWrite: !1,
                  onCopyDoneFn: o,
                });
                return;
              }
              if (
                a === i.componentIdx &&
                a !== -1 &&
                !(this._private_$1e.isNone || this._private_$1e.isNumeric)
              )
                throw new e.RuntimeError(
                  "cannot read from and write to intra-component future",
                );
              var l = n.componentIdx() !== -1 && i.buffer.componentIdx() !== -1;
              (Et(i.buffer, n, 1, { transferResources: l }),
                this.resetAndNotifyPending(t.CopyResult.COMPLETED),
                o(t.CopyResult.COMPLETED));
            }),
            (a.guestRead = function (r) {
              var n,
                o,
                a = this,
                i = r.componentIdx,
                l = r.stringEncoding,
                s = r.memory,
                u = r.realloc,
                c = r.ptr,
                d = r.data,
                m = babelHelpers.extends(
                  {},
                  (n = r.elemMeta) != null ? n : this._private_$1e,
                  {
                    stringEncoding:
                      l != null ? l : this._private_$1e.stringEncoding,
                    getReallocFn:
                      (o = r.getReallocFn) != null
                        ? o
                        : this._private_$1e.getReallocFn,
                  },
                );
              if (m.isBorrowed)
                throw Error("cannot call future.read on a borrow");
              var p = r.buffer;
              p ||
                (p = e.buffers.createBuffer({
                  componentIdx: i,
                  memory: s,
                  realloc: u,
                  start: c,
                  data: d,
                  count: 1,
                  isReadable: this.isWritable(),
                  isWritable: this.isReadable(),
                  elemMeta: m,
                }).buffer);
              var _ = function (r) {
                  if (p.remaining() === 0) {
                    if (r !== t.CopyResult.COMPLETED)
                      throw Error(
                        "invalid buffer state, expected zero remaining post-completion",
                      );
                  } else if (r === t.CopyResult.COMPLETED)
                    throw Error(
                      "invalid buffer state, expected 1 remaining post-completion",
                    );
                  return (
                    r === t.CopyResult.DROPPED || r === t.CopyResult.COMPLETED
                      ? a.setCopyState(t.CopyState.DONE)
                      : a.setCopyState(t.CopyState.IDLE),
                    {
                      code: e.events.FUTURE_READ,
                      payload0: a.waitableIdx(),
                      payload1: r,
                    }
                  );
                },
                f = this.isReadable(),
                g = function (n) {
                  if (n === t.CopyResult.DROPPED && f)
                    throw Error("cannot read from a dropped future");
                  a.setPendingEvent(function () {
                    return _(n);
                  });
                },
                h;
              return (
                this._private_$3c &&
                  (h = this._private_$3c({ count: 1, componentIdx: i })),
                this._read({ buffer: p, onCopyDoneFn: g, componentIdx: i }),
                h &&
                  h.then(
                    function (e) {
                      return e();
                    },
                    function (e) {
                      return a.setPendingEvent(function () {
                        throw e;
                      });
                    },
                  ),
                { buffer: p }
              );
            }),
            (a.hostRead = async function (r) {
              var n = this;
              if (e.storeTrap.stopped) throw e.storeTrap.error;
              var o = r.stringEncoding,
                a = await this.guestRead({
                  stringEncoding: o,
                  isAsync: !0,
                  data: [],
                  componentIdx: -1,
                }),
                i = a.buffer;
              if (
                !this.hasPendingEvent() &&
                (this.setCopyState(t.CopyState.ASYNC_COPYING),
                await new Promise(function (e) {
                  var t = setInterval(function () {
                    (!n.hasPendingEvent() && !n.isDropped()) ||
                      (clearInterval(t), e());
                  });
                }),
                !this.hasPendingEvent())
              )
                throw Error("future dropped while being read");
              var l = this.getPendingEvent(),
                s = l.code,
                u = l.payload0,
                c = l.payload1;
              if (s !== e.events.FUTURE_READ)
                throw Error(
                  "mismatched event code [" + s + "] for host future read",
                );
              if (u !== this.waitableIdx())
                throw Error("mismatched future end index");
              if (c === t.CopyResult.DROPPED && e.storeTrap.stopped)
                throw e.storeTrap.error;
              var d = i.read(1);
              if (d.length !== 1) throw Error("multiple results from future");
              var m = this.getWaitable().componentIdx();
              return (
                m !== -1 && (await ie(e.lookup, m).waitForExclusiveRelease()),
                { value: d[0] }
              );
            }),
            (a.hostDrop = function () {
              if (!this.isDropped()) {
                var e = this.getPendingBufferMeta();
                (e.buffer && !e.isWrite && this.resetPendingBufferMeta(),
                  this.drop());
              }
            }),
            (a.drop = function () {
              var e;
              (r.prototype.drop.call(this),
                (e = this._private_$3c) == null || e.drop == null || e.drop());
            }),
            (a.onInstanceStop = function () {
              var e;
              this.isDropped() ||
                (r.prototype.onInstanceStop.call(this),
                (e = this._private_$3c) == null || e.drop == null || e.drop());
            }),
            o
          );
        })(t);
      return r;
    }
    function Lo(e) {
      var t = e.FutureEnd,
        n = e.FutureValue,
        r = (function (r) {
          function o(e) {
            var t;
            if (((t = r.call(this, e) || this), !e.elemMeta))
              throw Error("missing/invalid element meta");
            if (((t._private_$1e = e.elemMeta), e.tableIdx === void 0))
              throw Error("missing index for future table idx");
            return (
              (t._private_$2c = e.tableIdx),
              (t._private_$3c = e.hostInjectFn),
              (t._private_$45 = e.hostOwned),
              t
            );
          }
          babelHelpers.inheritsLoose(o, r);
          var a = o.prototype;
          return (
            (a.isReadable = function () {
              return !1;
            }),
            (a.isWritable = function () {
              return !0;
            }),
            (a.setTarget = function (t) {
              this.target = t;
            }),
            (a.getElemMeta = function () {
              return babelHelpers.extends({}, this._private_$1e);
            }),
            (a.futureTableIdx = function () {
              return this._private_$2c;
            }),
            (a.setFutureTableIdx = function (t) {
              this._private_$2c = t;
            }),
            (a.globalFutureMapRep = function () {
              return this._private_$2e;
            }),
            (a.setGlobalFutureMapRep = function (t) {
              this._private_$2e = t;
            }),
            (a.waitableIdx = function () {
              return this.getWaitable().idx();
            }),
            (a.setWaitableIdx = function (t) {
              var e = this.getWaitable();
              (e.setIdx(t),
                e.setTarget(
                  "waitable for FutureWritableEnd (waitable [" + t + "])",
                ));
            }),
            (a.handle = function () {
              return this._private_$30;
            }),
            (a.setHandle = function (t) {
              this._private_$30 = t;
            }),
            (a.setHostInjectFn = function (t) {
              if (this._private_$3c)
                throw Error("host injection fn is already set");
              this._private_$3c = t;
            }),
            (a.promise = function () {
              var e = this;
              return this._private_$67
                ? this._private_$67
                : ((this._private_$67 = new n(function () {
                    return e.hostRead({ stringEncoding: "utf8" });
                  })),
                  this._private_$67);
            }),
            (a.cancel = function () {
              this.resetAndNotifyPending(t.CopyResult.CANCELLED);
            }),
            (a._write = function (r) {
              var n = r.buffer,
                o = r.onCopyDoneFn,
                a = r.componentIdx;
              if (!n) throw Error("missing buffer for future write");
              if (n.remaining() !== 1)
                throw Error("invalid remaining capacity for pending buffer");
              if (this.isDropped())
                throw Error("cannot write to dropped future");
              if (this.isPeerDropped()) {
                o(t.CopyResult.DROPPED);
                return;
              }
              var i = this.getPendingBufferMeta();
              if (!i) throw Error("missing pending buffer metadata");
              if (!i.buffer) {
                this.setPendingBufferMeta({
                  buffer: n,
                  componentIdx: a,
                  isWrite: !0,
                  onCopyDoneFn: o,
                });
                return;
              }
              if (
                a === i.componentIdx &&
                a !== -1 &&
                !(this._private_$1e.isNone || this._private_$1e.isNumeric)
              )
                throw new e.RuntimeError(
                  "cannot read from and write to intra-component future",
                );
              var l = n.componentIdx() !== -1 && i.buffer.componentIdx() !== -1;
              (Et(n, i.buffer, 1, { transferResources: l }),
                this.resetAndNotifyPending(t.CopyResult.COMPLETED),
                o(t.CopyResult.COMPLETED));
            }),
            (a.guestWrite = function (r) {
              var n,
                o,
                a = this,
                i = r.componentIdx,
                l = r.stringEncoding,
                s = r.memory,
                u = r.realloc,
                c = r.ptr,
                d = r.data,
                m = babelHelpers.extends(
                  {},
                  (n = r.elemMeta) != null ? n : this._private_$1e,
                  {
                    stringEncoding:
                      l != null ? l : this._private_$1e.stringEncoding,
                    getReallocFn:
                      (o = r.getReallocFn) != null
                        ? o
                        : this._private_$1e.getReallocFn,
                  },
                );
              if (m.isBorrowed)
                throw Error("cannot call future.read on a borrow");
              var p = r.buffer;
              p ||
                (p = e.buffers.createBuffer({
                  componentIdx: i,
                  memory: s,
                  realloc: u,
                  start: c,
                  data: d,
                  count: 1,
                  isReadable: this.isWritable(),
                  isWritable: this.isReadable(),
                  elemMeta: m,
                }).buffer);
              var _ = function (r) {
                  if (p.remaining() === 0) {
                    if (r !== t.CopyResult.COMPLETED)
                      throw Error(
                        "invalid buffer state, expected zero remaining post-completion",
                      );
                  } else if (r === t.CopyResult.COMPLETED)
                    throw Error(
                      "invalid buffer state, expected 1 remaining post-completion",
                    );
                  return (
                    r === t.CopyResult.DROPPED || r === t.CopyResult.COMPLETED
                      ? a.setCopyState(t.CopyState.DONE)
                      : a.setCopyState(t.CopyState.IDLE),
                    {
                      code: e.events.FUTURE_WRITE,
                      payload0: a.waitableIdx(),
                      payload1: r,
                    }
                  );
                },
                f = function (t) {
                  a.setPendingEvent(function () {
                    return _(t);
                  });
                };
              return (
                this._write({ buffer: p, onCopyDoneFn: f, componentIdx: i }),
                { buffer: p }
              );
            }),
            (a.hostWrite = async function (r) {
              var n = this,
                o = r.stringEncoding,
                a = r.value,
                i = r.getReallocFn,
                l = await this.guestWrite({
                  stringEncoding: o,
                  getReallocFn: i,
                  isAsync: !0,
                  data: [a],
                  componentIdx: -1,
                }),
                s = l.buffer;
              if (
                !this.hasPendingEvent() &&
                (this.setCopyState(t.CopyState.ASYNC_COPYING),
                await new Promise(function (e) {
                  var t = setInterval(function () {
                    n.hasPendingEvent() && (clearInterval(t), e());
                  });
                }),
                !this.hasPendingEvent())
              )
                throw Error("missing pending event after blocked future write");
              var u = this.getPendingEvent(),
                c = u.code,
                d = u.payload0,
                m = u.payload1;
              if (c !== e.events.FUTURE_WRITE)
                throw Error(
                  "mismatched event code [" + c + "] for host future write",
                );
              if (d !== this.waitableIdx())
                throw Error("mismatched future end index");
              return m === t.CopyResult.COMPLETED;
            }),
            (a.drop = function () {
              var t;
              if (this.isWritable() && !this.isDoneState())
                throw new e.RuntimeError(
                  "cannot drop future write end without first writing a value",
                );
              (r.prototype.drop.call(this),
                (t = this._private_$3c) == null || t.drop == null || t.drop());
            }),
            (a.onInstanceStop = function () {
              var e;
              this.isDropped() ||
                (r.prototype.onInstanceStop.call(this),
                (e = this._private_$3c) == null || e.drop == null || e.drop());
            }),
            o
          );
        })(t);
      return r;
    }
    function Eo() {
      var e = (function () {
        function e(e, t) {
          var n = this;
          if (((this._private_$5f = {}), !t.elemMeta))
            throw Error("missing/invalid future element metadata");
          if (t.tableIdx === void 0)
            throw Error("missing/invalid future table idx");
          if (!t.readWaitable) throw Error("missing/invalid read waitable");
          if (!t.writeWaitable) throw Error("missing/invalid write waitable");
          var r = t.tableIdx,
            o = t.elemMeta,
            a = t.readWaitable,
            i = t.writeWaitable;
          ((this._private_$1e = t.elemMeta),
            (this._private_$69 = new e.FutureReadableEnd({
              tableIdx: r,
              elemMeta: this._private_$1e,
              pendingBufferMeta: this._private_$5f,
              target: "future read end (@ init)",
              waitable: a,
              hostInjectFn: t.hostInjectFn,
              isPeerDroppedFn: function () {
                var e, t;
                return (e =
                  (t = n._private_$9d) == null ? void 0 : t.isDropped()) != null
                  ? e
                  : !1;
              },
              notifyPeerDroppedFn: function () {
                var e;
                return (e = n._private_$9d) == null
                  ? void 0
                  : e.notifyDropped();
              },
            })),
            (this._private_$9d = new e.FutureWritableEnd({
              tableIdx: r,
              elemMeta: this._private_$1e,
              pendingBufferMeta: this._private_$5f,
              target: "future write end (@ init)",
              waitable: i,
              hostOwned: !0,
              isPeerDroppedFn: function () {
                return n._private_$69.isDropped();
              },
              notifyPeerDroppedFn: function () {
                return n._private_$69.notifyDropped();
              },
            })));
        }
        var t = e.prototype;
        return (
          (t.onInstanceStop = function () {
            (this._private_$69.onInstanceStop(),
              this._private_$9d.onInstanceStop());
          }),
          (t.elemMeta = function () {
            return this._private_$1e;
          }),
          (t.readEnd = function () {
            return this._private_$69;
          }),
          (t.writeEnd = function () {
            return this._private_$9d;
          }),
          (t.globalFutureMapRep = function () {
            return this._private_$2e;
          }),
          (t.setGlobalFutureMapRep = function (t) {
            ((this._private_$2e = t),
              this._private_$69.setGlobalFutureMapRep(t),
              this._private_$9d.setGlobalFutureMapRep(t));
          }),
          e
        );
      })();
      return e;
    }
    var ko;
    function Io(e) {
      var t = ko != null ? ko : (ko = Eo()),
        n = (function (t) {
          function n(n) {
            return t.call(this, e, n) || this;
          }
          return (babelHelpers.inheritsLoose(n, t), n);
        })(t);
      return n;
    }
    function To(e) {
      var t,
        n = e.events,
        r = (function () {
          function r(e) {
            var n, r;
            ((this._private_$6e = null),
              (this._private_$17 = t.CopyState.IDLE),
              (this._private_$61 = []),
              (this._private_$1d = !1));
            var o = e.tableIdx;
            if (o === void 0 || typeof o != "number")
              throw TypeError("missing table idx [" + o + "]");
            if (o < 0 || o > 2147483647)
              throw TypeError("invalid  tableIdx [" + o + "]");
            if (!e.waitable) throw Error("missing/invalid waitable");
            if (
              ((this._private_$89 = e.tableIdx),
              (this._private_$98 = e.waitable),
              !e.elemMeta)
            )
              throw Error("missing/invalid element meta");
            if (((this._private_$1e = e.elemMeta), !e.pendingBufferMeta))
              throw Error("missing/invalid shared pending buffer meta");
            if (
              ((this._private_$5f = e.pendingBufferMeta),
              e.isPeerDroppedFn !== void 0 &&
                typeof e.isPeerDroppedFn != "function")
            )
              throw TypeError("isPeerDroppedFn must be a function");
            if (
              e.notifyPeerDroppedFn !== void 0 &&
              typeof e.notifyPeerDroppedFn != "function"
            )
              throw TypeError("notifyPeerDroppedFn must be a function");
            ((this._private_$47 =
              (n = e.isPeerDroppedFn) != null
                ? n
                : function () {
                    return !1;
                  }),
              (this._private_$55 =
                (r = e.notifyPeerDroppedFn) != null ? r : function () {}),
              (this.target = e.target));
          }
          var o = r.prototype;
          return (
            (o.streamTableIdx = function () {
              return this._private_$89;
            }),
            (o.setStreamTableIdx = function (t) {
              this._private_$89 = t;
            }),
            (o.handle = function () {
              return this._private_$30;
            }),
            (o.setHandle = function (t) {
              this._private_$30 = t;
            }),
            (o.globalStreamMapRep = function () {
              return this._private_$2f;
            }),
            (o.setGlobalStreamMapRep = function (t) {
              this._private_$2f = t;
            }),
            (o.waitableIdx = function () {
              return this.getWaitable().idx();
            }),
            (o.setWaitableIdx = function (t) {
              var e = this.getWaitable();
              (e.setIdx(t),
                e.setTarget(
                  "waitable for " +
                    (this.isReadable() ? "read" : "write") +
                    " end (waitable [" +
                    t +
                    "])",
                ));
            }),
            (o.setHostInjectFn = function (t) {
              if (this._private_$3c)
                throw Error("host injection fn is already set");
              this._private_$3c = t;
            }),
            (o.setHostDropFn = function (t) {
              if (this._private_$3b) throw Error("host drop fn is already set");
              this._private_$3b = t;
            }),
            (o.setHostCancelFn = function (t) {
              this._private_$39 = t;
            }),
            (o.hasHostInject = function () {
              return !!this._private_$3c;
            }),
            (o.getElemMeta = function () {
              return babelHelpers.extends({}, this._private_$1e);
            }),
            (o.takeRejectedLength = function () {
              var e = this._private_$6e;
              return ((this._private_$6e = null), e);
            }),
            (o.setRejectedLength = function (t) {
              this._private_$6e = t;
            }),
            (o.isDoneState = function () {
              return this.getCopyState() === t.CopyState.DONE;
            }),
            (o.isIdleState = function () {
              return this.getCopyState() === t.CopyState.IDLE;
            }),
            (o.setTarget = function (t) {
              this.target = t;
            }),
            (o.getWaitable = function () {
              return this._private_$98;
            }),
            (o.setCopyState = function (t) {
              this._private_$17 = t;
            }),
            (o.getCopyState = function () {
              return this._private_$17;
            }),
            (o.isCopying = function () {
              switch (this._private_$17) {
                case t.CopyState.IDLE:
                case t.CopyState.DONE:
                  return !1;
                case t.CopyState.SYNC_COPYING:
                case t.CopyState.ASYNC_COPYING:
                case t.CopyState.CANCELLING_COPY:
                  return !0;
                default:
                  throw Error("invalid/unknown copying state");
              }
            }),
            (o.setPendingEvent = function (t) {
              this._private_$98.setPendingEvent(t);
              for (var e of this._private_$61.splice(0)) e();
            }),
            (o.waitForPendingEvent = async function () {
              var e = this;
              do
                (this.hasPendingEvent() ||
                  (await new Promise(function (t) {
                    return e._private_$61.push(t);
                  })),
                  await w());
              while (!this.hasPendingEvent());
            }),
            (o.hasPendingEvent = function () {
              return this._private_$98.hasPendingEvent();
            }),
            (o.isInSet = function () {
              return this._private_$98.isInSet();
            }),
            (o.getPendingEvent = function () {
              return this._private_$98.getPendingEvent();
            }),
            (o.isDropped = function () {
              return this._private_$1d;
            }),
            (o.isPeerDropped = function () {
              return this._private_$47();
            }),
            (o.notifyDropped = function () {
              var e = this;
              if (
                !(
                  this.isDropped() ||
                  this.isDoneState() ||
                  this.hasPendingEvent()
                )
              ) {
                var r = this.isReadable() ? n.STREAM_READ : n.STREAM_WRITE;
                this.setPendingEvent(function () {
                  return (
                    e.setCopyState(t.CopyState.DONE),
                    {
                      code: r,
                      payload0: e.waitableIdx(),
                      payload1: t.CopyResult.DROPPED,
                    }
                  );
                });
              }
            }),
            (o._private_setupCopy = function (r) {
              var n,
                o = r.memory,
                a = r.ptr,
                i = r.count,
                l = r.eventCode,
                s = r.componentIdx;
              if (l === void 0) throw Error("missing/invalid event code");
              var u = r.buffer;
              if (this.isCopying())
                throw new e.RuntimeError(
                  "cannot have concurrent operations active on a future/stream",
                );
              if (this.getCopyState() !== t.CopyState.IDLE)
                throw Error("stream copy state is not idle");
              var c = (n = r.elemMeta) != null ? n : this.getElemMeta();
              if (c.isBorrowed)
                throw Error("borrowed types cannot be sent over streams");
              if (!u) {
                var d = e.buffers.createBuffer({
                  componentIdx: s,
                  memory: o,
                  start: a,
                  count: i,
                  isReadable: this.isWritable(),
                  isWritable: this.isReadable(),
                  elemMeta: c,
                });
                ((u = d.buffer),
                  u.setTarget(
                    "component [" +
                      s +
                      "] " +
                      (this.isReadable()
                        ? "StreamReadableEnd"
                        : "StreamWritableEnd") +
                      " buffer (id [" +
                      d.id +
                      "], count [" +
                      i +
                      "], eventCode [" +
                      l +
                      "])",
                  ));
              }
              var m = this,
                p = function (r, o, a) {
                  if (
                    (o && o(),
                    r === t.CopyResult.COMPLETED &&
                      m.getCopyState() === t.CopyState.CANCELLING_COPY &&
                      !m.hasHostInject() &&
                      (r = t.CopyResult.CANCELLED),
                    r === t.CopyResult.DROPPED
                      ? m.setCopyState(t.CopyState.DONE)
                      : m.setCopyState(t.CopyState.IDLE),
                    r < 0 || r >= 16)
                  )
                    throw Error("unsupported stream copy result [" + r + "]");
                  if (u.processed >= e.ManagedBuffer.MAX_LENGTH)
                    throw Error(
                      "processed count [" +
                        u.processed +
                        "] greater than max length",
                    );
                  if (u.capacity > Math.pow(2, 28))
                    throw Error("buffer uses reserved space");
                  var n = (Number(u.processed) << 4) | r,
                    i = { code: l, payload0: m.waitableIdx(), payload1: n };
                  return (a !== void 0 && (i.rejectedLength = a), i);
                },
                _ = function (n, r) {
                  (r === void 0 && (r = t.CopyResult.COMPLETED),
                    m.setPendingEvent(function () {
                      return p(r, n);
                    }));
                },
                f = function (t, n) {
                  m.setPendingEvent(function () {
                    return p(t, void 0, n);
                  });
                };
              return { buffer: u, onCopyFn: _, onCopyDoneFn: f };
            }),
            (o.copy = function (r) {
              var n = this,
                o = r.isAsync,
                a = r.memory,
                i = r.componentIdx,
                l = r.ptr,
                s = r.count,
                u = r.eventCode,
                c = r.stringEncoding,
                d = r.rejectLength,
                m = r.elemMeta,
                p = r.dropAfterCopy,
                _ = r.deferSyncFinish;
              if (u === void 0) throw TypeError("missing/invalid event code");
              var f = m
                ? babelHelpers.extends({}, m, {
                    payloadTypeName: this._private_$1e.payloadTypeName,
                  })
                : this._private_$1e;
              if (
                (f.stringEncoding === void 0 && c && (f.stringEncoding = c),
                f.stringEncoding && c && f.stringEncoding !== c)
              )
                throw Error(
                  "inconsistent string encoding (previously [" +
                    f.stringEncoding +
                    "], now [" +
                    c +
                    "])",
                );
              if (
                (r.getReallocFn &&
                  f.getReallocFn === void 0 &&
                  (f.getReallocFn = r.getReallocFn),
                this.isCopying())
              )
                throw new e.RuntimeError(
                  "cannot have concurrent operations active on a future/stream",
                );
              if (this.hasPendingEvent()) {
                var g = this.getPendingEvent();
                if (g.code !== u || g.payload0 !== this.waitableIdx())
                  throw Error("invalid pending event during stream operation");
                return this.isWritable() && this.isPeerDropped()
                  ? (this.setCopyState(t.CopyState.DONE),
                    (g.payload1 & -16) | t.CopyResult.DROPPED)
                  : g.payload1;
              }
              if (this.isDropped() || this.isPeerDropped()) {
                if (this._private_$5f.onCopyDoneFn) {
                  var h = this._private_$5f.onCopyDoneFn;
                  ((this._private_$5f.onCopyDoneFn = null),
                    h(t.CopyResult.DROPPED));
                }
                return (
                  this.setCopyState(t.CopyState.DONE),
                  t.CopyResult.DROPPED
                );
              }
              var y = this._private_setupCopy({
                  memory: a,
                  eventCode: u,
                  componentIdx: i,
                  ptr: l,
                  count: s,
                  buffer: r.buffer,
                  elemMeta: f,
                }),
                C = y.buffer,
                b = y.onCopyFn,
                v = y.onCopyDoneFn,
                S = this.isReadable() && !!this._private_$3c;
              this._transfer({
                buffer: C,
                onCopyFn: b,
                onCopyDoneFn: v,
                componentIdx: i,
                rejectLength: d,
                dropAfterCopy: p,
              });
              var R;
              S && (R = this._private_$3c({ count: s, componentIdx: i }));
              var L = function () {
                var e = n.getPendingEvent();
                if (!e) throw Error("unexpectedly missing pending event");
                if (
                  e.code === void 0 ||
                  e.payload0 === void 0 ||
                  e.payload1 === void 0
                )
                  throw Error("unexpectedly malformed event");
                var r = e.code,
                  o = e.payload0,
                  a = e.payload1,
                  i = n.getWaitable().idx();
                if (r !== u || o !== i || a === 4294967295)
                  throw Error(
                    "invalid event code/event during stream operation",
                  );
                return (
                  e.rejectedLength !== void 0 &&
                    (n._private_$6e = e.rejectedLength),
                  n.isWritable() && n.isPeerDropped()
                    ? (n.setCopyState(t.CopyState.DONE),
                      (a & -16) | t.CopyResult.DROPPED)
                    : a
                );
              };
              if (!this.hasPendingEvent()) {
                if (o)
                  return (
                    this.setCopyState(t.CopyState.ASYNC_COPYING),
                    R &&
                      R.then(
                        function (e) {
                          return e();
                        },
                        function (e) {
                          return n.setPendingEvent(function () {
                            throw e;
                          });
                        },
                      ),
                    hn
                  );
                this.setCopyState(t.CopyState.SYNC_COPYING);
                var E = he(e.taskLookup, i);
                if (!E)
                  throw Error(
                    "missing task meta for component idx [" + i + "]",
                  );
                var k = E.task;
                if (!k) throw Error("missing task task from task meta");
                var I = this;
                return rn(
                  this._private_$98,
                  k.suspendUntil({
                    readyFn: function () {
                      return I.hasPendingEvent();
                    },
                  }),
                ).then(async function () {
                  return (
                    _ && (await Promise.resolve()),
                    R
                      ? R.then(function (e) {
                          return (e(), L());
                        })
                      : L()
                  );
                });
              }
              return R
                ? o
                  ? (R.then(
                      function (e) {
                        return e();
                      },
                      function (e) {
                        return n.setPendingEvent(function () {
                          throw e;
                        });
                      },
                    ),
                    L())
                  : R.then(function (e) {
                      return (e(), L());
                    })
                : L();
            }),
            (o.setPendingBufferMeta = function (t) {
              var e = t.componentIdx,
                n = t.buffer,
                r = t.onCopyFn,
                o = t.onCopyDoneFn,
                a = t.rejectLength,
                i = t.dropAfterCopy;
              ((this._private_$5f.componentIdx = e),
                (this._private_$5f.buffer = n),
                (this._private_$5f.onCopyFn = r),
                (this._private_$5f.onCopyDoneFn = o),
                (this._private_$5f.rejectLength = a),
                (this._private_$5f.dropAfterCopy = i),
                this._private_trackHostWait());
            }),
            (o.markHostHeld = function () {
              ((this._private_$5f.hostHeld = !0),
                this._private_trackHostWait());
            }),
            (o.clearHostHeld = function () {
              ((this._private_$5f.hostHeld = !1),
                this._private_trackHostWait());
            }),
            (o._private_trackHostWait = function () {
              vo(e.tracking, this._private_$5f);
            }),
            (o.resetPendingBufferMeta = function () {
              this.setPendingBufferMeta({
                componentIdx: null,
                buffer: null,
                onCopyFn: null,
                onCopyDoneFn: null,
                rejectLength: void 0,
                dropAfterCopy: !1,
              });
            }),
            (o.getPendingBufferMeta = function () {
              return this._private_$5f;
            }),
            (o.hasPendingBuffer = function () {
              return !!this._private_$5f.buffer;
            }),
            (o.resetAndNotifyPending = function (t) {
              var e = this._private_$5f.onCopyDoneFn;
              (this.resetPendingBufferMeta(), e && e(t));
            }),
            (o.cancel = function () {
              var n = this,
                r = (this._private_$e = Symbol()),
                o = function () {
                  n.isDropped() ||
                    n._private_$e !== r ||
                    n.getCopyState() !== t.CopyState.CANCELLING_COPY ||
                    n.hasPendingEvent() ||
                    (n._private_$39 != null && n._private_$39()) ||
                    n.resetAndNotifyPending(t.CopyResult.CANCELLED);
                };
              this._private_$3c
                ? ee(
                    e.tracking,
                    function () {
                      return new Promise(function (e) {
                        setTimeout(function () {
                          try {
                            o();
                          } finally {
                            e();
                          }
                        }, 0);
                      });
                    },
                    this._private_$98.componentIdx(),
                  )
                : o();
            }),
            (o.drop = function (n) {
              if ((n === void 0 && (n = {}), !this.isDropped())) {
                var e = this._private_$3b;
                ((this._private_$3b = null),
                  (this._private_$1d = !0),
                  this._private_$55(),
                  n.allowPendingEvent
                    ? this._private_$98.join(null)
                    : this._private_$98.drop(),
                  e && e(),
                  this.resetAndNotifyPending(t.CopyResult.DROPPED));
              }
            }),
            r
          );
        })();
      return (
        (r.CopyResult = { COMPLETED: 0, DROPPED: 1, CANCELLED: 2 }),
        (r.CopyState = {
          IDLE: 1,
          SYNC_COPYING: 2,
          ASYNC_COPYING: 3,
          CANCELLING_COPY: 4,
          DONE: 5,
        }),
        (t = r),
        r
      );
    }
    var Do;
    function xo() {
      var e = (function () {
        function e(e, t) {
          if (((this._private_$16 = e), t.globalRep === void 0))
            throw TypeError("missing host stream rep");
          if (((this[e.resourceRep] = t.globalRep), t.isReadable === void 0))
            throw TypeError("missing readable setting");
          if (((this._private_$48 = t.isReadable), t.isWritable === void 0))
            throw TypeError("missing writable setting");
          if (
            ((this._private_$49 = t.isWritable),
            this._private_$49 && t.writeFn === void 0)
          )
            throw TypeError("missing write fn");
          if (
            ((this._private_$9e = t.writeFn),
            this._private_$48 && t.readFn === void 0)
          )
            throw TypeError("missing read fn");
          ((this._private_$6a = t.readFn), (this._private_$1c = t.dropFn));
        }
        var t = e.prototype;
        return (
          (t.return = async function () {
            return (this[this._private_$16.disposeSymbol](), { done: !0 });
          }),
          (t.next = async function () {
            return this.read();
          }),
          (t.read = async function (t) {
            if (!this._private_$48)
              throw Error(
                "stream is not marked as readable and cannot be read from",
              );
            return this._private_$6a(t);
          }),
          (t.write = async function () {
            if (!this._private_$49)
              throw Error(
                "stream is not marked as writable and cannot be written to",
              );
            if (arguments.length !== 1)
              throw Error("only single object writes are currently supported");
            var e = arguments.length <= 0 ? void 0 : arguments[0];
            await this._private_$9e(e);
          }),
          e
        );
      })();
      return (
        function () {
          Do = function (t) {
            t._private_$1c == null || t._private_$1c();
          };
        }.call(e),
        e
      );
    }
    var $o;
    function Po(e) {
      var t = $o != null ? $o : ($o = xo()),
        n = (function (t, n, r) {
          function o(n) {
            return t.call(this, e, n) || this;
          }
          babelHelpers.inheritsLoose(o, t);
          var a = o.prototype;
          return (
            (a[n] = function () {
              return this;
            }),
            (a[r] = function () {
              Do(this);
            }),
            o
          );
        })(t, e.asyncIteratorSymbol, e.disposeSymbol);
      return n;
    }
    function No() {
      var e = (function () {
        function e(e, t) {
          if (
            ((this._private_rep = null),
            (this._private_$16 = e),
            t.componentIdx === void 0)
          )
            throw TypeError("missing component idx");
          if (((this._private_$15 = t.componentIdx), !t.payloadLiftFn))
            throw TypeError("missing payload lift fn");
          if (((this._private_$5d = t.payloadLiftFn), !t.payloadLowerFn))
            throw TypeError("missing payload lower fn");
          if (
            ((this._private_$5e = t.payloadLowerFn),
            t.streamEndWaitableIdx === void 0)
          )
            throw Error("missing stream idx");
          if (t.streamTableIdx === void 0)
            throw Error("missing stream table idx");
          ((this._private_$88 = t.streamEndWaitableIdx),
            (this._private_$89 = t.streamTableIdx));
        }
        var t = e.prototype;
        return (
          (t.setRep = function (t) {
            this._private_rep = t;
          }),
          (t.getStreamEndWaitableIdx = function () {
            return this._private_$88;
          }),
          (t.returnToGuest = function () {
            return (
              or(this._private_$16.ends, {
                tableIdx: this._private_$89,
                streamEndWaitableIdx: this._private_$88,
              }).clearHostHeld(),
              this._private_$88
            );
          }),
          (t.createUserStream = function () {
            if (this._private_rep === null)
              throw Error("unexpectedly missing rep for host stream");
            var e = or(this._private_$16.ends, {
              tableIdx: this._private_$89,
              streamEndWaitableIdx: this._private_$88,
            });
            if (e.isDoneState())
              throw new this._private_$16.RuntimeError(
                "cannot lift stream after being notified that the writable end dropped",
              );
            if (e.isInSet())
              throw new this._private_$16.RuntimeError(
                "cannot lift stream while it's in a waitable set",
              );
            return (
              e.markHostHeld(),
              new this._private_$16.Stream({
                isReadable: e.isReadable(),
                isWritable: e.isWritable(),
                globalRep: this._private_rep,
                readFn: async function (n) {
                  return await e.read(n);
                },
                writeFn: async function (n) {
                  await e.write(n);
                },
                dropFn: function () {
                  return e.drop({ allowPendingEvent: !0 });
                },
              })
            );
          }),
          e
        );
      })();
      return e;
    }
    var Mo;
    function wo(e) {
      var t = Mo != null ? Mo : (Mo = No()),
        n = (function (t) {
          function n(n) {
            return t.call(this, e, n) || this;
          }
          return (babelHelpers.inheritsLoose(n, t), n);
        })(t);
      return n;
    }
    function Ao() {
      var e = (function () {
        function e(e, t) {
          var n = this;
          if (((this._private_$5f = {}), !t.elemMeta))
            throw Error("missing/invalid stream element metadata");
          if (t.tableIdx === void 0)
            throw Error("missing/invalid stream table idx");
          if (!t.readWaitable) throw Error("missing/invalid read waitable");
          if (!t.writeWaitable) throw Error("missing/invalid write waitable");
          var r = t.tableIdx,
            o = t.elemMeta,
            a = t.readWaitable,
            i = t.writeWaitable;
          ((this._private_$1e = o),
            (this._private_$69 = new e.StreamReadableEnd({
              tableIdx: r,
              elemMeta: this._private_$1e,
              pendingBufferMeta: this._private_$5f,
              target: "stream read end (@ init)",
              waitable: a,
              isPeerDroppedFn: function () {
                var e, t;
                return (e =
                  (t = n._private_$9d) == null ? void 0 : t.isDropped()) != null
                  ? e
                  : !1;
              },
              notifyPeerDroppedFn: function () {
                var e;
                return (e = n._private_$9d) == null
                  ? void 0
                  : e.notifyDropped();
              },
            })),
            (this._private_$9d = new e.StreamWritableEnd({
              tableIdx: r,
              elemMeta: this._private_$1e,
              pendingBufferMeta: this._private_$5f,
              target: "stream write end (@ init)",
              waitable: i,
              isPeerDroppedFn: function () {
                return n._private_$69.isDropped();
              },
              notifyPeerDroppedFn: function () {
                return n._private_$69.notifyDropped();
              },
            })));
        }
        var t = e.prototype;
        return (
          (t.elemMeta = function () {
            return this._private_$1e;
          }),
          (t.globalStreamMapRep = function () {
            return this._private_$2f;
          }),
          (t.setGlobalStreamMapRep = function (t) {
            ((this._private_$2f = t),
              this._private_$69.setGlobalStreamMapRep(t),
              this._private_$9d.setGlobalStreamMapRep(t));
          }),
          (t.readEnd = function () {
            return this._private_$69;
          }),
          (t.writeEnd = function () {
            return this._private_$9d;
          }),
          (t.onInstanceStop = function () {
            (this._private_$69.onInstanceStop(),
              this._private_$9d.drop({ allowPendingEvent: !0 }));
          }),
          e
        );
      })();
      return e;
    }
    var Fo;
    function Oo(e) {
      var t = Fo != null ? Fo : (Fo = Ao()),
        n = (function (t) {
          function n(n) {
            return t.call(this, e, n) || this;
          }
          return (babelHelpers.inheritsLoose(n, t), n);
        })(t);
      return n;
    }
    function Bo() {
      var e = (function () {
        function e(e, t, n) {
          ((this._private_$1b = !1),
            (this._private_$80 = null),
            (this._private_$8e = 0),
            (this._private_$10 = []),
            (this._private_$34 = 0),
            (this._private_$64 = []),
            (this._private_$4b = 0),
            (this._private_$93 = e),
            (this._private_$6a = t),
            (this._private_$1e = n));
        }
        var t = e.prototype;
        return (
          (t.push = function (t) {
            return t.length === 0
              ? 0
              : (this._private_$10.push({ data: t, offset: 0 }),
                (this._private_$4b += t.length),
                t.length);
          }),
          (t.appendReadValue = function (t) {
            return t === void 0
              ? 0
              : this._private_$1e.isNumeric &&
                  (t instanceof ArrayBuffer && (t = new Uint8Array(t)),
                  Array.isArray(t) ||
                    (ArrayBuffer.isView(t) &&
                      "length" in t &&
                      typeof t.length == "number"))
                ? this.push(t)
                : this.push([t]);
          }),
          (t.readSource = function (t) {
            var e = this;
            if (this._private_$80) return this._private_$80;
            try {
              var n = this.readSourceOrPromise(t);
              return typeof n != "number"
                ? n
                : (this._private_$80 = Promise.resolve(n).finally(function () {
                    e._private_$80 = null;
                  }));
            } catch (t) {
              return (this._private_$80 = Promise.reject(t).finally(
                function () {
                  e._private_$80 = null;
                },
              ));
            }
          }),
          (t.readSourceOrPromise = function (t) {
            var e = this;
            if (this._private_$80) return this._private_$80;
            var n;
            try {
              var r = ee(
                this._private_$93,
                function () {
                  return e._private_$8e < 64
                    ? (n = e._private_$6a())
                    : (n = w().then(function () {
                        if (e._private_$93.storeTrap.stopped)
                          throw e._private_$93.storeTrap.error;
                        return e._private_$6a.dropped
                          ? { done: !0, value: void 0 }
                          : e._private_$6a();
                      }));
                },
                t,
              );
              return c(r)
                ? ((this._private_$8e = 0),
                  (this._private_$80 = Promise.resolve(r)
                    .then(
                      function (t) {
                        return e._private_acceptRead(t);
                      },
                      function (t) {
                        return e._private_failedRead(t, n);
                      },
                    )
                    .finally(function () {
                      e._private_$80 = null;
                    })))
                : (this._private_$8e++, this._private_acceptRead(r));
            } catch (e) {
              return this._private_failedRead(e, n);
            }
          }),
          (t._private_acceptRead = function (t) {
            if (this._private_$6a.dropped)
              return (
                zt(this._private_$93.symbolDispose, t.value),
                (this._private_$1b = !0),
                0
              );
            var e = this.appendReadValue(t.value);
            return ((this._private_$1b = !!t.done), e);
          }),
          (t._private_failedRead = function (t, n) {
            var e = this;
            if (!this._private_$93.storeTrap.stopped) throw t;
            return (
              Promise.resolve(n).then(
                function (t) {
                  return zt(
                    e._private_$93.symbolDispose,
                    t == null ? void 0 : t.value,
                  );
                },
                function () {},
              ),
              (this._private_$1b = !0),
              0
            );
          }),
          (t.prepend = function (t) {
            if (t.length !== 0) {
              var e =
                this._private_$64.length > 0
                  ? this._private_$64[this._private_$64.length - 1]
                  : this._private_$10[this._private_$34];
              (e &&
                e.offset !== 0 &&
                ((e.data = e.data.slice(e.offset)), (e.offset = 0)),
                this._private_$64.push({ data: t, offset: 0 }),
                (this._private_$4b += t.length));
            }
          }),
          (t.drainInto = function (t, n) {
            for (var e = 0, r = Math.min(n, this._private_$4b); r > 0; ) {
              for (
                var o = this._private_front(),
                  a = o.data,
                  i = Math.min(r, a.length - o.offset),
                  l = 0;
                l < i;
                l++
              )
                t.push(a[o.offset + l]);
              (this._private_advance(o, i), (e += i), (r -= i));
            }
            return e;
          }),
          (t.takeBytesView = function (t) {
            var e = this._private_front();
            if (!(!e || !(e.data instanceof Uint8Array))) {
              var n = Math.min(e.data.length - e.offset, t),
                r = e.data.subarray(e.offset, e.offset + n);
              return (this._private_advance(e, n), r);
            }
          }),
          (t.takeBytes = function (t, n) {
            var e = this._private_front();
            if (!(!e || !(e.data instanceof Uint8Array))) {
              var r = e.data.length - e.offset;
              if (!(r < t && !n)) {
                var o = Math.min(r, t),
                  a = new Uint8Array(e.data.subarray(e.offset, e.offset + o));
                return (this._private_advance(e, o), a);
              }
            }
          }),
          (t._private_front = function () {
            return this._private_$64.length > 0
              ? this._private_$64[this._private_$64.length - 1]
              : this._private_$10[this._private_$34];
          }),
          (t._private_advance = function (t, n) {
            if (
              ((t.offset += n),
              (this._private_$4b -= n),
              t.offset === t.data.length)
            ) {
              if (this._private_$64.length > 0) {
                this._private_$64.pop();
                return;
              }
              ((this._private_$10[this._private_$34++] = void 0),
                this._private_$34 === this._private_$10.length
                  ? ((this._private_$10 = []), (this._private_$34 = 0))
                  : this._private_$34 >= 1024 &&
                    this._private_$34 * 2 >= this._private_$10.length &&
                    ((this._private_$10 = this._private_$10.slice(
                      this._private_$34,
                    )),
                    (this._private_$34 = 0)));
            }
          }),
          babelHelpers.createClass(e, [
            {
              key: "length",
              get: function () {
                return this._private_$4b;
              },
            },
            {
              key: "done",
              get: function () {
                return this._private_$1b;
              },
            },
            {
              key: "sourceIsSync",
              get: function () {
                return !!this._private_$6a.sourceIsSync;
              },
            },
          ])
        );
      })();
      return e;
    }
    var Wo;
    function qo(e) {
      var t = Wo != null ? Wo : (Wo = Bo()),
        n = (function (t) {
          function n(n, r) {
            return t.call(this, e, n, r) || this;
          }
          return (babelHelpers.inheritsLoose(n, t), n);
        })(t);
      return n;
    }
    function Uo(e) {
      var t = e.StreamEnd,
        n = (function (n) {
          function r(e) {
            var t;
            return (
              (t = n.call(this, e) || this),
              (t._private_$79 = null),
              (t._private_$1f = !1),
              (t._private_$86 = null),
              (t._private_$40 = null),
              (t._private_$9c = null),
              (t._private_$1e = e.elemMeta),
              t
            );
          }
          babelHelpers.inheritsLoose(r, n);
          var o = r.prototype;
          return (
            (o.isReadable = function () {
              return !0;
            }),
            (o.isWritable = function () {
              return !1;
            }),
            (o.setHostSource = function (t) {
              if (this._private_$40) throw Error("host source is already set");
              this._private_$40 = t;
            }),
            (o.drop = function (t) {
              var e;
              (n.prototype.drop.call(this, t),
                (e = this._private_$9c) == null || e.call(this));
            }),
            (o.onInstanceStop = function () {
              (this.isDropped() ||
                this.isPeerDropped() ||
                this.isDoneState() ||
                (this._private_$86 = Object.assign(
                  Error("component instance has been stopped"),
                  { code: "ERR_COMPONENT_STOPPED" },
                )),
                this.drop({ allowPendingEvent: !0 }));
            }),
            (o.read = async function (r) {
              if ((r === void 0 && (r = 1), this._private_$1f))
                return { value: void 0, done: !0 };
              if (this._private_$86) throw this._private_$86;
              var n = this._private_readOpts(r),
                o = n.count,
                a = n.rejectLength,
                i = n.dropAfterCopy,
                l = u();
              if (this._private_$79)
                try {
                  var s = this._private_$79.promise;
                  ((this._private_$79 = l), await s);
                } catch (e) {}
              else this._private_$79 = l;
              var c = l.promise,
                d = l.resolve,
                m = l.reject;
              o = Math.min(o, e.ManagedBuffer.MAX_LENGTH);
              try {
                var p = this._private_$40;
                if (
                  p &&
                  this.isIdleState() &&
                  !this.hasPendingEvent() &&
                  !this.hasPendingBuffer() &&
                  !this.isDropped() &&
                  !this.isPeerDropped()
                ) {
                  var _ = await this._private_readHostSource(p, o, a, i);
                  return (
                    this._private_$79 === l && (this._private_$79 = null),
                    d(_),
                    _
                  );
                }
                var f = e.buffers.createBuffer({
                    componentIdx: -1,
                    count: o,
                    isReadable: !1,
                    isWritable: !0,
                    elemMeta: this._private_$1e,
                    data: [],
                  }),
                  g = f.id,
                  h = f.buffer;
                h.setTarget(
                  "host stream read buffer (id [" + g + "], count [" + o + "])",
                );
                var y;
                if (
                  ((y = await this.copy({
                    isAsync: !0,
                    count: o,
                    buffer: h,
                    eventCode: e.events.STREAM_READ,
                    componentIdx: -1,
                    rejectLength: a,
                    dropAfterCopy: i,
                  })),
                  y === 4294967295)
                ) {
                  await this.waitForPendingEvent();
                  var C = this.getPendingEvent();
                  if (!C)
                    throw Error(
                      "missing pending event after blocked stream read",
                    );
                  var b = C.code,
                    v = C.payload0,
                    S = C.payload1;
                  if (b !== e.events.STREAM_READ)
                    throw Error(
                      "mismatched event code [" + b + "] for host stream read",
                    );
                  if (v !== this.waitableIdx())
                    throw Error("invalid stream end index");
                  if (
                    (C.rejectedLength !== void 0 &&
                      this.setRejectedLength(C.rejectedLength),
                    (y = S),
                    y === 4294967295)
                  )
                    throw Error("unexpected double block during read");
                }
                var R = y & 15,
                  L = y >> 4,
                  E = this.getWaitable().componentIdx();
                if (
                  (E !== -1 &&
                    (await ie(e.lookup, E).waitForExclusiveRelease()),
                  R === t.CopyResult.DROPPED)
                )
                  if (this._private_$86) {
                    if (L === 0) throw this._private_$86;
                  } else this._private_$1f = !0;
                if (
                  (this._private_$79 === l && (this._private_$79 = null), L > 0)
                ) {
                  var k = this._private_$1e.typedArray,
                    I =
                      k === Uint8Array
                        ? h.readBytes == null
                          ? void 0
                          : h.readBytes(L)
                        : void 0,
                    T = I ? void 0 : h.read(L);
                  d({
                    value:
                      I != null
                        ? I
                        : k === void 0
                          ? o === 1
                            ? T[0]
                            : T
                          : new k(T),
                    done: !1,
                  });
                } else d({ value: void 0, done: !0 });
              } catch (e) {
                m(e);
              }
              var D = await c,
                x = this.takeRejectedLength();
              return (x !== null && (D.rejectedLength = x), D);
            }),
            (o._private_readHostSource = async function (n, r, o, a) {
              var e = this,
                i = n.values,
                l = this._private_$1e,
                s = l.typedArray,
                u = l.isNone,
                c = l.payloadTypeName,
                d = s === void 0 && c === "U8",
                m = [],
                p,
                _ = r,
                f = 0;
              this.setCopyState(t.CopyState.ASYNC_COPYING);
              try {
                for (
                  var g = async function () {
                      var t;
                      if (r === 0) {
                        if (i.length > 0)
                          return { v: { value: void 0, done: !0 } };
                      } else {
                        if ((s === Uint8Array || d) && m.length === 0) {
                          var n = d || !i.sourceIsSync || i.done;
                          if (
                            ((p =
                              i.takeBytes == null ? void 0 : i.takeBytes(_, n)),
                            p)
                          )
                            return 0;
                        }
                        if (
                          ((_ -= i.drainInto(m, _)),
                          _ === 0 || (m.length > 0 && !i.sourceIsSync))
                        )
                          return 0;
                      }
                      if (i.done) return 0;
                      var o =
                        (t =
                          i.readSourceOrPromise == null
                            ? void 0
                            : i.readSourceOrPromise(null)) != null
                          ? t
                          : i.readSource(null);
                      if (
                        (typeof o == "number"
                          ? ++f >= 64 && ((f = 0), await w())
                          : ((f = 0),
                            await new Promise(function (t, n) {
                              ((e._private_$9c = function () {
                                return t(void 0);
                              }),
                                o.then(t, n));
                            }).finally(function () {
                              e._private_$9c = null;
                            })),
                        e.isDropped())
                      ) {
                        if (e._private_$86) throw e._private_$86;
                        return { v: e._private_endHostSourceRead() };
                      }
                    },
                    h;
                  (h = await g()), h !== 0;
                )
                  if (h) return h.v;
                var y = p ? p.length : m.length;
                if (o !== void 0 && y > o)
                  return babelHelpers.extends(
                    {},
                    this._private_endHostSourceRead(),
                    { rejectedLength: y },
                  );
                var C = i.done && i.length === 0,
                  b = C || a ? this._private_endHostSourceRead() : void 0;
                return (
                  C && n.close(),
                  y === 0
                    ? b
                    : p
                      ? { value: p, done: !1 }
                      : (u && m.fill(null),
                        {
                          value: s === void 0 ? (r === 1 ? m[0] : m) : new s(m),
                          done: !1,
                        })
                );
              } finally {
                this.getCopyState() === t.CopyState.ASYNC_COPYING &&
                  this.setCopyState(t.CopyState.IDLE);
              }
            }),
            (o._private_endHostSourceRead = function () {
              return (
                (this._private_$1f = !0),
                this.setCopyState(t.CopyState.DONE),
                { value: void 0, done: !0 }
              );
            }),
            (o._private_readOpts = function (t) {
              var e,
                n =
                  t === void 0
                    ? 1
                    : typeof t == "number"
                      ? t
                      : t && typeof t == "object"
                        ? (e = t.count) != null
                          ? e
                          : 1
                        : void 0,
                r = t && typeof t == "object" ? t.rejectLength : void 0;
              if (n === void 0 || !Number.isInteger(n) || n < +(r === void 0))
                throw TypeError("invalid stream read count [" + n + "]");
              if (r !== void 0 && (!Number.isInteger(r) || r < 0))
                throw TypeError(
                  "invalid stream read reject length [" + r + "]",
                );
              return {
                count: n,
                rejectLength: r,
                dropAfterCopy:
                  t && typeof t == "object" ? t.dropAfterCopy === !0 : !1,
              };
            }),
            (o._transfer = function (r) {
              var n = this,
                o = r.buffer,
                a = r.onCopyDoneFn,
                i = r.onCopyFn,
                l = r.componentIdx,
                s = r.rejectLength,
                u = r.dropAfterCopy,
                c = this.getPendingBufferMeta();
              if (this.isDropped()) {
                a(t.CopyResult.DROPPED);
                return;
              }
              if (!c.buffer) {
                this.setPendingBufferMeta({
                  componentIdx: l,
                  buffer: o,
                  onCopyFn: i,
                  onCopyDoneFn: a,
                  rejectLength: s,
                  dropAfterCopy: u,
                });
                return;
              }
              var d = c.buffer.getElemMeta(),
                m = o.getElemMeta();
              if (d.payloadTypeName !== m.payloadTypeName)
                throw new e.RuntimeError(
                  "stream end type does not match internal buffer",
                );
              if (m.stringEncoding === void 0 || d.stringEncoding === void 0) {
                var p,
                  _ = (p = d.stringEncoding) != null ? p : m.stringEncoding;
                if (_ === void 0)
                  throw Error("both writer & reader missing string encoding");
                ((m.stringEncoding = _), (d.stringEncoding = _));
              }
              var f = d.isNone || d.isNumeric;
              if (
                c.componentIdx === o.componentIdx() &&
                o.componentIdx() !== -1 &&
                !f
              )
                throw new e.RuntimeError(
                  "cannot read from and write to intra-component future/stream with non-numeric payload",
                );
              var g = c.buffer.remaining(),
                h = u || c.dropAfterCopy;
              if (g > 0) {
                var y = o.remaining();
                if (s !== void 0 && g > s) {
                  (this.resetAndNotifyPending(t.CopyResult.DROPPED),
                    a(t.CopyResult.DROPPED, g));
                  return;
                }
                if (y > 0) {
                  var C = Math.min(g, y),
                    b =
                      o.componentIdx() !== -1 && c.buffer.componentIdx() !== -1;
                  (Et(c.buffer, o, C, { transferResources: b }),
                    c.onCopyFn(
                      function () {
                        return n.resetPendingBufferMeta();
                      },
                      h ? t.CopyResult.DROPPED : t.CopyResult.COMPLETED,
                    ));
                }
                a(h ? t.CopyResult.DROPPED : t.CopyResult.COMPLETED);
                return;
              }
              (this.resetAndNotifyPending(t.CopyResult.COMPLETED),
                this.setPendingBufferMeta({
                  componentIdx: l,
                  buffer: o,
                  onCopyFn: i,
                  onCopyDoneFn: a,
                  rejectLength: s,
                  dropAfterCopy: u,
                }));
            }),
            r
          );
        })(t);
      return n;
    }
    function Vo(e) {
      var t = e.StreamEnd,
        n = (function (n) {
          function r(e) {
            var t;
            return (
              (t = n.call(this, e) || this),
              (t._private_$81 = null),
              (t._private_$1e = e.elemMeta),
              t
            );
          }
          babelHelpers.inheritsLoose(r, n);
          var o = r.prototype;
          return (
            (o.isReadable = function () {
              return !1;
            }),
            (o.isWritable = function () {
              return !0;
            }),
            (o.setSourceRebufferFn = function (t) {
              this._private_$81 = t;
            }),
            (o.write = async function (t) {
              var e;
              return (
                this._private_$1e.isNumeric
                  ? (t instanceof ArrayBuffer && (t = new Uint8Array(t)),
                    (e =
                      Array.isArray(t) ||
                      (ArrayBuffer.isView(t) &&
                        "length" in t &&
                        typeof t.length == "number")
                        ? Array.from(t)
                        : [t]))
                  : (e = [t]),
                this.writeMany(e)
              );
            }),
            (o.writeMany = async function (n, r) {
              if ((r === void 0 && (r = {}), !Array.isArray(n)))
                throw TypeError("writeMany values must be an array");
              var t = n.length,
                o = e.buffers.createBuffer({
                  componentIdx: -1,
                  count: t,
                  isReadable: !0,
                  isWritable: !1,
                  elemMeta: this._private_$1e,
                  data: n,
                }),
                a = o.id,
                i = o.buffer;
              i.setTarget(
                "host stream write buffer (id [" + a + "], count [" + t + "])",
              );
              var l = this.copy({
                isAsync: !0,
                count: t,
                buffer: i,
                eventCode: e.events.STREAM_WRITE,
                componentIdx: -1,
                dropAfterCopy: r.dropAfterCopy === !0,
              });
              if (this.hasPendingEvent()) {
                Promise.resolve(l).catch(function () {});
                return;
              }
              await l;
            }),
            (o._transfer = function (r) {
              var n = this,
                o = r.buffer,
                a = r.onCopyFn,
                i = r.onCopyDoneFn,
                l = r.componentIdx,
                s = r.dropAfterCopy,
                u = this.getPendingBufferMeta();
              if (!o) throw TypeError("missing/invalid buffer");
              if (!a) throw TypeError("missing/invalid onCopy handler");
              if (!i) throw TypeError("missing/invalid onCopyDone handler");
              if (this.isDropped()) {
                i(t.CopyResult.DROPPED);
                return;
              }
              if (!u.buffer) {
                if (this._private_$81 && o.isHostOwned()) {
                  var c = o.remaining();
                  (c > 0 && this._private_$81(o.read(c)),
                    i(t.CopyResult.COMPLETED));
                  return;
                }
                this.setPendingBufferMeta({
                  componentIdx: l,
                  buffer: o,
                  onCopyFn: a,
                  onCopyDoneFn: i,
                  dropAfterCopy: s,
                });
                return;
              }
              var d = u.buffer.getElemMeta(),
                m = o.getElemMeta();
              if (d.payloadTypeName !== m.payloadTypeName)
                throw new e.RuntimeError(
                  "stream end type does not match internal buffer",
                );
              var p = d.isNone || d.isNumeric;
              if (
                u.componentIdx === o.componentIdx() &&
                o.componentIdx() !== -1 &&
                !p
              )
                throw new e.RuntimeError(
                  "cannot read from and write to intra-component future/stream with non-numeric payload",
                );
              if (o.capacity === 0 && u.buffer.capacity === 0) {
                i(t.CopyResult.COMPLETED);
                return;
              }
              if (u.buffer.remaining() === 0) {
                (this.resetAndNotifyPending(t.CopyResult.COMPLETED),
                  this.setPendingBufferMeta({
                    componentIdx: l,
                    buffer: o,
                    onCopyFn: a,
                    onCopyDoneFn: i,
                    dropAfterCopy: s,
                  }));
                return;
              }
              var _ = s || u.dropAfterCopy;
              if (o.remaining() > 0) {
                var f = u.rejectLength;
                if (f !== void 0 && o.remaining() > f) {
                  var g = u.onCopyDoneFn;
                  (this.resetPendingBufferMeta(),
                    g(t.CopyResult.DROPPED, o.remaining()),
                    i(t.CopyResult.DROPPED));
                  return;
                }
                var h = Math.min(o.remaining(), u.buffer.remaining()),
                  y = o.componentIdx() !== -1 && u.buffer.componentIdx() !== -1;
                (Et(o, u.buffer, h, { transferResources: y }),
                  u.onCopyFn(
                    function () {
                      return n.resetPendingBufferMeta();
                    },
                    _ ? t.CopyResult.DROPPED : t.CopyResult.COMPLETED,
                  ));
              }
              i(_ ? t.CopyResult.DROPPED : t.CopyResult.COMPLETED);
            }),
            r
          );
        })(t);
      return n;
    }
    function Ho(e, t) {
      var n = t.streamTableIdx,
        r = t.callerComponentIdx,
        o = t.elemMeta;
      if (r === void 0)
        throw Error("missing caller component idx during stream.new");
      var a = he(e.taskLookup, r);
      if (!a) throw Error("missing async task metadata during stream.new");
      var i = a.task;
      if (!i) throw Error("invalid/missing async task during stream.new");
      if (i.componentIdx() !== r)
        throw Error(
          "task component idx [" +
            i.componentIdx() +
            "] does not match stream new intrinsic component idx [" +
            r +
            "]",
        );
      var l = ie(e.lookup, r);
      if (!l.mayLeave)
        throw Error(
          "component instance is not marked as may leave during stream.new",
        );
      var s = rr(e.creation, l, { tableIdx: n, elemMeta: o }),
        u = s.writeEndWaitableIdx,
        c = s.readEndWaitableIdx,
        d = s.writeEndHandle,
        m = s.readEndHandle;
      return (BigInt(u) << BigInt(32)) | BigInt(c);
    }
    function Go(e, t) {
      var n = t.componentIdx,
        r = t.streamEndWaitableIdx,
        o = t.streamTableIdx,
        a = t.payloadLiftFn,
        i = t.payloadTypeSize32,
        l = t.payloadLowerFn,
        s = new e.HostStream({
          componentIdx: n,
          streamEndWaitableIdx: r,
          streamTableIdx: o,
          payloadLiftFn: a,
          payloadLowerFn: l,
        }),
        u = e.streams.insert(s);
      return (s.setRep(u), s.createUserStream());
    }
    var zo = {
        end: "StreamReadableEnd",
        event: "STREAM_READ",
        copy: "streamRead",
        cancel: "streamCancelRead",
        drop: "streamDropReadable",
        busyDrop: "cannot remove busy stream",
      },
      jo = {
        end: "StreamWritableEnd",
        event: "STREAM_WRITE",
        copy: "streamWrite",
        cancel: "streamCancelWrite",
        drop: "streamDropWritable",
        busyDrop: "cannot drop busy stream",
      };
    function Ko(e, t, n, r, o, a) {
      var i = n.componentIdx,
        l = n.getMemoryFn,
        s = n.getReallocFn,
        u = n.stringEncoding,
        c = n.isAsync,
        d = n.streamTableIdx,
        m = n.elemMeta,
        p = n.syncFastOnly,
        _ = n.deferSyncFinish;
      if (i === void 0) throw TypeError("missing/invalid component idx");
      if (d === void 0) throw TypeError("missing/invalid stream table idx");
      if (r === void 0) throw TypeError("missing/invalid stream end idx");
      if (
        ((o >>>= 0),
        (a = Math.min(a >>> 0, e.ManagedBuffer.MAX_LENGTH)),
        !ie(e.lookup, i).mayLeave)
      )
        throw Error("component instance is not marked as may leave");
      var f = or(e.ends, { tableIdx: d, streamEndWaitableIdx: r });
      if (!(f instanceof e.StreamEnd))
        throw new e.RuntimeError("invalid stream type, expected " + t.end);
      if (f.isDoneState()) {
        var g = f.isWritable()
          ? "cannot write to stream after being notified that the readable end dropped"
          : "cannot read from stream after being notified that the writable end dropped";
        throw new e.RuntimeError(g);
      }
      if (!c && f.isInSet()) throw new e.RuntimeError(nn);
      var h = l == null ? void 0 : l();
      return (
        e.ManagedBuffer.validateGuestBuffer(
          h,
          o,
          a,
          m != null ? m : f.getElemMeta(),
        ),
        p && !f.hasPendingEvent() && !f.isPeerDropped() && !f.hasPendingBuffer()
          ? 4294967294
          : f.copy({
              isAsync: c,
              memory: h,
              ptr: o,
              count: a,
              eventCode: e.events[t.event],
              componentIdx: i,
              stringEncoding: u,
              getReallocFn: s,
              elemMeta: m,
              deferSyncFinish: _,
            })
      );
    }
    function Qo(e, t, n, r, o) {
      return Ko(e, zo, t, n, r, o);
    }
    function Xo(e, t, n, r, o) {
      return Ko(e, jo, t, n, r, o);
    }
    function Yo(e, t, n, r) {
      var o = n.streamTableIdx,
        a = n.isAsync,
        i = n.componentIdx;
      if (!ie(e.lookup, i).mayLeave)
        throw Error("component instance is not marked as may leave");
      var l = or(e.ends, { streamEndWaitableIdx: r, tableIdx: o });
      if (!(l instanceof e.StreamEnd))
        throw Error(
          "invalid stream end, expected value of type [" + t.end + "]",
        );
      if (!l.isCopying())
        throw new e.RuntimeError("stream end is not copying, cannot cancel");
      if (l.getWaitable().hasSyncWaiter())
        throw new e.RuntimeError(
          "cannot cancel a copy that a synchronous operation is waiting on",
        );
      if (!a && l.isInSet()) throw new e.RuntimeError(nn);
      l.setCopyState(e.StreamEnd.CopyState.CANCELLING_COPY);
      var s = function () {
        var n = l.getPendingEvent(),
          o = n.code,
          a = n.payload0,
          i = n.payload1;
        if (l.isCopying())
          throw Error("stream end (idx [" + r + "]) is still in copying state");
        if (o !== e.events[t.event])
          throw Error(
            "unexpected event code [" +
              o +
              "], expected [ASYNC_EVENT_CODE." +
              t.event +
              "]",
          );
        if (a !== l.waitableIdx())
          throw Error("event index does not match stream end");
        return i;
      };
      if (!l.hasPendingEvent() && (l.cancel(), !l.hasPendingEvent())) {
        if (a) return hn;
        var u = he(e.taskLookup, i);
        if (!u)
          throw Error(
            "missing current task metadata while cancelling a stream copy",
          );
        var c = u.task;
        if (!c) throw Error("missing task while cancelling a stream copy");
        return rn(
          l.getWaitable(),
          c.suspendUntil({
            readyFn: function () {
              return l.hasPendingEvent();
            },
          }),
        ).then(s);
      }
      return s();
    }
    function Jo(e, t, n) {
      return Yo(e, zo, t, n);
    }
    function Zo(e, t, n) {
      return Yo(e, jo, t, n);
    }
    function ea(e, t, n, r) {
      var o = n.streamTableIdx,
        a = n.componentIdx;
      if (!he(e.taskLookup, a)) throw Error("invalid/missing async task");
      var i = or(e.ends, { tableIdx: o, streamEndWaitableIdx: r });
      if (!(i instanceof e.StreamEnd))
        throw new e.RuntimeError(
          "invalid stream end class, expected [" + t.end + "]",
        );
      if (i.isCopying()) throw new e.RuntimeError(t.busyDrop);
      if (ar(e.ends, { tableIdx: o, streamWaitableIdx: r }) !== i)
        throw Error("removed stream end does not match validated stream end");
      i.drop();
    }
    function ta(e, t, n) {
      ea(e, zo, t, n);
    }
    function na(e, t, n) {
      ea(e, jo, t, n);
    }
    a.exports = {
      callDestructor: Ne,
      checkIdle: O,
      clearCurrentTaskMeta: C,
      conditionalSuspending1I32ToI32: Jt,
      conditionalSuspending2I32ToI32: Zt,
      createFuture: ur,
      createNewCurrentImplicitThread: ye,
      createStream: rr,
      dataView: Ye,
      decodeUtf8: mr,
      emptyFunc: Qe,
      fetchCompile: Vt,
      finalizationRegistryCreate: Gt,
      futureDropReadable: jr,
      futureRead: Hr,
      genFutureHostInjectFn: Kr,
      genReadFnFromLowerableStream: Ur,
      genStreamHostInjectFn: Vr,
      getCurrentTask: he,
      getCurrentTaskMeta: f,
      getErrorPayload: Ht,
      getOrCreateAsyncState: ie,
      guardCannotLeave: kn,
      guardMayLeave: re,
      guardTrap: ae,
      initializeAsyncDeterminism: kt,
      initializeAsyncEventCodes: Ot,
      initializeAsyncSubtaskClass: Wn,
      initializeAsyncTaskClass: wn,
      initializeAsyncThreadClass: Zn,
      initializeBufferManager: Dt,
      initializeBufferManagerClass: Lt,
      initializeComponentAsyncStateClass: fe,
      initializeComponentAsyncStates: H,
      initializeComponentMemoryMap: Bt,
      initializeConditionalSuspendingWasm: Wt,
      initializeCoreTrapMessages: G,
      initializeCurrentBorrows: Ie,
      initializeCurrentComponentIdxs: bn,
      initializeCurrentTaskIds: Cn,
      initializeCurrentTaskMayBlock: vn,
      initializeDataViewCache: Xe,
      initializeEndianness: At,
      initializeExternalStreamClass: Po,
      initializeFileCompileCache: qt,
      initializeFutureEndClass: So,
      initializeFutureReadableEndClass: Ro,
      initializeFutureTables: lr,
      initializeFutureValueClass: bo,
      initializeFutureWritableEndClass: Lo,
      initializeFutures: ir,
      initializeHandleIndexSpaces: Ee,
      initializeHandleTables: ke,
      initializeHasOwnProperty: Ft,
      initializeHostStreamClass: wo,
      initializeInstanceFlags: q,
      initializeInternalFutureClass: Io,
      initializeInternalStreamClass: Oo,
      initializeLiftVariant: pr,
      initializeManagedBufferClass: vt,
      initializeNestedFutureSymbol: sr,
      initializePendingValueQueueClass: qo,
      initializeReadableStream: Tt,
      initializeRepTableClass: ht,
      initializeResourceScopeCounter: Te,
      initializeResourceScopeTasks: De,
      initializeRuntimeErrorConstructor: It,
      initializeStoreAsyncState: V,
      initializeStoreTrap: U,
      initializeStreamEndClass: To,
      initializeStreamReadableEndClass: Uo,
      initializeStreamTables: nr,
      initializeStreamWritableEndClass: Vo,
      initializeStreams: tr,
      initializeSymbolAsyncIterator: Mt,
      initializeSymbolCabiDispose: xt,
      initializeSymbolDispose: Nt,
      initializeSymbolIterator: wt,
      initializeSymbolResourceHandle: $t,
      initializeSymbolResourceRep: Pt,
      initializeTaskRegisters: d,
      initializeTasksByComponent: yn,
      initializeUtf16Decoder: rt,
      initializeUtf16Encoding: at,
      initializeUtf8Decoder: nt,
      initializeUtf8Encoder: ot,
      initializeWaitableClass: ln,
      initializeWaitableSetClass: cn,
      isFutureLowerableObject: Qr,
      liftFlatBorrow: Br,
      liftFlatEnum: Ar,
      liftFlatOption: Fr,
      liftFlatResult: Or,
      liftFlatStream: Wr,
      liftFlatStringAny: $r,
      liftFlatU64: Tr,
      liftFlatU8: fr,
      liftFlatVariant: wr,
      lowerFlatEnum: co,
      lowerFlatFlags: uo,
      lowerFlatFuture: fo,
      lowerFlatList: lo,
      lowerFlatOption: mo,
      lowerFlatOwn: _o,
      lowerFlatRecord: ao,
      lowerFlatResult: po,
      lowerFlatS64: eo,
      lowerFlatStream: go,
      lowerFlatStringAny: no,
      lowerFlatTuple: so,
      lowerFlatU32: Zr,
      lowerFlatU64: to,
      lowerFlatU8: Yr,
      lowerFlatVariant: io,
      lowerImport: Vn,
      lowerImportBackwardsCompat: jn,
      maybeSyncGenerator: Je,
      postReturnTrap: ge,
      registerMemory: jt,
      reportTrap: A,
      requireValidNumericPrimitive: je,
      setCurrentTaskMeta: g,
      stopInstance: W,
      streamCancelRead: Jo,
      streamCancelWrite: Zo,
      streamDropReadable: ta,
      streamDropWritable: na,
      streamNew: Ho,
      streamNewFromLift: Go,
      streamRead: Qo,
      streamWrite: Xo,
      subtaskCancel: Un,
      subtaskDrop: qn,
      suspendingImport: Qt,
      tableCreateOwn: $e,
      tableFlag: Re,
      tableGet: Se,
      tableOwn: Le,
      tableRemove: Pe,
      toInt64: He,
      toUint32: Ve,
      toUint64: Ge,
      trackHostOperation: ee,
      utf8Encode: ct,
      utf8EncodeAsync: dt,
      waitableJoin: gn,
      waitableSetDrop: _n,
      waitableSetNew: dn,
      waitableSetPoll: pn,
      waitableSetWait: mn,
      whenIdle: B,
      withCurrentTaskMeta: h,
      withCurrentTaskMetaAsync: y,
    };
  },
  null,
);
