__d(
  "SignalsAnimationContainer",
  [
    "invariant",
    "Promise",
    "SignalsCancellationToken",
    "promiseDone",
    "prop-types",
    "react",
    "stringRefShim",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react")),
      d = u.Component;
    function m(e, t, n) {
      return typeof e == "function" ? e(t, n) : e;
    }
    function p(e) {
      e.forEach(function (e) {
        (e.name && typeof e != "function") || s(0, 3743);
      });
    }
    function _(e, t) {
      var n = null;
      return (
        e.forEach(function (e) {
          if (
            e.getTransientProps &&
            e.runOnMount &&
            (e.trigger == null || m(e.trigger, t))
          ) {
            var r = e.getTransientProps;
            r != null && (n = r(n || t, t));
          }
        }),
        n
      );
    }
    function f(e, t, n) {
      var r = [],
        o = !1,
        a = null;
      return (
        e.forEach(function (e) {
          !e.runOnMount &&
            e.trigger &&
            m(e.trigger, t, n) &&
            (r.push(e),
            e.delayProps && (o = !0),
            e.getTransientProps && (a = e.getTransientProps(a || t, n)));
        }),
        { delayProps: o, transientProps: a, triggered: r }
      );
    }
    function g(t, o) {
      p(t);
      var a = (function (a) {
        function i() {
          for (var e, t = arguments.length, n = new Array(t), r = 0; r < t; r++)
            n[r] = arguments[r];
          return (
            (e = a.call.apply(a, [this].concat(n)) || this),
            (e.$1 = 0),
            (e.$2 = function (t, n) {
              var r = [];
              return (
                t.forEach(function (t) {
                  if (t.runOnParentAnimation) {
                    var o = t.name + "_" + e.$1++;
                    t.runOnParentAnimation.forEach(function (a) {
                      e.$3[a] &&
                        ((e.$3[a][o] = {
                          fire: n.bind(null, t),
                          start: t.animationChainStart || null,
                          timing: t.timing || "concurrent",
                        }),
                        r.push({ key: o, name: a }));
                    });
                  }
                }),
                function () {
                  r.forEach(function (t) {
                    var n = t.key,
                      r = t.name;
                    return delete e.$3[r][n];
                  });
                }
              );
            }),
            (e.$3 = {}),
            (e.state = { childProps: e.props }),
            (e.runningAnimationTokens = {}),
            (e.$10 = 0),
            (e.$7 = !1),
            (e.$14 = {
              afterCallbacks: function (n, r, o) {
                if (n.animationChainDone) {
                  var t =
                    !e.runningAnimationTokens[n.name] ||
                    e.runningAnimationTokens[n.name].isCanceled;
                  n.animationChainDone({
                    newProps: o,
                    oldProps: r,
                    target: e.refs.target,
                    wasCanceled: t,
                  });
                }
              },
              children: function (n, r, o) {
                return e.$13(n.name, r, o);
              },
              cleanup: function (n) {
                return delete e.runningAnimationTokens[n.name];
              },
              self: function (n) {
                var t = n.animation,
                  r = n.chainPromise,
                  o = n.newProps,
                  a = n.oldProps;
                return t.animate
                  ? t.animate.call(babelHelpers.assertThisInitialized(e), {
                      cancellationToken: e.runningAnimationTokens[t.name],
                      chainPromise: r,
                      newProps: o,
                      oldProps: a,
                      target: e.refs.target,
                    })
                  : null;
              },
              startCallbacks: function (n, r, o) {
                (n.animationChainStart &&
                  n.animationChainStart(e.refs.target, r, o),
                  e.$12(n.name, r, o));
              },
            }),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(i, a);
        var l = i.prototype;
        return (
          (l.getChildContext = function () {
            return { addAnimationListeners: this.$2 };
          }),
          (l.$5 = function () {
            return (
              this.context.animationsDisabled || this.props.animationsDisabled
            );
          }),
          (l.componentDidMount = function () {
            var o = this;
            if (this.context.addAnimationListeners) {
              var a = function (r, a) {
                return !r.trigger || m(r.trigger, o.props)
                  ? o.$6({
                      animation: r,
                      chainPromise: a,
                      doStarts: !1,
                      newProps: void 0,
                      oldProps: o.props,
                    })
                  : (e || (e = n("Promise"))).resolve(o.refs.target);
              };
              this.$4 = this.context.addAnimationListeners(t, a);
            }
            if (
              (t.forEach(function (e) {
                return (o.$3[e.name] = {});
              }),
              !this.$5())
            ) {
              if (this.$7 !== !0) {
                this.$7 = !0;
                var i = _(t, this.props);
                i && this.$8(i);
              }
              var l = t.filter(function (e) {
                return (
                  e.runOnMount &&
                  (e.trigger == null || m(e.trigger, o.state.childProps))
                );
              });
              if (l.length) {
                var s = function () {},
                  u = new (e || (e = n("Promise")))(function (e) {
                    return (s = e);
                  }),
                  c = this.runAnimations({
                    chainPromise: u,
                    newProps: void 0,
                    oldProps: this.state.childProps,
                    toRun: l,
                  });
                r("promiseDone")(
                  c.then(function () {
                    o.props !== o.state.childProps
                      ? o.$9(o.state.childProps, o.props, [s])
                      : s();
                  }),
                );
              }
            }
          }),
          (l.componentWillUnmount = function () {
            ((this.$7 = !1), this.$4 && (this.$4(), (this.$4 = null)));
          }),
          (l.$11 = function () {
            var e = this,
              t = Date.now();
            return function (n, r) {
              e.$10 <= t
                ? ((e.$10 = t), e.$8(n, r))
                : r &&
                  r.forEach(function (t) {
                    return t(e.refs.target);
                  });
            };
          }),
          (l.$8 = function (t, n) {
            var e = this;
            this.$7 &&
              this.setState({ childProps: t }, function () {
                n &&
                  n.forEach(function (t) {
                    return t(e.refs.target);
                  });
              });
          }),
          (l.$12 = function (t, n, r) {
            for (var e in this.$3[t])
              this.$3[t][e].start &&
                this.$3[t][e].start(this.refs.target, n, r);
          }),
          (l.$13 = function (r, o, a) {
            var t = [];
            for (var i in this.$3[r])
              this.$3[r][i].timing === o && t.push(this.$3[r][i].fire(a));
            return (e || (e = n("Promise"))).all(t);
          }),
          (l.getChildRegistrationKeys = function () {
            var e = this,
              t,
              n = Object.keys(this.$3),
              r = n.map(function (t) {
                var n = Object.keys(e.$3[t]);
                return n.map(function (e) {
                  return t + ":" + e;
                });
              });
            return (t = []).concat.apply(t, r);
          }),
          (l.fireAnimations = function () {
            if (!this.$5()) {
              for (
                var r = {}, o = arguments.length, a = new Array(o), i = 0;
                i < o;
                i++
              )
                a[i] = arguments[i];
              a.forEach(function (e) {
                return (r[e] = !0);
              });
              var l = t.filter(function (e) {
                return r[e.name];
              });
              return this.runAnimations({
                newProps: void 0,
                oldProps: this.state.childProps,
                toRun: l,
              });
            }
            return (e || (e = n("Promise"))).resolve();
          }),
          (l.runAnimations = function (o) {
            var t = this,
              a = o.chainPromise,
              i = o.newProps,
              l = o.oldProps,
              s = o.toRun,
              u = function () {},
              c = function () {},
              d = new (e || (e = n("Promise")))(function (e, t) {
                ((u = e), (c = t));
              });
            return (
              r("promiseDone")(
                e
                  .all(
                    s.map(function (e) {
                      return t.$6({
                        animation: e,
                        chainPromise: a || d,
                        doStarts: !0,
                        newProps: i,
                        oldProps: l,
                      });
                    }),
                  )
                  .then(u, c),
              ),
              d
            );
          }),
          (l.$6 = function (o) {
            var t = this,
              a = o.animation,
              i = o.chainPromise,
              l = o.doStarts,
              s = o.newProps,
              u = o.oldProps;
            (a.cancelAnimations &&
              a.cancelAnimations.forEach(function (e) {
                t.runningAnimationTokens[e] &&
                  (t.runningAnimationTokens[e].isCanceled = !0);
              }),
              (this.runningAnimationTokens[a.name] = new (r(
                "SignalsCancellationToken",
              ))()));
            var c = this.$14;
            l && c.startCallbacks(a, u, s);
            var d = new (e || (e = n("Promise")))(function (t, o) {
              r("promiseDone")(
                c.children(a, "before", i).then(function () {
                  r("promiseDone")(
                    (e || (e = n("Promise")))
                      .all([
                        c.self({
                          animation: a,
                          chainPromise: i,
                          newProps: s,
                          oldProps: u,
                        }),
                        c.children(a, "concurrent", i),
                      ])
                      .then(function () {
                        r("promiseDone")(c.children(a, "after", i).then(t, o));
                      }),
                  );
                }),
              );
            });
            return (
              r("promiseDone")(
                i
                  .then(function () {
                    return c.afterCallbacks(a, u, s);
                  })
                  .then(function () {
                    return c.cleanup(a);
                  }),
              ),
              d
            );
          }),
          (l.$9 = function (a, i, l) {
            var o = this;
            if (this.$5()) {
              this.$8(i);
              return;
            }
            var s = this.$11(),
              u = [].concat(l || []),
              c = f(t, a, i),
              d = c.delayProps,
              m = c.transientProps,
              p = c.triggered,
              _ = function () {
                var t = function () {},
                  l = function () {},
                  c = new (e || (e = n("Promise")))(function (e, n) {
                    ((t = e), (l = n));
                  }),
                  _ = o.runAnimations({
                    chainPromise: c,
                    newProps: i,
                    oldProps: a,
                    toRun: p,
                  });
                (d || m
                  ? r("promiseDone")(
                      _.then(function () {
                        return s(i, [].concat(u, [t]));
                      }, l),
                    )
                  : r("promiseDone")(_.then(t, l)),
                  r("promiseDone")(_),
                  r("promiseDone")(c));
              };
            m ? s(m, [_]) : d ? _() : s(i, [].concat(u, [_]));
          }),
          (l.UNSAFE_componentWillReceiveProps = function (t) {
            this.$9(this.props, t);
          }),
          (l.render = function () {
            var e = o;
            return c.jsx(
              e,
              babelHelpers.extends({}, this.state.childProps, {
                ref: r("stringRefShim")(this, "target"),
                children: this.props.children,
              }),
            );
          }),
          (l.isAnimating = function (t) {
            var e = this;
            if (!t) {
              var n = Object.keys(this.runningAnimationTokens);
              return n.length > 0;
            }
            return !t.find(function (t) {
              return !e.runningAnimationTokens[t];
            });
          }),
          i
        );
      })(d);
      return (
        (a.childContextTypes = { addAnimationListeners: r("prop-types").func }),
        (a.contextTypes = {
          addAnimationListeners: r("prop-types").func,
          animationsDisabled: r("prop-types").bool,
        }),
        a
      );
    }
    function h(e, t, n) {
      if (!e || !e.fireAnimations || typeof e.fireAnimations != "function")
        n && n();
      else {
        var o = Array.isArray(t) ? t : [t],
          a = e.fireAnimations.apply(e, o);
        n && r("promiseDone")(a.then(n));
      }
    }
    function y(e, t) {
      var n = this;
      function r(e) {
        var n = e.chainPromise,
          r = e.newProps,
          o = e.oldProps,
          a = t.filter(function (e) {
            return e.trigger == null || m(e.trigger, o, r);
          });
        return this.runAnimations({
          chainPromise: n,
          newProps: r,
          oldProps: o,
          toRun: a,
        });
      }
      return babelHelpers.extends({}, e, {
        animate: r,
        animationChainStart: function () {
          for (var e = arguments.length, r = new Array(e), o = 0; o < e; o++)
            r[o] = arguments[o];
          t.forEach(function (e) {
            e.animationChainStart && e.animationChainStart.apply(n, r);
          });
        },
        trigger: function (r, o) {
          return e.trigger != null && !m(e.trigger, r, o)
            ? !1
            : !!t.find(function (e) {
                return !e.trigger || m(e.trigger, r, o);
              });
        },
      });
    }
    ((l.createAnimationContainer = g),
      (l.fireAnimations = h),
      (l.composeAnimations = y));
  },
  98,
);
