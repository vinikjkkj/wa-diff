__d(
  "WAWebAiResponseViewedObserverLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebAiResponseViewedObserver.react",
        )
          .__setRef("WAWebAiResponseViewedObserverLoadable")
          .load();
      }, "AiResponseViewedObserver"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function () {
          return s.jsx(s.Fragment, {});
        },
      });
    l.default = c;
  },
  98,
);
