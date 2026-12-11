__d(
  "WAWebChatPreferenceModel",
  [
    "WAWebBaseModel",
    "WAWebChatPreferenceCollection",
    "WAWebChatPreferenceGetters",
    "WAWebWid",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "defaultPreference",
      s = "comfortable";
    function u(e) {
      return e === "singleLine" ? "compact" : e != null ? e : s;
    }
    var c = !0,
      d = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.id = o("WAWebBaseModel").prop()),
            (t.wallpaper = o("WAWebBaseModel").prop()),
            (t.saveToCameraRoll = o("WAWebBaseModel").prop()),
            (t.showDoodle = o("WAWebBaseModel").prop()),
            (t.spellcheck = o("WAWebBaseModel").prop()),
            (t.transformTextEmoji = o("WAWebBaseModel").prop()),
            (t.enterIsSend = o("WAWebBaseModel").prop()),
            (t.autoplayAnimatedImages = o("WAWebBaseModel").prop()),
            (t.hdMediaEnabled = o("WAWebBaseModel").prop()),
            (t.chatlistDensity = o("WAWebBaseModel").prop()),
            (t.chatlistShowParentName = o("WAWebBaseModel").prop()),
            (t.hdMediaQualityChosen = o("WAWebBaseModel").prop()),
            (t.chatThemeId = o("WAWebBaseModel").prop()),
            (t.colorSchemeId = o("WAWebBaseModel").prop()),
            (t.stockWallpaperImageId = o("WAWebBaseModel").prop()),
            (t.wallpaperValue = o("WAWebBaseModel").prop()),
            (t.chatThemeValue = o("WAWebBaseModel").prop()),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getCollection = function () {
            return r("WAWebChatPreferenceCollection");
          }),
          (n.delete = function () {
            (e.prototype.delete.call(this),
              o("WAWebChatPreferenceGetters").clearChatPreferenceGetterCacheFor(
                this,
              ));
          }),
          t
        );
      })(o("WAWebBaseModel").BaseModel);
    ((d.Proxy = "chatPreference"),
      (d.idClass = r("WAWebWid")),
      (d.allowedIds = [e]));
    var m = o("WAWebBaseModel").defineModel(d);
    ((l.DEFAULT_PREFERENCE = e),
      (l.DEFAULT_CHATLIST_DENSITY = s),
      (l.resolveChatlistDensity = u),
      (l.DEFAULT_CHATLIST_SHOW_PARENT_NAME = c),
      (l.ChatPreference = m));
  },
  98,
);
