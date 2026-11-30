__d(
  "CometAudioLanguageUtils",
  [
    "AutoDubbingConsumptionFalcoEvent",
    "AutoDubbingFalcoEvent",
    "CometAudioLanguageMenuItemsMutation",
    "CometAudioLanguageSupportedLanguagesEnum",
    "CometAudioLanguageUtils_doNotTranslate.graphql",
    "CometAudioLanguageUtils_dubbedDescription.graphql",
    "CometAudioLanguageUtils_dubbingInfo.graphql",
    "CometAudioLanguageUtils_dubtrackMapping.graphql",
    "CometRelay",
    "CometVideoPlayerAutoDubbingWWWStrings",
    "CurrentLocale",
    "VideoPlayerAudioTrackUtils",
    "cometPushToast",
    "gkx",
    "intlList",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["label"],
      s,
      u,
      c,
      d,
      m,
      p = m || (m = o("react")),
      _ = p.useCallback,
      f = p.useEffect,
      g = p.useMemo,
      h = p.useRef,
      y = null,
      C = function (t, n, o, a, i, l) {
        var e = {
          client_extra_data: {
            dubbing_type_from: o == null ? "original" : o,
            dubbing_type_to: a == null ? "original" : a,
            lang_from: t != null ? t : "original",
            lang_to: n != null ? n : "original",
            player_type: "Reel",
          },
          event: i,
          video_id: l != null ? l : "",
        };
        r("AutoDubbingConsumptionFalcoEvent").log(function () {
          return e;
        });
      },
      b = function (t, n) {
        var e,
          r = (e = t == null ? void 0 : t.lang) != null ? e : null;
        return (
          (t == null ? void 0 : t.lang) === null &&
            t.role == null &&
            (r = n != null ? n : null),
          r
        );
      },
      v = function (t, n, o) {
        var e = {
          client_extra_data: { lang: t != null ? t : "" },
          event: o,
          video_id: n != null ? n : "",
        };
        r("AutoDubbingConsumptionFalcoEvent").log(function () {
          return e;
        });
      };
    function S(e) {
      var t,
        r = o("CometRelay").useFragment(
          s !== void 0
            ? s
            : (s = n("CometAudioLanguageUtils_dubtrackMapping.graphql")),
          e,
        );
      return (t = r == null ? void 0 : r.dubbed_track_mapping) != null
        ? t
        : null;
    }
    var R = function (t) {
      var e = null;
      if (t != null) {
        var n;
        e =
          (n = t.find(function (e) {
            return e.dubbing_type === "NONE" && e.audio_lang != null;
          })) == null
            ? void 0
            : n.audio_lang;
      }
      return e;
    };
    function L(e, t) {
      var r,
        a,
        i,
        l = o("CometRelay").useFragment(
          u !== void 0
            ? u
            : (u = n("CometAudioLanguageUtils_dubbedDescription.graphql")),
          e,
        );
      if (t == null) return null;
      var s =
        l == null || (r = l.dubbed_track_mapping) == null
          ? void 0
          : r.find(function (e) {
              var n;
              return (
                e.audio_lang === t &&
                e.dubbing_type !== "NONE" &&
                ((n = e.description) == null ? void 0 : n.text) != null
              );
            });
      return (a = s == null || (i = s.description) == null ? void 0 : i.text) !=
        null
        ? a
        : null;
    }
    function E(e, t) {
      return g(
        function () {
          var n = {},
            a = null;
          if (e != null && t != null) {
            var i = {},
              l = {},
              s =
                t.some(function (e) {
                  return e.dubbing_type === "AUTODUB";
                }) &&
                t.some(function (e) {
                  return e.dubbing_type === "BYOA";
                }),
              u = s && r("gkx")("7622");
            (t.forEach(function (e) {
              var t = null;
              e.dubbing_type === "NONE" && e.audio_lang != null
                ? ((t = "Default"), (a = e.audio_lang))
                : (t = e.audio_lang);
              var n = o("VideoPlayerAudioTrackUtils").getIntlDisplayName(
                r("CurrentLocale").get(),
                e.audio_lang,
              );
              n != null &&
                t != null &&
                ((i[t] = n.charAt(0).toUpperCase() + n.slice(1)),
                t in l && l[t] !== e.dubbing_type
                  ? (l[t] = null)
                  : (l[t] = e.dubbing_type));
            }),
              e.forEach(function (e) {
                if (e.lang !== null && !(e.id in n) && e.lang in i) {
                  var t = i[e.lang],
                    r = l[e.lang];
                  if (e.role === "description")
                    t =
                      t +
                      " \xB7 " +
                      o(
                        "CometVideoPlayerAutoDubbingWWWStrings",
                      ).AUDIO_DESCRIPTION_LABEL.toString();
                  else if (
                    u &&
                    r != null &&
                    (r === "AUTODUB" || r === "BYOA")
                  ) {
                    var a = o(
                      "CometVideoPlayerAutoDubbingWWWStrings",
                    ).getDubbingLabel(r);
                    a != null && (t = t + " \xB7 " + a.toString());
                  }
                  n[e.id] = babelHelpers.extends({}, e, { label: t });
                } else if (e.displayLabel === "Default") {
                  var s,
                    c = o(
                      "CometVideoPlayerAutoDubbingWWWStrings",
                    ).ORIGINAL_AUDIO_LABEL.toString();
                  if (i[(s = e.lang) != null ? s : "Default"]) {
                    var d;
                    c = i[(d = e.lang) != null ? d : "Default"] + " \xB7 " + c;
                  }
                  n[e.id] = babelHelpers.extends({}, e, { label: c });
                }
              }));
          }
          var c = Object.values(n).sort(function (e, t) {
            return e.role === null
              ? -1
              : t.role === null
                ? 1
                : e.label.localeCompare(t.label);
          });
          return { allAvailableTracks: c, originalLanguage: a };
        },
        [e, t],
      );
    }
    function k(e) {
      var t,
        r = o("CometRelay").useFragment(
          c !== void 0
            ? c
            : (c = n("CometAudioLanguageUtils_doNotTranslate.graphql")),
          e,
        );
      return r == null || (t = r.audio_settings) == null
        ? void 0
        : t.do_not_translate_languages_string;
    }
    function I(e) {
      var t = null;
      if (e == null || e.length === 0) t = null;
      else {
        var n = [];
        (e.forEach(function (e) {
          var t = o("VideoPlayerAudioTrackUtils").getIntlDisplayName(
            r("CurrentLocale").get(),
            e,
          );
          t != null &&
            ((t = t.charAt(0).toUpperCase() + t.slice(1)), n.push(t));
        }),
          n.sort(),
          (t = r("intlList")(n)));
      }
      return t;
    }
    var T = function (t) {
      return o("VideoPlayerAudioTrackUtils").getIntlDisplayName(
        r("CurrentLocale").get(),
        t,
      );
    };
    function D(e) {
      var t = [];
      return (
        e.forEach(function (e) {
          var n = T(e);
          n != null && t.push(n.charAt(0).toUpperCase() + n.slice(1));
        }),
        t.length === 0 ? null : r("intlList")(t)
      );
    }
    var x = function (n) {
      var t = n.controller,
        r = n.originalLanguage,
        o = n.saveAndLogPreferredLanguage,
        a = n.selectedTrack,
        i = n.setPause,
        l = n.setUpdatedTargetAudioTrack,
        s = n.updatedTargetAudioTrack,
        u = n.videoId;
      if ((t == null ? void 0 : t.selectVideoVariant) != null && a) {
        var c = a.label,
          d = babelHelpers.objectWithoutPropertiesLoose(a, e);
        (t.selectVideoVariant({ lang: d.lang, role: d.role }),
          i(!1, "AUDIO_LANGUAGE_SELECTOR"));
        var m = b(d, r),
          p = b(s != null ? s : null, r);
        (o(p, m, s == null ? void 0 : s.role, a.role, u), l(d));
      }
    };
    function $() {
      var e = o("CometRelay").useMutation(
          o("CometAudioLanguageMenuItemsMutation")
            .setUserPreferredAudioLanguageDataMutation,
        ),
        t = e[0],
        n = e[1];
      return function (e, n, r, o, a) {
        (n != null &&
          t({
            onCompleted: function (t, n) {},
            onError: function () {},
            variables: { input: { language_code: n } },
          }),
          C(
            e != null ? e : null,
            n != null ? n : null,
            r != null ? r : null,
            o != null ? o : null,
            "fb_reel_auto_dub_consumption_preferred_language_changed",
            a != null ? a : null,
          ));
      };
    }
    function P(e, t) {
      var a,
        i,
        l,
        s = r("gkx")("17327"),
        u = r("gkx")("19163"),
        c = r("gkx")("21790"),
        m = o("CometRelay").useFragment(
          d !== void 0
            ? d
            : (d = n("CometAudioLanguageUtils_dubbingInfo.graphql")),
          e,
        ),
        p = null,
        _ = y,
        f = null;
      if (
        !t &&
        m != null &&
        (m == null ? void 0 : m.dubbed_track_mapping) != null &&
        (m == null ? void 0 : m.dubbed_track_mapping.length) > 0 &&
        s
      ) {
        var g,
          h,
          C,
          b,
          v =
            (g =
              (h = m.dubbed_track_mapping.find(function (e) {
                return e.dubbing_type === "NONE";
              })) == null
                ? void 0
                : h.audio_lang) != null
              ? g
              : null,
          S = !1;
        v != null &&
          (S =
            m.dubbed_track_mapping.filter(function (e) {
              return e.audio_lang === v;
            }).length > 1);
        var R =
            (C = m.audio_settings) == null
              ? void 0
              : C.do_not_translate_languages_string,
          L =
            m == null || (b = m.audio_settings) == null
              ? void 0
              : b.preferred_language_string;
        if (c) {
          var E,
            k,
            I,
            T =
              (E = m.audio_settings) == null
                ? void 0
                : E.resolved_preferred_audio_languages_string,
            D = m.dubbed_track_mapping;
          ((R = T),
            (L =
              ((k = m.audio_settings) == null
                ? void 0
                : k.has_primary_preferred_audio_language) === !0 &&
              (I =
                T == null
                  ? void 0
                  : T.find(function (e) {
                      return D.some(function (t) {
                        return t.audio_lang === e;
                      });
                    })) != null
                ? I
                : null));
        }
        var x =
            m == null ? void 0 : m.viewer_best_language_prediction_for_dubbing,
          $ = m.audio_user_preferred_language;
        (v != null && R != null && R.includes(v)
          ? ((_ = v),
            (p =
              "fb_reel_auto_dub_consumption_do_not_translate_languages_match"))
          : L != null &&
              m.dubbed_track_mapping.find(function (e) {
                return e.audio_lang === L;
              }) != null
            ? ((_ = L),
              (p = "fb_reel_auto_dub_consumption_preferred_language_match"))
            : u &&
                x != null &&
                x !== v &&
                m.dubbed_track_mapping.find(function (e) {
                  return e.audio_lang === x;
                }) != null
              ? ((_ = x), (p = "fb_reel_auto_dub_consumption_blp_match"))
              : u &&
                $ != null &&
                $ !== v &&
                m.dubbed_track_mapping.find(function (e) {
                  return e.audio_lang === $;
                }) != null &&
                ((_ = $),
                (p = "fb_reel_auto_dub_consumption_fallback_to_app_lang")),
          (f = _),
          S && _ === v && (_ = y));
      }
      return {
        appLanguage: m == null ? void 0 : m.audio_user_preferred_language,
        event: p,
        hasPrimaryPreferredLanguage:
          (m == null || (a = m.audio_settings) == null
            ? void 0
            : a.has_primary_preferred_audio_language) === !0,
        lang: _,
        loggingLang: f,
        preferredLanguages:
          (i =
            m == null || (l = m.audio_settings) == null
              ? void 0
              : l.resolved_preferred_audio_languages_string) != null
            ? i
            : [],
      };
    }
    var N = function (t) {
      switch (t) {
        case "fb_reel_auto_dub_consumption_preferred_language_match":
          return "PREFERRED";
        case "fb_reel_auto_dub_consumption_blp_match":
        case "fb_reel_auto_dub_consumption_fallback_to_app_lang":
          return "AUTO_DETECTED";
        default:
          return "NONE";
      }
    };
    function M() {
      var e = g(function () {
        var e = Array.from(
            r("CometAudioLanguageSupportedLanguagesEnum").members(),
            function (e) {
              return e.valueOf().toLowerCase();
            },
          ),
          t = r("CurrentLocale").get(),
          n = e
            .map(function (e) {
              var n = o("VideoPlayerAudioTrackUtils").getIntlDisplayName(t, e);
              return n != null ? [e, n] : null;
            })
            .filter(function (e) {
              return e !== null && e[1] != null;
            });
        return (
          n.sort(function (e, t) {
            return (e[1] || "").localeCompare(t[1] || "");
          }),
          n
        );
      }, []);
      return e;
    }
    var w = function (t) {
        var e = t.availableAudioTracks,
          n = t.controller,
          r = t.currentValue,
          o = t.originalVideoLanguage,
          a = t.selectedLanguages,
          i = t.setSelectedLanguages,
          l;
        return (
          a.includes(r)
            ? (l = a.filter(function (e) {
                return e !== r;
              }))
            : ((l = [].concat(a, [r])),
              o != null &&
                r === o &&
                A({
                  availableAudioTracks: e,
                  controller: n,
                  originalVideoLanguage: o,
                })),
          i(l),
          l
        );
      },
      A = function (t) {
        var e = t.availableAudioTracks,
          n = t.controller,
          r = t.originalVideoLanguage;
        if (r != null && n != null && e != null) {
          var o = e.find(function (e) {
            return e.role == null;
          });
          o != null &&
            (n == null || n.selectVideoVariant({ lang: o.lang, role: o.role }));
        }
      },
      F = function (t) {
        var e = t.availableAudioTracks,
          n = t.hasPrimaryPreferredLanguage,
          r = t.originalVideoLanguage,
          o = t.preferredLanguages;
        if (e == null) return null;
        if (r != null && o.includes(r)) {
          var a;
          return (a = e.find(function (e) {
            return e.role == null;
          })) != null
            ? a
            : null;
        }
        if (!n) return null;
        var i = function (n) {
            var t = e.find(function (e) {
              return e.lang === n;
            });
            if (t != null) return { v: t };
          },
          l;
        for (var s of o) if (((l = i(s)), l)) return l.v;
        return null;
      },
      O = function (t) {
        var e = t.availableAudioTracks,
          n = t.controller,
          r = t.hasPrimaryPreferredLanguage,
          o = t.originalVideoLanguage,
          a = t.preferredLanguages,
          i = F({
            availableAudioTracks: e,
            hasPrimaryPreferredLanguage: r,
            originalVideoLanguage: o,
            preferredLanguages: a,
          });
        i != null &&
          n != null &&
          n.selectVideoVariant({ lang: i.lang, role: i.role });
      },
      B = function (t) {
        var e = t.onClose,
          n = t.rating,
          a = t.ratingDetails,
          i = t.selectedReasons,
          l = t.targetAudioLang,
          s = t.video_id,
          u = {
            event: "fb_reel_auto_dub_feedback",
            extra_data: {
              feedback: a != null ? a : "",
              player_type: "Reel",
              rating_reasons: JSON.stringify(i),
              selected_language: l != null ? l : "unknown",
              selected_rating: n != null ? n : "unknown",
            },
            video_id: s != null ? String(s) : "",
          };
        (r("AutoDubbingFalcoEvent").log(function () {
          return u;
        }),
          e(),
          o("cometPushToast").cometPushToast(
            {
              message: o("CometVideoPlayerAutoDubbingWWWStrings")
                .AUDIO_LANGUAGE_RATE_TOAST,
              withoutCloseButton: !0,
            },
            2e3,
          ));
      },
      W = function (t, n) {
        var e = {
          client_extra_data: { languages: t.join(",") },
          event:
            "fb_reel_auto_dub_consumption_do_not_translate_languages_changed",
          video_id: n != null ? String(n) : "",
        };
        r("AutoDubbingConsumptionFalcoEvent").log(function () {
          return e;
        });
      },
      q = function (t, n) {
        var e = {
          client_extra_data: {
            languages: t.join(","),
            source: "preferred_languages",
          },
          event:
            "fb_reel_auto_dub_consumption_do_not_translate_languages_changed",
          video_id: n != null ? String(n) : "",
        };
        r("AutoDubbingConsumptionFalcoEvent").log(function () {
          return e;
        });
      },
      U = function (t, n, o) {
        var e = {
          client_extra_data: {
            lang_from: t != null ? t : "none",
            lang_to: n != null ? n : "none",
            player_type: "Reel",
            source: "preferred_languages",
          },
          event: "fb_reel_auto_dub_consumption_preferred_language_changed",
          video_id: o != null ? String(o) : "",
        };
        r("AutoDubbingConsumptionFalcoEvent").log(function () {
          return e;
        });
      },
      V = function (t, n) {
        var e = {
          client_extra_data: { reason: t.message },
          event: "fb_reel_auto_dub_consumption_preferred_languages_save_failed",
          video_id: n != null ? String(n) : "",
        };
        r("AutoDubbingConsumptionFalcoEvent").log(function () {
          return e;
        });
      };
    function H() {
      var e = o("CometRelay").useMutation(
          o("CometAudioLanguageMenuItemsMutation")
            .setUserPreferredAudioLanguagesDataMutation,
        ),
        t = e[0],
        n = e[1];
      return _(
        function (e, n, r, a) {
          t({
            onCompleted: function (o) {
              var t;
              (q(e, r),
                e[0] !== n && U(n, e[0], r),
                a == null ||
                  a(
                    ((t = o.set_user_preferred_audio_languages) == null ||
                    (t = t.audio_settings) == null
                      ? void 0
                      : t.has_primary_preferred_audio_language) === !0,
                  ));
            },
            onError: function (t) {
              (V(t, r),
                o("cometPushToast").cometPushToast(
                  {
                    message: o("CometVideoPlayerAutoDubbingWWWStrings")
                      .PREFERRED_LANGUAGES_SAVE_FAILED_TOAST,
                    withoutCloseButton: !0,
                  },
                  3e3,
                ));
            },
            updater: function (t) {
              var e,
                n =
                  (e = t.getRootField("set_user_preferred_audio_languages")) ==
                  null
                    ? void 0
                    : e.getLinkedRecord("audio_settings"),
                o = r != null ? t.get(r) : null;
              n != null && o != null && o.setLinkedRecord(n, "audio_settings");
            },
            variables: { input: { language_codes: e } },
          });
        },
        [t],
      );
    }
    function G() {
      var e = o("CometRelay").useMutation(
          o("CometAudioLanguageMenuItemsMutation")
            .setDoNotTranslateLanguageDataMutation,
        ),
        t = e[0],
        n = e[1];
      return function (e, n) {
        t({
          onCompleted: function () {
            W(e, n);
          },
          onError: function () {},
          optimisticResponse: {
            audio_settings: { do_not_translate_languages_string: e, id: n },
          },
          variables: { input: { language_codes: e } },
        });
      };
    }
    var z = function (t, n, o, a) {
        var e = {
          client_extra_data: {
            fromTrackId: o != null ? o : "",
            reason: t,
            toTrackId: a != null ? a : "",
          },
          event: "fb_reel_auto_dub_consumption_logger_error",
          video_id: n != null ? n : "",
        };
        r("AutoDubbingConsumptionFalcoEvent").log(function () {
          return e;
        });
      },
      j = function (t, n, r, o) {
        var e =
            (n == null && (r == null ? void 0 : r.role) === "dub") ||
            ((n == null ? void 0 : n.id) != null &&
              (r == null ? void 0 : r.id) !== (n == null ? void 0 : n.id)),
          a = null;
        return (
          e &&
            (t == null
              ? ((e = !1), (a = "availableAudioTracks is null"))
              : r == null
                ? (e = !1)
                : t != null &&
                    n != null &&
                    t.find(function (e) {
                      return e.id === n.id;
                    }) == null
                  ? ((e = !1), (a = "fromTrack is not in availableAudioTracks"))
                  : t != null &&
                      r != null &&
                      t.find(function (e) {
                        return e.id === r.id;
                      }) == null
                    ? ((e = !1), (a = "toTrack is not in availableAudioTracks"))
                    : (n == null ? void 0 : n.id) != null &&
                        (n == null ? void 0 : n.id) ===
                          (r == null ? void 0 : r.id)
                      ? ((e = !1), (a = "fromTrack and toTrack are the same"))
                      : n == null &&
                        (r == null ? void 0 : r.role) !== "dub" &&
                        ((e = !1), (a = "toTrack is not dubbed"))),
          !e &&
            a != null &&
            z(a, o, n == null ? void 0 : n.id, r == null ? void 0 : r.id),
          e
        );
      };
    function K(e, t, n, r) {
      var o = h(null);
      f(
        function () {
          var a = j(r, o.current, e, n);
          if (a) {
            var i,
              l,
              s,
              u,
              c = b((i = o.current) != null ? i : null, t);
            o.current == null && c == null && (c = t);
            var d = b(e, t);
            C(
              c,
              d,
              (l = (s = o.current) == null ? void 0 : s.role) != null
                ? l
                : null,
              (u = e == null ? void 0 : e.role) != null ? u : null,
              "fb_reel_auto_dub_consumption",
              n != null ? n : "",
            );
          }
          o.current = e;
        },
        [e, t, n, r],
      );
    }
    ((l.logConsumptionLanguageChange = C),
      (l.getSelectedLanguage = b),
      (l.logInitialDubbingConsumption = v),
      (l.useGetDubTrackMapping = S),
      (l.getOriginalLanguage = R),
      (l.useDubbedTrackDescription = L),
      (l.useGetAllAvailableTracks = E),
      (l.useGetUserSelectedDoNotTranslateLanguageList = k),
      (l.useGetCurrentDoNotTranslateLanguages = I),
      (l.getLocalizedLanguageName = T),
      (l.useGetPreferredLanguagesLabel = D),
      (l.changePreferredLanguage = x),
      (l.useSaveAndLogPreferredLanguage = $),
      (l.useUserPreferredLanguage = P),
      (l.getAutoplayLanguageReason = N),
      (l.useAllTransalateableLanguages = M),
      (l.changeUserPreferredDoNotTranslateLanguages = w),
      (l.changeAudioToOriginalLanguage = A),
      (l.getPreferredLanguagesAudioTrack = F),
      (l.changeAudioToPreferredLanguages = O),
      (l.logTransalationRating = B),
      (l.logDoNotTranslateLanguageSave = W),
      (l.logPreferredAudioLanguagesSave = q),
      (l.logPreferredAudioLanguagePrimaryChange = U),
      (l.logPreferredAudioLanguagesSaveFailure = V),
      (l.useSaveAndLogPreferredAudioLanguages = H),
      (l.useSaveAndLogDoNotTranslateLanguages = G),
      (l.useLogTargetAudioChange = K));
  },
  98,
);
