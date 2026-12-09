__d(
  "WAWebMediaProvenanceReadLog",
  ["WALogger", "WAWebMediaProvenanceOperationLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      var t = e.endedAt,
        n = e.isChannel,
        r = e.mediaType,
        a = e.result,
        i = e.sizeBucket,
        l = e.startedAt;
      try {
        o("WAWebMediaProvenanceOperationLogger")
          .startMediaProvenanceOperation({
            mediaFormat:
              a.ok && a.read.kind === "read" ? a.read.mediaFormat : null,
            mediaType: r,
            operation: "read",
            sizeBucket: i,
            startedAt: l,
          })
          .end(function () {
            return c(a, n);
          }, t);
      } catch (e) {
        u();
      }
    }
    function u() {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[media-sgi] provenance operation logging failed",
            ])),
        )
        .sendLogs("media-sgi-provenance-operation-logging-failed");
    }
    function c(e, t) {
      return e.ok
        ? (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "no_source"
            )
              return o("WAWebMediaProvenanceOperationLogger").SKIPPED;
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "oversize"
            )
              return t
                ? o("WAWebMediaProvenanceOperationLogger").failure(
                    "invalid_input",
                  )
                : o("WAWebMediaProvenanceOperationLogger").SKIPPED;
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "read" &&
              "engineErrorCode" in e
            ) {
              var n = e.engineErrorCode;
              return n != null
                ? o("WAWebMediaProvenanceOperationLogger").engineReadEnd(n)
                : o("WAWebMediaProvenanceOperationLogger").SUCCESS;
            }
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e,
            );
          })(e.read)
        : o("WAWebMediaProvenanceOperationLogger").exceptionEnd(e.error);
    }
    ((l.logRead = s), (l.logFailed = u));
  },
  98,
);
