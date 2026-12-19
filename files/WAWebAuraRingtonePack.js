__d(
  "WAWebAuraRingtonePack",
  ["WALogger", "fflate"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p =
        "https://static.whatsapp.net/wa/static/downloadable?category=ringtone&id=aura-ringtones",
      _ = 1,
      f = "aura-ringtones-v" + String(_);
    async function g() {
      try {
        var e = await caches.open(f),
          t = await e.match(p);
        return t != null ? await t.arrayBuffer() : null;
      } catch (e) {
        return null;
      }
    }
    async function h(e) {
      e === void 0 && (e = f);
      try {
        await caches.delete(e);
      } catch (e) {}
    }
    async function y() {
      var t = await g();
      if (t != null)
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[aura_ringtones] loaded ringtone zip from cache, size: ",
                "",
              ])),
            t.byteLength,
          ),
          t
        );
      var n;
      try {
        n = await window.fetch(p);
      } catch (e) {
        return (
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[aura_ringtones] Error fetching ringtone zip",
              ])),
          ),
          null
        );
      }
      if (!n.ok)
        return (
          o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[aura_ringtones] Failed to fetch ringtone zip: ",
                "",
              ])),
            n.status,
          ),
          null
        );
      try {
        var r = await caches.open(f);
        await r.put(p, n.clone());
      } catch (e) {
        o("WALogger").WARN(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[aura_ringtones] Failed to write ringtone zip to cache: ",
              "",
            ])),
          String(e),
        );
      }
      try {
        return await n.arrayBuffer();
      } catch (e) {
        return (
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[aura_ringtones] Failed to read ringtone zip body: ",
                "",
              ])),
            String(e),
          ),
          null
        );
      }
    }
    function C(e) {
      var t = e.split(/[/\\]/);
      return t[t.length - 1];
    }
    function b(e) {
      var t = e.lastIndexOf(".");
      return t > 0 ? e.substring(0, t) : e;
    }
    var v = new Map([
      [".m4r", "audio/mp4"],
      [".m4a", "audio/mp4"],
      [".ogg", "audio/ogg"],
      [".mp3", "audio/mpeg"],
    ]);
    function S(e) {
      for (var t of v) {
        var n = t[0],
          r = t[1];
        if (e.endsWith(n)) return r;
      }
      return null;
    }
    function R(e) {
      var t = o("fflate").unzipSync(new Uint8Array(e)),
        n = Object.keys(t);
      o("WALogger").LOG(
        m ||
          (m = babelHelpers.taggedTemplateLiteralLoose([
            "[aura_ringtones] Extracted ",
            " files from zip",
          ])),
        n.length,
      );
      var r = [];
      for (var a of n)
        if (!(a.startsWith("__MACOSX") || a.endsWith("/"))) {
          var i = S(a);
          if (i != null) {
            var l = C(a);
            r.push({
              id: l.toLowerCase(),
              displayName: b(l),
              fileName: a,
              data: t[a],
              mimeType: i,
            });
          }
        }
      return r;
    }
    ((l.RINGTONES_ENDPOINT = p),
      (l.RINGTONE_PACK_VERSION = _),
      (l.deleteCachedZip = h),
      (l.fetchRingtoneZip = y),
      (l.decodeRingtonePack = R));
  },
  98,
);
