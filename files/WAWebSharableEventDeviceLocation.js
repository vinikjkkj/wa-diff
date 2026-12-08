__d(
  "WAWebSharableEventDeviceLocation",
  ["Promise"],
  function (t, n, r, o, a, i) {
    var e,
      l = 10,
      s = 1e4,
      u = 600 * 1e3;
    function c() {
      var t = window.navigator.geolocation;
      return t == null
        ? (e || (e = n("Promise"))).resolve(null)
        : new (e || (e = n("Promise")))(function (e) {
            t.getCurrentPosition(
              function (t) {
                var n = t.coords;
                return e({
                  latitude: d(n.latitude),
                  longitude: d(n.longitude),
                });
              },
              function () {
                return e(null);
              },
              { enableHighAccuracy: !1, maximumAge: u, timeout: s },
            );
          });
    }
    function d(e) {
      return Math.round(e * l) / l;
    }
    i.getSharableEventCoarseDeviceLocation = c;
  },
  66,
);
