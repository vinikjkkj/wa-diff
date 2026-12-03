__d(
  "WAWebStickerSuggestionLoadable",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = r("WAWebLazyLoadedRetriable")(
        async function () {
          return await r("JSResourceForInteraction")(
            "WAWebStickerSuggestion.react",
          )
            .__setRef("WAWebStickerSuggestionLoadable")
            .load();
        },
        "StickerSuggestion",
        {
          onFinalFailure: function (n) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "Sticker suggestion failed to load",
                  ])),
              )
              .catching(n)
              .tags("non-sad")
              .sendLogs("sticker-suggestion-load-failed");
          },
        },
      ),
      d = r("WAWebLoadable")({
        loader: c,
        loading: function () {
          return u.jsx(u.Fragment, {});
        },
      });
    l.default = d;
  },
  98,
);
