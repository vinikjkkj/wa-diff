__d(
  "WAWebAuraRingtonePlayback",
  [
    "WALogger",
    "WAWebAuraRingtoneDownloader",
    "WAWebAuraRingtonePrefs",
    "WAWebAuraRingtoneUpsellGating",
    "WAWebUserPrefsNotifications",
    "bx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p = r("bx").getURL(r("bx")("78755"));
    function _(t) {
      if (!o("WAWebUserPrefsNotifications").getGlobalCallRingtone())
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[aura_ringtones] Call sound is off",
              ])),
          ),
          o("WAWebAuraRingtonePrefs").NONE_RINGTONE_ID
        );
      if (t != null) {
        var n = o("WAWebAuraRingtonePrefs").getChatRingtoneId(t);
        if (n != null)
          return (
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[aura_ringtones] Resolved ringtone ID: ",
                  " (per-chat)",
                ])),
              n,
            ),
            n
          );
      }
      var r = o("WAWebAuraRingtonePrefs").getSelectedRingtoneId();
      return r === o("WAWebAuraRingtonePrefs").DEFAULT_RINGTONE_ID ||
        (r === o("WAWebAuraRingtonePrefs").NONE_RINGTONE_ID &&
          o("WAWebAuraRingtoneUpsellGating").isRingtoneUpsellTreatmentEnabled(
            !0,
          ))
        ? null
        : (o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[aura_ringtones] Resolved ringtone ID: ",
                " (global)",
              ])),
            r,
          ),
          r);
    }
    function f(e) {
      var t = _(e);
      if (t == null) return p;
      if (t === o("WAWebAuraRingtonePrefs").NONE_RINGTONE_ID)
        return (
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[aura_ringtones] Using silent ringtone",
              ])),
          ),
          null
        );
      var n = o("WAWebAuraRingtoneDownloader").getRingtoneBlobUrl(t);
      if (n != null)
        return (
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[aura_ringtones] Using premium ringtone URL: ",
                "",
              ])),
            t,
          ),
          n
        );
      if (
        e != null &&
        o("WAWebAuraRingtonePrefs").getChatRingtoneId(e) != null
      ) {
        var r = o("WAWebAuraRingtonePrefs").getSelectedRingtoneId();
        if (
          r !== o("WAWebAuraRingtonePrefs").DEFAULT_RINGTONE_ID &&
          r !== o("WAWebAuraRingtonePrefs").NONE_RINGTONE_ID
        ) {
          var a = o("WAWebAuraRingtoneDownloader").getRingtoneBlobUrl(r);
          if (a != null)
            return (
              o("WALogger").LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[aura_ringtones] chat tone uncached, fallback: ",
                    "",
                  ])),
                r,
              ),
              a
            );
        }
      }
      return p;
    }
    ((l.getRingtoneId = _), (l.getRingtoneURL = f));
  },
  98,
);
