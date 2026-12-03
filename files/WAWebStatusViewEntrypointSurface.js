__d(
  "WAWebStatusViewEntrypointSurface",
  ["WAWebStatusGatingUtils", "WAWebWamEnumTsSurface"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e !== o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_LIST &&
        e !== o("WAWebWamEnumTsSurface").TS_SURFACE.CHANNEL_UPDATES_HOME
        ? null
        : o(
              "WAWebStatusGatingUtils",
            ).isStatusVpvEntrypointSurfaceLoggingEnabled()
          ? e
          : null;
    }
    l.getLoggableStatusViewEntrypointSurface = e;
  },
  98,
);
