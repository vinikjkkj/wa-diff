__d(
  "WAWebRichResponseForwardMediaTypes",
  ["WAWebMmsMediaTypes"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n;
      return (
        ((n = o("WAWebMmsMediaTypes").getValidMimeTypes(
          o("WAWebMmsMediaTypes").mediaTypeToMsgTypeSupportedByAllowlist(t),
        )) == null
          ? void 0
          : n.has(e)) === !0
      );
    }
    l.isForwardableMediaMimetype = e;
  },
  98,
);
