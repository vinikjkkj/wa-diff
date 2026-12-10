__d(
  "WAWebChatlistIncomingCallAcceptButtonLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebChatlistIncomingCallAcceptButton.react",
        )
          .__setRef("WAWebChatlistIncomingCallAcceptButtonLoadable")
          .load();
        return e;
      }, "WAWebChatlistIncomingCallAcceptButtonLoadable"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function (t) {
          return s.jsx(s.Fragment, {});
        },
      });
    l.WAWebChatlistIncomingCallAcceptButtonLoadable = c;
  },
  98,
);
