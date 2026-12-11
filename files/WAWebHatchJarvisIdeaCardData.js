__d(
  "WAWebHatchJarvisIdeaCardData",
  ["WAWebHatchFrontendGating", "WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = u(e),
        n = o("WAWebHatchJsonReaders").trimToNull(
          o("WAWebHatchJsonReaders").readStringOrEmpty(e, "title"),
        );
      return t == null || n == null
        ? null
        : babelHelpers.extends({ ideaId: t, title: n, summary: d(e) }, m(e), {
            showDoItButton:
              o("WAWebHatchJsonReaders").readBool(e, "show_do_it_button") !==
              !1,
          });
    }
    function s(e, t, n) {
      return (
        !n &&
        !t &&
        e.showDoItButton &&
        o("WAWebHatchFrontendGating").isHatchIdeasEnabled()
      );
    }
    function u(e) {
      var t;
      return (t = c(e, "idea_id")) != null ? t : c(e, "id");
    }
    function c(e, t) {
      var n = o("WAWebHatchJsonReaders").readString(e, t);
      return n == null || o("WAWebHatchJsonReaders").isBlankText(n) ? null : n;
    }
    function d(e) {
      return o("WAWebHatchJsonReaders").readBool(e, "summary_hidden") === !0
        ? null
        : o("WAWebHatchJsonReaders").trimToNull(
            o("WAWebHatchJsonReaders").readStringOrEmpty(e, "summary"),
          );
    }
    function m(e) {
      var t = p(e),
        n = o("WAWebHatchJsonReaders").readNonEmptyString(t, "url"),
        r =
          n == null
            ? null
            : o("WAWebHatchJsonReaders").readNonEmptyString(t, "mimeType");
      return { iconPath: n, iconMimeType: r };
    }
    function p(e) {
      var t,
        n = o("WAWebHatchJsonReaders").readArray(
          o("WAWebHatchJsonReaders").readObject(
            o("WAWebHatchJsonReaders").readObject(e, "presentation"),
            "icon",
          ),
          "variants",
        );
      return n == null || n.length === 0
        ? null
        : (t = n.find(function (e) {
              return (
                o("WAWebHatchJsonReaders").readString(e, "role") === "thumbnail"
              );
            })) != null
          ? t
          : n[0];
    }
    ((l.parseHatchJarvisIdeaCard = e), (l.canRunHatchJarvisIdea = s));
  },
  98,
);
