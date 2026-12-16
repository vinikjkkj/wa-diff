__d(
  "WAWebCallingSettingsDeviceLabels",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    function e(e, t, n, r) {
      return e != null
        ? e.label
        : t != null
          ? u(t)
          : r && n
            ? s._(/*BTDS*/ "")
            : n
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "");
    }
    function u(e) {
      return e.kind === "choose"
        ? s._(/*BTDS*/ "")
        : e.deviceKind === "audiooutput"
          ? s._(/*BTDS*/ "")
          : e.deviceKind === "audioinput"
            ? s._(/*BTDS*/ "")
            : e.deviceKind === "videoinput"
              ? s._(/*BTDS*/ "")
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e.deviceKind,
                  );
                })();
    }
    ((l.getCallingSettingsDeviceTriggerLabel = e),
      (l.getCallingSettingsAccessRequestLabel = u));
  },
  226,
);
