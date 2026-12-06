__d(
  "WAWebVoipEffectsHeadStart",
  [
    "WAWebNoop",
    "WAWebVoipBackgroundImages",
    "WAWebVoipBundledBackgroundPreviews",
    "WAWebVoipFirstEffectFiles",
    "WAWebVoipLazyVideoEffectsProcessor",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      (o("WAWebVoipBackgroundImages").prefetchBackgroundImages(),
        o("WAWebVoipBackgroundImages")
          .getBackgroundImages()
          .then(
            o("WAWebVoipBundledBackgroundPreviews")
              .preloadBundledBackgroundPreviews,
            r("WAWebNoop"),
          ));
    }
    function s() {
      (e(),
        o("WAWebVoipFirstEffectFiles").prefetchFirstEffectFiles(),
        o("WAWebVoipLazyVideoEffectsProcessor").preloadVideoEffectsProcessor());
    }
    ((l.startLoadingEffectsPanel = e), (l.startLoadingFirstEffect = s));
  },
  98,
);
