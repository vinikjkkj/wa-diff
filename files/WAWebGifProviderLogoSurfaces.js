__d(
  "WAWebGifProviderLogoSurfaces",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = o("WAWebABProps").getABPropConfigValue(
        "gif_provider_logo_surfaces",
      );
      return Math.floor(t / e) % 2 === 1;
    }
    l.isGifProviderLogoSurfaceOn = e;
  },
  98,
);
