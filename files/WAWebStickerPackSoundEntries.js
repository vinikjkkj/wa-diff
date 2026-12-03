__d(
  "WAWebStickerPackSoundEntries",
  [],
  function (t, n, r, o, a, i) {
    var e = /\.(?:opus|ogg|m4a|mp4)$/i;
    function l(e, t) {
      var n = new Set(
          [t].concat(
            (e != null ? e : []).map(function (e) {
              var t = e.fileName;
              return t;
            }),
          ),
        ),
        r = new Set();
      for (var o of e != null ? e : []) {
        var a = o.audio,
          i = a == null ? void 0 : a.fileName;
        i != null && !n.has(i) && r.add(i);
      }
      return r;
    }
    function s(t, n) {
      return n.has(t) || e.test(t);
    }
    ((i.getStickerPackSoundEntryNames = l), (i.isStickerPackSoundEntry = s));
  },
  66,
);
