__d(
  "WebBloksScreenHost",
  [
    "WebBloksBind",
    "WebBloksComponentContext",
    "WebBloksExternalVariables",
    "WebBloksUtils",
    "react",
    "webBloksPerformanceUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useEffect,
      d = u.useLayoutEffect,
      m = u.useMemo,
      p = u.useRef,
      _ = u.useState;
    function f(e) {
      var t,
        n,
        r = e.externalVariables,
        a = e.isLoadingNode,
        i = a === void 0 ? !1 : a,
        l = e.onInitialRender,
        u = e.screen,
        f = _(function () {
          return new (o("WebBloksComponentContext").WebBloksComponentContext)(
            u.getTreeManager().bloksContext,
            u.options.ownerContext,
            i,
          );
        }),
        h = f[0],
        y = h.renderNode,
        C = _(function () {
          return o("WebBloksExternalVariables").getProcessedDataPropEntries(
            u.getTreeManager().initialTreeResources,
          );
        }),
        b = C[0],
        v = _(function () {
          var e = new Map();
          return (
            o("WebBloksUtils").putAll(e, r),
            o("WebBloksUtils").putAll(e, u.options.externalVariables),
            o("WebBloksExternalVariables").getProcessedExternalVariables(e, b)
          );
        }),
        S = v[0],
        R = v[1],
        L = _(function () {
          var e = u.getTreeManager();
          return o("WebBloksBind").bind(
            e.bloksContext,
            e.unboundModel,
            e.treeResourcesState,
            S,
          );
        }),
        E = L[0],
        k = L[1],
        I = _((t = u.options.initialContainer) == null ? void 0 : t.model),
        T = I[0],
        D = I[1],
        x = _((n = u.options.initialContainer) == null ? void 0 : n.config),
        $ = x[0],
        P = x[1];
      (d(
        function () {
          u.setOnContainerUpdate(function (e, t) {
            (D(e), P(t));
          });
        },
        [u],
      ),
        c(
          function () {
            var e = g(S, r, b),
              t = e.needsUpdate,
              n = e.updatedExternalVariables;
            if (t) {
              R(n);
              var a = u.getTreeManager();
              k(
                o("WebBloksBind").bind(
                  a.bloksContext,
                  a.unboundModel,
                  a.treeResourcesState,
                  n,
                ),
              );
            }
          },
          [b, r, S, u],
        ));
      var N = p(!1);
      (c(
        function () {
          !i && !N.current && ((N.current = !0), l == null || l());
        },
        [i, l],
      ),
        d(
          function () {
            u.getTreeManager().setCommittedBoundTree(E);
          },
          [u, E],
        ),
        c(
          function () {
            var e = u.getTreeManager();
            function t(t) {
              k(
                o("WebBloksBind").bind(
                  e.bloksContext,
                  t.unboundModel,
                  t.treeResourcesState,
                  S,
                  e.bindResult,
                ),
              );
            }
            return (
              e.onNewTreeAndVariablesListener.on(t),
              function () {
                return e.onNewTreeAndVariablesListener.off(t);
              }
            );
          },
          [S, u],
        ),
        c(
          function () {
            i ||
              o("webBloksPerformanceUtils").addWebBloksPerformanceMark(
                "--web-bloks-ttrc-end",
              );
          },
          [i],
        ));
      var M =
          T != null
            ? u.objectSet.getContainerConfigModuleForName(T.getWireStyleId())
                .ContainerComponent
            : null,
        w = m(
          function () {
            var e = y(E.boundModel);
            return M != null && $ != null
              ? s.jsx(M, { containerConfig: $, children: e })
              : e;
          },
          [y, E.boundModel, M, $],
        ),
        A = u.objectSet.mountEffectsQueue;
      return (
        c(
          function () {
            w != null && !A.isEmpty() && A.runEffects();
          },
          [A, w],
        ),
        s.jsx(
          o("WebBloksComponentContext").WebBloksComponentContextContext
            .Provider,
          { value: h, children: w },
        )
      );
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g(e, t, n) {
      var r = !1;
      if (!t) return { needsUpdate: r, updatedExternalVariables: e };
      var o = e;
      for (var a of t.entries()) {
        var i = a[0],
          l = a[1],
          s = n.get(i);
        s != null && o.get(s) !== l && ((r = !0), o.set(s, l));
      }
      return { needsUpdate: r, updatedExternalVariables: o };
    }
    l.default = f;
  },
  98,
);
