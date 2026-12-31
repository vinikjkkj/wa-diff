__d(
  "WAWebHatchJarvisBubbleLoadable",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBotReplyTimingContext",
    "WAWebLazyLoadFailureSignal.react",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = s,
      d = c.createContext,
      m = c.useContext,
      p = c.useLayoutEffect,
      _ = c.useMemo,
      f = "jarvis_renderer_load_failure",
      g = d(null),
      h = new Map(),
      y = !1,
      C = r("JSResourceForInteraction")(
        "WAWebHatchJarvisForwardSendPolicy",
      ).__setRef("WAWebHatchJarvisBubbleLoadable"),
      b = r("WAWebLazyLoadedRetriable")(async function () {
        return (
          C.load().catch(function (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[hatch-jarvis-forward] send policy failed to load",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("hatch-jarvis-forward-policy-load-failed");
          }),
          r("JSResourceForInteraction")("WAWebHatchJarvisBubble.react")
            .__setRef("WAWebHatchJarvisBubbleLoadable")
            .load()
        );
      }, "HatchJarvisBubble"),
      v = r("WAWebLoadable")({
        loader: function () {
          return b().then(
            function (e) {
              return (
                (y = !0),
                L(function (e) {
                  return e.markRendererLoadEnd == null
                    ? void 0
                    : e.markRendererLoadEnd();
                }),
                e
              );
            },
            function (e) {
              throw (
                L(function (e) {
                  return e.markRendererLoadFail == null
                    ? void 0
                    : e.markRendererLoadFail();
                }),
                e
              );
            },
          );
        },
        loading: function (t) {
          var e = t.error;
          return u.jsx(R, { hasFailed: e != null });
        },
        renderLoadingImmediately: !0,
      });
    function S(e) {
      var t = e.contentRef,
        n = e.displayAuthor,
        r = e.displayType,
        o = e.errorFallback,
        a = e.fallback,
        i = e.isForwardedCopy,
        l = e.isGroupMuseMemberCard,
        s = e.loadingPlaceholder,
        c = e.msgKey,
        d = e.onContentCommit,
        m = e.unrenderableFallback,
        p = _(
          function () {
            return { fallback: a, loadingPlaceholder: s, msgId: c.toString() };
          },
          [a, s, c],
        );
      return u.jsx(g.Provider, {
        value: p,
        children: u.jsx(v, {
          contentRef: t,
          displayAuthor: n,
          displayType: r,
          errorFallback: o,
          fallback: a,
          isForwardedCopy: i,
          isGroupMuseMemberCard: l,
          msgKey: c,
          onContentCommit: d,
          unrenderableFallback: m,
        }),
      });
    }
    S.displayName = S.name + " [from " + i.id + "]";
    function R(e) {
      var t,
        n = e.hasFailed,
        a = m(g),
        i = o("WAWebBotReplyTimingContext").useBotReplyTiming();
      p(
        function () {
          var e = i == null ? void 0 : i.markRendererLoadStart;
          n ||
            y ||
            a == null ||
            i == null ||
            e == null ||
            (h.has(a.msgId) || e(), h.set(a.msgId, i));
        },
        [n, a, i],
      );
      var l = i == null ? void 0 : i.failRender;
      return u.jsxs(u.Fragment, {
        children: [
          n
            ? a == null
              ? void 0
              : a.fallback
            : (t = a == null ? void 0 : a.loadingPlaceholder) != null
              ? t
              : a == null
                ? void 0
                : a.fallback,
          n && l != null
            ? u.jsx(r("WAWebLazyLoadFailureSignal.react"), {
                contentKey: i == null ? void 0 : i.contentKey,
                onLoadFailure: function () {
                  return l(f);
                },
              })
            : null,
        ],
      });
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L(e) {
      var t = Array.from(h.values());
      (h.clear(), t.forEach(e));
    }
    l.default = S;
  },
  98,
);
