__d(
  "WAWebHatchVmDebugExport",
  [
    "WAWebDownloadLogFile",
    "WAWebFileSaver",
    "WAWebFileSaverTypes",
    "WAWebHatchJsonText",
    "WAWebHatchVmDebugFormat",
    "WAWebHatchVmDebugStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 2;
    function s(e, t) {
      var n =
          t === "json"
            ? {
                extension: o("WAWebFileSaverTypes").AllowedFileExtensions.JSON,
                text: u(e),
                type: "application/json",
              }
            : t === "txt"
              ? {
                  extension: o("WAWebFileSaverTypes").AllowedFileExtensions.TXT,
                  text: c(e),
                  type: "text/plain",
                }
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })(),
        r = n.extension,
        a = n.text,
        i = n.type;
      return o("WAWebFileSaver").FileSaver.downloadData(
        new Blob([a], { type: i }),
        "hatch-vm-calls-" + o("WAWebDownloadLogFile").getLogFileTimestamp(),
        r,
      );
    }
    function u(t) {
      var n;
      return (n = JSON.stringify(t, null, e)) != null ? n : "[]";
    }
    function c(e) {
      return e
        .map(function (e) {
          return d(e) + "\n";
        })
        .join("\n");
    }
    function d(e) {
      var t = e.attempts.length,
        n = t === 1 ? "1 attempt" : t + " attempts";
      return ["Trace " + e.id + " \xB7 " + n]
        .concat(e.attempts.map(m))
        .join("\n");
    }
    function m(e) {
      var t = [e.id, e.operation, e.path, e.service].concat(
          o("WAWebHatchVmDebugFormat").attemptStats(e),
          [
            e.sent && e.outcome.kind === "pending" ? "sent" : "",
            o("WAWebHatchVmDebugStore").isVmDebugAttemptNotSent(e)
              ? "not sent"
              : "",
          ],
        ),
        n = o("WAWebHatchVmDebugFormat").responseBody(e.outcome);
      return [
        t
          .filter(function (e) {
            return e !== "";
          })
          .join(" \xB7 "),
      ]
        .concat(
          e.stream == null ? [] : [p(e.stream)],
          ["Request body:", _(e.requestBody)],
          n == null ? [] : ["Response body:", _(n)],
        )
        .join("\n");
    }
    function p(e) {
      var t = e.bytesIn,
        n = e.bytesOut,
        r = e.chunksIn,
        o = e.chunksOut,
        a = e.statusCode,
        i = a == null ? "no stream status" : "stream status " + a;
      return (
        i +
        " \xB7 chunks in/out " +
        r +
        "/" +
        o +
        " \xB7 bytes in/out " +
        t +
        "/" +
        n
      );
    }
    function _(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "none"
        )
          return "(none)";
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "omitted" &&
          "why" in e &&
          "byteLength" in e
        ) {
          var t = e.why,
            n = e.byteLength;
          return "(omitted: " + t + ", " + n + " bytes)";
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "json" &&
          "text" in e &&
          e.truncated === !0
        ) {
          var r = e.text;
          return o("WAWebHatchJsonText").formatTruncatedJsonText(r);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "json" &&
          "text" in e
        ) {
          var a = e.text;
          return o("WAWebHatchJsonText").formatJsonText(a);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    ((l.downloadVmDebugExport = s),
      (l.formatVmDebugTracesJson = u),
      (l.formatVmDebugTracesText = c));
  },
  98,
);
