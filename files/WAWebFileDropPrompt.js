__d(
  "WAWebFileDropPrompt",
  ["fbt", "WAWebABProps"],
  function (t, n, r, o, a, i, l, s) {
    function e() {
      return o("WAWebABProps").getABPropConfigValue(
        "big_screen_drag_and_drop_chat_improvements_enabled",
      )
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    l.getFileDropPrompt = e;
  },
  226,
);
