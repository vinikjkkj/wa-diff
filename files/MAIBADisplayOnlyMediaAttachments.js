__d(
  "MAIBADisplayOnlyMediaAttachments",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = [],
      l = new Map();
    function s(e, t) {
      if (!(e == null || t == null)) {
        var n = t.flatMap(function (e) {
          var t;
          return e.media_url == null || e.media_url === ""
            ? []
            : [
                {
                  filename: null,
                  fileSize: null,
                  maibaInternalKind:
                    (t = e.maiba_internal_kind) != null ? t : null,
                  mediaType: e.media_type,
                  mimeType: null,
                  uploadBlockedReason: null,
                  url: e.media_url,
                },
              ];
        });
        n.length > 0 && l.set(e, n);
      }
    }
    function u(t) {
      var n;
      return t == null ? e : (n = l.get(t)) != null ? n : e;
    }
    ((i.saveMAIBADisplayOnlyMediaAttachments = s),
      (i.getMAIBADisplayOnlyMediaAttachments = u));
  },
  66,
);
