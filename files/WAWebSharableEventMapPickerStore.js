__d(
  "WAWebSharableEventMapPickerStore",
  [
    "WAWebSharableEventCollection",
    "WAWebSharableEventExternalStore",
    "WAWebSharableEventMapMath",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 12,
      s = {
        center: { latitude: 20, longitude: 0 },
        zoom: o("WAWebSharableEventMapMath").MAP_MIN_ZOOM,
      },
      u = 17;
    function c(t) {
      var n = o("WAWebSharableEventExternalStore").createSharableEventStore({
          camera: d(t),
          dropKey: 0,
          selection: { kind: "pin" },
        }),
        r = !1;
      return {
        getState: n.get,
        subscribe: n.subscribe,
        moveCamera: function (t) {
          ((r = !0),
            n.set({
              camera: t,
              dropKey: n.get().dropKey + 1,
              selection: { kind: "pin" },
            }));
        },
        select: function (t) {
          r = !0;
          var e = n.get();
          if (t.kind === "pin") {
            n.set(babelHelpers.extends({}, e, { selection: t }));
            return;
          }
          var o = t.place,
            a = o.latitude,
            i = o.longitude;
          n.set({
            camera: {
              center: { latitude: a, longitude: i },
              zoom: Math.max(e.camera.zoom, u),
            },
            dropKey: e.dropKey + 1,
            selection: t,
          });
        },
        startUserMove: function () {
          r = !0;
        },
        showDeviceLocation: function (o) {
          r ||
            n.set(
              babelHelpers.extends({}, n.get(), {
                camera: { center: o, zoom: e },
              }),
            );
        },
      };
    }
    function d(t) {
      var n = t == null ? void 0 : t.latitude,
        r = t == null ? void 0 : t.longitude;
      if (n != null && r != null)
        return { center: { latitude: n, longitude: r }, zoom: u };
      var o = m();
      return o == null ? s : { center: o, zoom: e };
    }
    function m() {
      var e,
        t = null;
      return (
        o("WAWebSharableEventCollection")
          .SharableEventCollection.getModelsArray()
          .forEach(function (e) {
            var n = e.locationLatitude,
              r = e.locationLongitude;
            n != null &&
              r != null &&
              (t == null || e.startTsSec > t.startTsSec) &&
              (t = {
                startTsSec: e.startTsSec,
                center: { latitude: n, longitude: r },
              });
          }),
        (e = t) == null ? void 0 : e.center
      );
    }
    l.createSharableEventMapPickerStore = c;
  },
  98,
);
