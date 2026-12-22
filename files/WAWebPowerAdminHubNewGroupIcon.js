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
      s,
      u = "image/";
    function c(e) {
      return e !== "" && !e.startsWith(u);
    }
    async function d(t) {
      if (c(t.type)) return "unreadable";
      var n = null;
      try {
        n = URL.createObjectURL(t);
        var a = await o("WAWebMediaLoad").loadImage(n, !1);
        return Math.min(a.width, a.height) <
          o("WAWebProfileCropConstants").PROF_PIC_MIN_SIDE
          ? "tooSmall"
          : "valid";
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
          "unreadable"
        );
      } finally {
        n != null && URL.revokeObjectURL(n);
      }
    }
    async function m(e) {
      if (c(e.type)) return { type: "unreadable" };
      var t = null;
      try {
        t = URL.createObjectURL(e);
        var n = await o("WAWebMediaLoad").loadImage(t, !1),
          a = Math.min(n.width, n.height);
        if (a < o("WAWebProfileCropConstants").PROF_PIC_MIN_SIDE)
          return { type: "tooSmall" };
        var i = Math.min(a, o("WAWebProfileCropConstants").PROF_PIC_MAX_SIDE),
          l = await o("WAWebImageUtils").crop({
            dHeight: i,
            dWidth: i,
            outputType:
              o("WAWebImageUtils").DATA_URL | o("WAWebImageUtils").CANVAS,
            sHeight: a,
            src: t,
            sWidth: a,
            sX: (n.width - a) / 2,
            sY: (n.height - a) / 2,
            whiteBackground: !0,
          }),
          u = await o("WAWebImageUtils").crop({
            sHeight: o("WAWebProfileCropConstants").PROF_PIC_THUMB_SIDE,
            src: l.images.canvas,
            sWidth: o("WAWebProfileCropConstants").PROF_PIC_THUMB_SIDE,
            sX: 0,
            sY: 0,
            whiteBackground: !0,
          }),
          d = o("WAWebNonEmptyString").asMaybeNonEmptyString(l.images.dataUrl),
          m = o("WAWebNonEmptyString").asMaybeNonEmptyString(u.images.dataUrl);
        return d == null || m == null
          ? { type: "unreadable" }
          : { icon: { full: d, thumb: m }, type: "icon" };
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[power-admin-hub] new group icon prepare failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("power-admin-hub-new-group-icon-prepare-failed"),
          { type: "unreadable" }
        );
      } finally {
        t != null && URL.revokeObjectURL(t);
      }
    }
    ((l.validateNewGroupIconFile = d), (l.prepareNewGroupIcon = m));
  },
  98,
);
