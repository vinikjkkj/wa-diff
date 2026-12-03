__d(
  "WebDi.Run",
  [
    "WebDi.Cause",
    "WebDi.Cell",
    "WebDi.Fiber",
    "WebDi.Fx",
    "WebDi.Interpreter",
    "WebDi.Result",
    "WebDi.RunErrors",
    "WebDi.Scope",
    "WebDi.ServiceMap",
    "WebDi.UnsafeCoerce",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return new (o("WebDi.Fx").Recover)(t, function (t) {
        return new (o("WebDi.Fx").Raise)(
          new (o("WebDi.Cause").Die)(
            new (o("WebDi.RunErrors").ProviderFailed)(e, t),
          ),
        );
      });
    }
    function s(t, n) {
      var r = new Map(),
        a = new Map(),
        i = o("WebDi.ServiceMap").ServiceMap.root(r);
      i.unsafeSet(o("WebDi.Scope").ScopeService, n);
      for (
        var l = new Map(),
          s = function () {
            var n = t[c],
              s = n.provides.id,
              u = l.get(s);
            if (u != null)
              return {
                v: o("WebDi.Result").err(
                  new (o("WebDi.Cause").Die)(
                    new (o("WebDi.RunErrors").DuplicateProvider)(s, [u, c]),
                  ),
                ),
              };
            (l.set(s, c), a.set(s, new Set()));
            var d = n.lazy
              ? function () {
                  return e(s, n.build());
                }
              : n.build;
            r.set(
              s,
              new (o("WebDi.Cell").Cell)(s, d, i, function (e, t) {
                var n;
                (n = a.get(e)) == null || n.add(t);
              }),
            );
          },
          u,
          c = 0;
        c < t.length;
        c++
      )
        if (((u = s()), u)) return u.v;
      return o("WebDi.Result").ok({ cells: r, edges: a, services: i });
    }
    function u(e) {
      var t = new (o("WebDi.Result").Ok)(void 0),
        n = function (n) {
          if (!n.lazy) {
            var e = t;
            t = new (o("WebDi.Fx").Chain)(e, function () {
              return c(n);
            });
          }
        };
      for (var r of e) n(r);
      return t;
    }
    function c(e) {
      return o("WebDi.UnsafeCoerce").coerce(e.provides);
    }
    function d(e) {
      if (e instanceof o("WebDi.Result").Ok) return e;
      var t = e.error;
      if (t instanceof o("WebDi.Cause").Fail)
        return o("WebDi.Result").err(t.error);
      throw o("WebDi.Cause").squash(t);
    }
    function m(e, t) {
      var n = new (o("WebDi.Scope").Scope)(),
        r = s(t, n);
      if (r instanceof o("WebDi.Result").Err) return r;
      var a = r.value.services,
        i = o("WebDi.Interpreter").interpretSync(u(t), a);
      if (i instanceof o("WebDi.Result").Err)
        return (o("WebDi.Interpreter").interpretSync(n.close(i), a), i);
      var l = o("WebDi.Interpreter").interpretSync(e, a),
        c = o("WebDi.Interpreter").interpretSync(n.close(l), a);
      return c instanceof o("WebDi.Result").Ok ? l : c;
    }
    async function p(e, t) {
      var n = new (o("WebDi.Scope").Scope)(),
        r = s(t, n);
      if (r instanceof o("WebDi.Result").Err) return r;
      var a = r.value.services,
        i = await o("WebDi.Interpreter").interpretAsync(u(t), a);
      if (i instanceof o("WebDi.Result").Err)
        return (await o("WebDi.Interpreter").interpretAsync(n.close(i), a), i);
      var l = await o("WebDi.Interpreter").interpretAsync(e, a),
        c = await o("WebDi.Interpreter").interpretAsync(n.close(l), a);
      return c instanceof o("WebDi.Result").Ok ? l : c;
    }
    function _(e, t) {
      return o("WebDi.UnsafeCoerce").coerce(m(e, t != null ? t : []));
    }
    function f(e, t) {
      return d(o("WebDi.UnsafeCoerce").coerce(m(e, t != null ? t : [])));
    }
    async function g(e, t) {
      return o("WebDi.UnsafeCoerce").coerce(await p(e, t != null ? t : []));
    }
    async function h(e, t) {
      return d(o("WebDi.UnsafeCoerce").coerce(await p(e, t != null ? t : [])));
    }
    var y = (function () {
      function e(e, t, n, r, o) {
        ((this.$1 = e),
          (this.$2 = t),
          (this.$3 = n),
          (this.$4 = r),
          (this.$5 = o));
      }
      var t = e.prototype;
      return (
        (t.runExit = function (t, n) {
          var e = n == null ? void 0 : n.signal;
          if (e == null)
            return o("WebDi.UnsafeCoerce").coerce(
              o("WebDi.Interpreter").interpretAsync(t, this.$1),
            );
          if (e.aborted)
            return Promise.resolve(
              o("WebDi.Result").err(
                new (o("WebDi.Cause").Interrupt)("aborted before the run"),
              ),
            );
          var r = new (o("WebDi.Fiber").Fiber)(t, this.$1),
            a = function () {
              return r.interrupt("aborted");
            };
          return (
            e.addEventListener("abort", a, { once: !0 }),
            new Promise(function (t) {
              (r.onSettle(function (n) {
                (e.removeEventListener("abort", a),
                  t(o("WebDi.UnsafeCoerce").coerce(n)));
              }),
                o("WebDi.Interpreter").start(r, !0));
            })
          );
        }),
        (t.run = async function (t, n) {
          return d(await this.runExit(t, n));
        }),
        (t.fork = function (t) {
          var e = new (o("WebDi.Fiber").Fiber)(t, this.$1);
          return (o("WebDi.Interpreter").start(e, !0), e);
        }),
        (t.graph = function () {
          var e = {};
          for (var t of this.$3) {
            var n,
              r = t[0],
              o = t[1];
            e[r] = {
              demanded: Array.from((n = this.$4.get(r)) != null ? n : []),
              lazy: this.$5.has(r),
              status: o.status(),
            };
          }
          return e;
        }),
        (t.close = async function () {
          for (var e of this.$3.values()) e.interrupt("runtime closed");
          await o("WebDi.Interpreter").interpretAsync(
            this.$2.close(o("WebDi.Result").ok(void 0)),
            this.$1,
          );
        }),
        e
      );
    })();
    async function C(e) {
      var t = new (o("WebDi.Scope").Scope)(),
        n = s(e, t);
      if (n instanceof o("WebDi.Result").Err)
        throw o("WebDi.Cause").squash(n.error);
      var r = n.value,
        a = r.cells,
        i = r.edges,
        l = r.services,
        c = await o("WebDi.Interpreter").interpretAsync(u(e), l);
      if (c instanceof o("WebDi.Result").Err)
        throw (
          await o("WebDi.Interpreter").interpretAsync(t.close(c), l),
          o("WebDi.Cause").squash(c.error)
        );
      var d = new Set(
        e
          .filter(function (e) {
            return e.lazy;
          })
          .map(function (e) {
            return e.provides.id;
          }),
      );
      return new y(l, t, a, i, d);
    }
    ((l.runSyncExit = _),
      (l.runSync = f),
      (l.runExit = g),
      (l.run = h),
      (l.Runtime = y),
      (l.runtime = C));
  },
  98,
);
