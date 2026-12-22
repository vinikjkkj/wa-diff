__d(
  "WAWebLiveLocationMapPosition",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      var t = e.finalLat,
        n = e.finalLng,
        r = e.lat,
        o = e.lng,
        a = e.now,
        i = e.shareDuration,
        l = e.t,
        s = i == null ? l : l + i,
        u = a >= s;
      return u && t !== void 0 && n !== void 0
        ? { isExpired: u, lat: t, lng: n }
        : { isExpired: u, lat: r, lng: o };
    }
    i.getLiveLocationMapPosition = e;
  },
  66,
);
