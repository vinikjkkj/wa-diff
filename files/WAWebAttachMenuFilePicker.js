__d(
  "WAWebAttachMenuFilePicker",
  ["$InternalEnum", "WAWebMimeTypes"],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum").Mirrored([
      "AUDIO",
      "DOCUMENT",
      "IMAGE",
      "VIDEO",
      "MEDIA",
    ]);
    function s(t, n, r, a) {
      var i;
      a === void 0 && (a = document);
      var l =
          (i = t.acceptOverride) != null
            ? i
            : t.accept === e.AUDIO
              ? o("WAWebMimeTypes").AUDIO_MIMES
              : t.accept === e.DOCUMENT
                ? o("WAWebMimeTypes").DOC_MIMES
                : t.accept === e.IMAGE
                  ? o("WAWebMimeTypes").IMAGE_MIMES
                  : t.accept === e.VIDEO
                    ? o("WAWebMimeTypes").EXTENDED_VIDEO_MIMES
                    : t.accept === e.MEDIA
                      ? o("WAWebMimeTypes").IMAGE_MIMES +
                        "," +
                        o("WAWebMimeTypes").EXTENDED_VIDEO_MIMES
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              t.accept,
                          );
                        })(),
        s = a.createElement("input");
      ((s.type = "file"),
        (s.accept = l),
        (s.multiple = t.multiple),
        (s.style.display = "none"));
      var u = function () {
        s.remove();
      };
      ((s.onchange = function () {
        var e,
          o = Array.from((e = s.files) != null ? e : []);
        if ((u(), r(), !!o.length)) {
          var a = o.map(t.transformAttachment);
          n(a);
        }
      }),
        (s.oncancel = function () {
          (u(), r());
        }),
        a.body.appendChild(s),
        s.click());
    }
    ((l.FilePickerMimeType = e), (l.createFilePicker = s));
  },
  98,
);
