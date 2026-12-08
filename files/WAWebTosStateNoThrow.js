__d(
  "WAWebTosStateNoThrow",
  ["WALogger", "WAWebUserPrefsStore"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t, n) {
      try {
        if (!n().includes(t)) return "UNKNOWN";
        var a = r("WAWebUserPrefsStore").getUser("TOS_STATE_" + t);
        return typeof a == "string" &&
          (a === "UNKNOWN" ||
            a === "NOT_ACCEPTED" ||
            a === "SHOWN" ||
            a === "SOFT_OPT_IN" ||
            a === "ACCEPTED")
          ? a
          : "UNKNOWN";
      } catch (n) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Unexpected error when getting notice id state: ",
                  "",
                ])),
              t,
            )
            .tags("tos-manager")
            .sendLogs("Unexpected error when getting notice id state"),
          "UNKNOWN"
        );
      }
    }
    l.default = s;
  },
  98,
);
