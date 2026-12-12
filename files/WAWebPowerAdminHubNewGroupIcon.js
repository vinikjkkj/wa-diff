__d(
  "WAWebPowerAdminHubNewGroupIcon",
  [
    "WALogger",
    "WAWebImageUtils",
    "WAWebMediaLoad",
    "WAWebNonEmptyString",
    "WAWebProfileCropConstants",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "image/";
    async function u(t) {
      if (!t.type.startsWith(s)) return { type: "unreadable" };
      var n = null;
      try {
        n = URL.createObjectURL(t);
        var a = await o("WAWebMediaLoad").loadImage(n, !1),
          i = Math.min(a.width, a.height);
        if (i < o("WAWebProfileCropConstants").PROF_PIC_MIN_SIDE)
          return { type: "tooSmall" };
        var l = Math.min(i, o("WAWebProfileCropConstants").PROF_PIC_MAX_SIDE),
          u = await o("WAWebImageUtils").crop({
            dHeight: l,
            dWidth: l,
            outputType:
              o("WAWebImageUtils").DATA_URL | o("WAWebImageUtils").CANVAS,
            sHeight: i,
            src: n,
            sWidth: i,
            sX: (a.width - i) / 2,
            sY: (a.height - i) / 2,
            whiteBackground: !0,
          }),
          c = await o("WAWebImageUtils").crop({
            sHeight: o("WAWebProfileCropConstants").PROF_PIC_THUMB_SIDE,
            src: u.images.canvas,
            sWidth: o("WAWebProfileCropConstants").PROF_PIC_THUMB_SIDE,
            sX: 0,
            sY: 0,
            whiteBackground: !0,
          }),
          d = o("WAWebNonEmptyString").asMaybeNonEmptyString(u.images.dataUrl),
          m = o("WAWebNonEmptyString").asMaybeNonEmptyString(c.images.dataUrl);
        return d == null || m == null
          ? { type: "unreadable" }
          : { icon: { full: d, thumb: m }, type: "icon" };
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[power-admin-hub] new group icon prepare failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("power-admin-hub-new-group-icon-prepare-failed"),
          { type: "unreadable" }
        );
      } finally {
        n != null && URL.revokeObjectURL(n);
      }
    }
    l.prepareNewGroupIcon = u;
  },
  98,
);
