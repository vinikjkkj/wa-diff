__d(
  "WAWebProfileCropWidth",
  ["WAWebProfileCropConstants"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return Math.min(
        Math.max(e * 2, o("WAWebProfileCropConstants").PROF_PIC_MIN_SIDE),
        t != null ? t : o("WAWebProfileCropConstants").PROF_PIC_MAX_SIDE,
      );
    }
    l.getRectangleCropWidth = e;
  },
  98,
);
