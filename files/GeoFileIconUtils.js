__d(
  "GeoFileIconUtils",
  [
    "meta-brand-grid-table-filled-16",
    "meta-brand-lines-rectangle-filled-16",
    "meta-brand-mountain-square-filled-16",
    "meta-brand-speaker-wavy-lines-filled-16",
    "meta-brand-triangle-right-square-filled-16",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([
        "3gp",
        "aa",
        "aac",
        "aax",
        "act",
        "aiff",
        "alac",
        "amr",
        "ape",
        "au",
        "awb",
        "dss",
        "dvf",
        "flac",
        "gsm",
        "iklax",
        "ivs",
        "m4a",
        "m4b",
        "m4p",
        "mmf",
        "movpkg",
        "mp3",
        "mpc",
        "msv",
        "nmf",
        "ogg",
        "opus",
        "ra",
        "raw",
        "rf64",
        "sln",
        "tta",
        "voc",
        "vox",
        "wav",
        "wma",
        "wv",
        "webm",
        "8svx",
        "cda",
      ]),
      s = new Set([
        "mkvt",
        "webm",
        "flv",
        "vob",
        "ogv",
        "ogg",
        "avi",
        "mts",
        "m2",
        "ts",
        "mov",
        "qt",
        "wmv",
        "rm",
        "asf",
        "amv",
        "mp4",
        "mpg",
        "mpeg",
        "mpv",
      ]),
      u = new Set(["jpg", "jpeg", "png", "svg", "gif"]),
      c = new Set([
        "doc",
        "pdf",
        "txt",
        "docx",
        "dot",
        "dotm",
        "dotx",
        "odt",
        "rtf",
        "wps",
      ]),
      d = new Set([
        "csv",
        "xlsx",
        "xlsm",
        "xlsb",
        "xltx",
        "xltm",
        "xls",
        "xlt",
      ]),
      m = function (n) {
        var t = n.split("."),
          r = t[t.length - 1].toLowerCase();
        return e.has(r)
          ? o("meta-brand-speaker-wavy-lines-filled-16")
              .metaBrandSpeakerWavyLinesFilled16
          : c.has(r)
            ? o("meta-brand-lines-rectangle-filled-16")
                .metaBrandLinesRectangleFilled16
            : u.has(r)
              ? o("meta-brand-mountain-square-filled-16")
                  .metaBrandMountainSquarePhotoSquareFilled16
              : d.has(r)
                ? o("meta-brand-grid-table-filled-16")
                    .metaBrandGridTableFilled16
                : s.has(r)
                  ? o("meta-brand-triangle-right-square-filled-16")
                      .metaBrandTriangleRightSquareVideoFilled16
                  : o("meta-brand-lines-rectangle-filled-16")
                      .metaBrandLinesRectangleFilled16;
      };
    l.getFileIcon = m;
  },
  98,
);
