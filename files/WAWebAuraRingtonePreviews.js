__d(
  "WAWebAuraRingtonePreviews",
  ["WALogger", "WAWebAuraRingtonePack", "WAWebAuraRingtoneUpsellGating"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s() {
      var t = new Map(),
        n = !1,
        r = null;
      async function a() {
        if (
          n ||
          !o("WAWebAuraRingtoneUpsellGating").isRingtoneUpsellTreatmentEnabled()
        )
          return [];
        if (r != null) return r;
        if (t.size > 0) return Array.from(t.values());
        r = (async function () {
          var r = await o("WAWebAuraRingtonePack").fetchRingtoneZip();
          if (n) return [];
          if (r == null) return [];
          try {
            var a = o("WAWebAuraRingtonePack").decodeRingtonePack(r);
            for (var i of a) {
              var l = i.data,
                s = i.displayName,
                u = i.id,
                c = i.mimeType,
                d = t.get(u);
              d != null && URL.revokeObjectURL(d.blobUrl);
              var m = URL.createObjectURL(new Blob([l], { type: c }));
              t.set(u, { id: u, displayName: s, blobUrl: m });
            }
            return Array.from(t.values());
          } catch (t) {
            return (
              o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[aura_ringtones] Preview pack could not be decoded: ",
                    "",
                  ])),
                String(t),
              ),
              await o("WAWebAuraRingtonePack").deleteCachedZip(),
              []
            );
          }
        })();
        try {
          return await r;
        } finally {
          r = null;
        }
      }
      function i() {
        n = !0;
        for (var e of t.values()) URL.revokeObjectURL(e.blobUrl);
        t.clear();
      }
      return { load: a, dispose: i };
    }
    l.createRingtonePreviewSession = s;
  },
  98,
);
