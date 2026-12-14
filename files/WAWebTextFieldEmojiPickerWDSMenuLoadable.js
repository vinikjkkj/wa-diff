__d(
  "WAWebTextFieldEmojiPickerWDSMenuLoadable",
  ["JSResourceForInteraction", "WAWebLazyLoadedRetriable", "react-loadable"],
  function (t, n, r, o, a, i, l) {
    var e = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebTextFieldEmojiPickerWDSMenu.react",
        )
          .__setRef("WAWebTextFieldEmojiPickerWDSMenuLoadable")
          .load();
        return e;
      }, "TextFieldEmojiPickerWDSMenu"),
      s = r("react-loadable")({
        loader: e,
        loading: function () {
          return null;
        },
      });
    ((l.requireBundle = e), (l.TextFieldEmojiPickerWDSMenuLoadable = s));
  },
  98,
);
