__d(
  "WAWebAudioDeviceManager",
  [
    "WALogger",
    "WAWebAudioDeviceEvents",
    "WAWebAudioDeviceSelectedState",
    "WAWebBackendApi",
    "WAWebMediaPermissionsUtils",
    "WAWebUA",
    "WAWebUserPrefsVoip",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R,
      L,
      E,
      k,
      I,
      T,
      D,
      x,
      $,
      P,
      N,
      M,
      w,
      A,
      F,
      O,
      B,
      W,
      q,
      U,
      V,
      H,
      G,
      z,
      j,
      K,
      Q,
      X,
      Y,
      J,
      Z,
      ee,
      te = 200,
      ne = new WeakMap();
    function re(e) {
      var t = ne.get(e);
      if (t != null) return t;
      var n = e.enumerateDevices().finally(function () {
        window.setTimeout(function () {
          ne.get(e) === n && ne.delete(e);
        }, te);
      });
      return (ne.set(e, n), n);
    }
    function oe(e) {
      return e.every(function (e) {
        return e.deviceId === "";
      });
    }
    var ae = null,
      ie = null;
    function le(t) {
      ae !== t &&
        ((ae = t),
        t != null &&
          (o("WAWebAudioDeviceEvents").AudioDeviceEvents.trigger(
            "speakerDeviceSelectionChanged",
            t,
          ),
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV] Speaker device selection updated: ",
                "",
              ])),
            t,
          )));
    }
    function se() {
      return ae != null
        ? ae
        : o("WAWebUserPrefsVoip").getSelectedAudioOutputDevice();
    }
    function ue(e, t) {
      (o("WAWebUserPrefsVoip").setSelectedAudioOutputDevice(e),
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [",
              "] saved output device preference: ",
              "",
            ])),
          t,
          e.slice(0, 8),
        ));
    }
    function ce(e, t) {
      (ue(e, t), le(e));
    }
    async function de(e) {
      try {
        var t = await fe(e);
        if (t.length === 0)
          return (
            o("WALogger").ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV] No audio output devices found",
                ])),
            ),
            null
          );
        if (oe(t))
          return (
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV] Output device list is anonymized, keeping current selection",
                ])),
            ),
            ae != null ? ae : null
          );
        var n = ae;
        if (n != null) {
          var r = t.find(function (e) {
            return e.deviceId === n;
          });
          r ||
            (o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV] Current output device ",
                  " no longer available, will select fallback",
                ])),
              n,
            ),
            (n = null),
            le(null));
        }
        var a = o("WAWebUserPrefsVoip").getSelectedAudioOutputDevice();
        if (a != null && n !== a) {
          var i = t.find(function (e) {
            return e.deviceId === a;
          });
          i && (n = a);
        }
        if ((n != null && n !== ae && le(n), ae == null && t.length > 0)) {
          var l;
          (le(t[0].deviceId),
            o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV] Using fallback audio output device: ",
                  "",
                ])),
              (l = t[0].label) != null ? l : "unknown",
            ));
        }
        return ae != null ? ae : null;
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV] Error selecting audio output device: ",
                  "",
                ])),
              e,
            )
            .sendLogs("voip: [AV] Error selecting audio output device: ${e}"),
          null
        );
      }
    }
    async function me(e, t, n, r) {
      try {
        var a = await _e({
          allowPermissionPrompt: r,
          isInActiveCall: n,
          skipPermissionRequest: t,
          targetWindow: e,
        });
        if (a.length === 0)
          return (
            o("WALogger").ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV] No audio input devices found",
                ])),
            ),
            null
          );
        if (oe(a)) {
          var i;
          return (
            o("WALogger").LOG(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV] Device list is anonymized, keeping current selection",
                ])),
            ),
            (i = o(
              "WAWebAudioDeviceSelectedState",
            ).getCurrentSelectedAudioDevice()) != null
              ? i
              : null
          );
        }
        var l = o(
          "WAWebAudioDeviceSelectedState",
        ).getCurrentSelectedAudioDevice();
        if (l != null) {
          var s = a.find(function (e) {
            return e.deviceId === l;
          });
          s ||
            ((l = null),
            o("WAWebAudioDeviceSelectedState").updateCurrentSelectedDeviceId(
              null,
            ),
            o("WALogger").LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  `voip: [AV] Current selected device is no longer available,
          clearing selection`,
                ])),
            ));
        }
        var u = o("WAWebUserPrefsVoip").getSelectedAudioInputDevice();
        if (u != null && l !== u) {
          var c = a.find(function (e) {
            return e.deviceId === u;
          });
          c && (l = u);
        }
        if (
          l != null &&
          l !==
            o("WAWebAudioDeviceSelectedState").getCurrentSelectedAudioDevice()
        ) {
          var d = a.find(function (e) {
            return e.deviceId === l;
          });
          if (d) {
            var m;
            (o("WAWebAudioDeviceSelectedState").updateCurrentSelectedDeviceId(
              l,
            ),
              o("WALogger").LOG(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    `voip: [AV] Using selected audio device:
          `,
                    "",
                  ])),
                (m = d.label) != null ? m : "unknown",
              ));
          }
        }
        if (
          o("WAWebAudioDeviceSelectedState").getCurrentSelectedAudioDevice() ==
          null
        ) {
          var p;
          (o("WAWebAudioDeviceSelectedState").updateCurrentSelectedDeviceId(
            a[0].deviceId,
          ),
            o("WALogger").LOG(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  `voip: [AV] Using fallback audio device:
        `,
                  "",
                ])),
              (p = a[0].label) != null ? p : "unknown",
            ));
        }
        var b = o(
          "WAWebAudioDeviceSelectedState",
        ).getCurrentSelectedAudioDevice();
        return b != null ? b : null;
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV] Error selecting audio device: ",
                  "",
                ])),
              e,
            )
            .sendLogs("voip: [AV] Error selecting audio device: ${e}"),
          null
        );
      }
    }
    function pe(e) {
      return e.sort(function (e, t) {
        var n = e.deviceId === "default",
          r = t.deviceId === "default";
        return n && !r ? -1 : !n && r ? 1 : 0;
      });
    }
    async function _e(e) {
      var t = e === void 0 ? {} : e,
        n = t.allowPermissionPrompt,
        r = t.isInActiveCall,
        a = t.skipPermissionRequest,
        i = t.targetWindow;
      try {
        var l,
          s,
          u =
            (l =
              i == null || (s = i.navigator) == null
                ? void 0
                : s.mediaDevices) != null
              ? l
              : navigator.mediaDevices;
        if (!(u != null && u.enumerateDevices))
          return (
            o("WALogger").ERROR(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:getAvailableAudioDevices] mediaDevices API not supported",
                ])),
            ),
            []
          );
        var c = n === !0 && a !== !0 && !(o("WAWebUA").UA.isSafari && r === !0),
          d = o("WAWebUA").UA.isFirefox && i != null;
        if (c) {
          var m = d
              ? { denied: !1, granted: !1 }
              : await o("WAWebMediaPermissionsUtils").checkMediaPermissionState(
                  "microphone",
                  i == null ? void 0 : i.navigator,
                ),
            p = m.denied,
            _ = m.granted,
            f = _ || p;
          if (!f)
            try {
              var g = await u.getUserMedia({ audio: !0 });
              g.getTracks().forEach(function (e) {
                return e.stop();
              });
            } catch (e) {
              if (r !== !0)
                throw (
                  o("WALogger").WARN(
                    v ||
                      (v = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [AV:getAvailableAudioDevices] microphone permission denied",
                      ])),
                  ),
                  e
                );
            }
        }
        var h = await re(u),
          y = pe(
            h
              .filter(function (e) {
                return e.kind === "audioinput";
              })
              .map(function (e) {
                return {
                  deviceId: e.deviceId,
                  groupId: ye(e),
                  label: e.label || "Microphone " + e.deviceId.slice(0, 8),
                };
              }),
          );
        return (
          o("WALogger").LOG(
            S ||
              (S = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:getAvailableAudioDevices] loaded ",
                " devices: ",
                "",
              ])),
            y.length,
            y.map(ge),
          ),
          y
        );
      } catch (e) {
        return (
          (!(e instanceof Error) || !e.name.includes("NotAllowed")) &&
            o("WALogger").ERROR(
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:getAvailableAudioDevices] error loading devices: ",
                  "",
                ])),
              e,
            ),
          []
        );
      }
    }
    async function fe(e, t) {
      try {
        var n,
          r,
          a = t === !0 && e != null,
          i = a
            ? navigator.mediaDevices
            : (n =
                  e == null || (r = e.navigator) == null
                    ? void 0
                    : r.mediaDevices) != null
              ? n
              : navigator.mediaDevices;
        if (!(i != null && i.enumerateDevices))
          return (
            o("WALogger").ERROR(
              L ||
                (L = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:getAvailableAudioOutputDevices] mediaDevices API not supported",
                ])),
            ),
            []
          );
        var l = await re(i);
        o("WALogger").LOG(
          E ||
            (E = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [AV:getAvailableAudioOutputDevices] enumerated ",
              " total devices (kinds: ",
              ")",
            ])),
          l.length,
          l
            .map(function (e) {
              return e.kind;
            })
            .filter(function (e, t, n) {
              return n.indexOf(e) === t;
            }),
        );
        var s = pe(
          l
            .filter(function (e) {
              return e.kind === "audiooutput";
            })
            .map(function (e) {
              return {
                deviceId: e.deviceId,
                groupId: ye(e),
                label: e.label || "Speaker " + e.deviceId.slice(0, 8),
              };
            }),
        );
        return (
          o("WALogger").LOG(
            k ||
              (k = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:getAvailableAudioOutputDevices] found ",
                " output devices: ",
                "",
              ])),
            s.length,
            s.map(ge),
          ),
          s
        );
      } catch (e) {
        return (
          o("WALogger").ERROR(
            I ||
              (I = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:getAvailableAudioOutputDevices] error loading devices: ",
                "",
              ])),
            e,
          ),
          []
        );
      }
    }
    function ge(e) {
      var t = e.groupId == null ? "none" : e.groupId.slice(0, 8);
      return e.label + " (" + e.deviceId.slice(0, 8) + ", group " + t + ")";
    }
    function he(e, t, n) {
      return e != null
        ? (e.label || "unlabeled") + " (" + e.deviceId.slice(0, 8) + ")"
        : t != null
          ? "(not in device list: " + t.slice(0, 8) + ")"
          : n;
    }
    function ye(e) {
      var t = e == null ? void 0 : e.groupId;
      return t != null && t !== "" ? t : null;
    }
    async function Ce(e, t, n, r) {
      try {
        var a = navigator.mediaDevices;
        if (!(a != null && a.enumerateDevices)) return;
        var i = await re(a),
          l = i.filter(function (e) {
            return e.kind === "audioinput";
          }),
          s = i.filter(function (e) {
            return e.kind === "audiooutput";
          }),
          u = l.find(function (e) {
            return e.deviceId === n;
          }),
          c = s.find(function (e) {
            return e.deviceId === r;
          });
        o("WALogger").LOG(
          T ||
            (T = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [",
              "] audio topology (",
              "): ",
              " mic(s), ",
              " speaker(s), mic=",
              ", speaker=",
              "",
            ])),
          e,
          t,
          l.length,
          s.length,
          he(u, n, "(none)"),
          he(c, r, "(browser default)"),
        );
        var d = ye(u),
          m = ye(c);
        d == null || m == null
          ? o("WALogger").LOG(
              D ||
                (D = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [",
                  "] mic/speaker (",
                  ") pairing unknown, groupId unavailable",
                ])),
              e,
              t,
            )
          : d === m
            ? o("WALogger").LOG(
                x ||
                  (x = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [",
                    "] mic/speaker (",
                    ") paired on one device, group ",
                    "",
                  ])),
                e,
                t,
                d.slice(0, 8),
              )
            : o("WALogger").LOG(
                $ ||
                  ($ = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [",
                    "] mic/speaker (",
                    ") group mismatch, mic group ",
                    " vs speaker group ",
                    "",
                  ])),
                e,
                t,
                d.slice(0, 8),
                m.slice(0, 8),
              );
      } catch (n) {
        o("WALogger").WARN(
          P ||
            (P = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [",
              "] failed to log audio topology (",
              "): ",
              "",
            ])),
          e,
          t,
          n,
        );
      }
    }
    async function be(e) {
      o("WALogger").LOG(
        N ||
          (N = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [AV:switchAudioInputDeviceInternal] switching to device: ",
            "",
          ])),
        e.deviceId.slice(0, 8),
      );
      try {
        var t,
          n = o("WAWebUA").UA.isFirefox
            ? babelHelpers.extends({}, e.captureParams, {
                sampleRate: e.audioContext.sampleRate,
              })
            : e.captureParams,
          r =
            (t = e.grantedStream) != null
              ? t
              : await o("WAWebBackendApi").frontendSendAndReceive(
                  "voipAcquireMediaStream",
                  {
                    type: "microphone",
                    selectedDeviceId: e.deviceId,
                    params: n,
                    targetWindow: e.targetWindow,
                    keepExistingModal: e.isAutoSwitch === !0,
                  },
                );
        return r
          ? (o("WAWebAudioDeviceSelectedState").updateCurrentSelectedDeviceId(
              e.deviceId,
            ),
            e.isAutoSwitch !== !0 &&
              o("WAWebUserPrefsVoip").setSelectedAudioInputDevice(e.deviceId),
            e.onStreamUpdate(r),
            o("WALogger").LOG(
              w ||
                (w = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:switchAudioInputDeviceInternal] successfully switched to new device",
                ])),
            ),
            Ce(
              "AV:switchAudioInputDeviceInternal",
              "input-switch",
              e.deviceId,
              ie,
            ),
            !0)
          : (o("WALogger").ERROR(
              M ||
                (M = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:switchAudioInputDeviceInternal] failed to get new audio stream",
                ])),
            ),
            !1);
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              A ||
                (A = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:switchAudioInputDeviceInternal] error: ",
                  "",
                ])),
              e,
            )
            .sendLogs("voip: switchAudioInputDeviceInternal error: ${error}"),
          !1
        );
      }
    }
    async function ve(e, t, n) {
      var r = e.setSinkId;
      if (typeof r != "function")
        return (
          o("WALogger").WARN(
            F ||
              (F = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [",
                "] setSinkId not available, output will use browser default",
              ])),
            n,
          ),
          !1
        );
      try {
        return (
          await r.call(e, t),
          o("WALogger").LOG(
            O ||
              (O = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [",
                "] output device set to ",
                "",
              ])),
            n,
            t.slice(0, 8),
          ),
          !0
        );
      } catch (e) {
        var a = e instanceof Error ? e.name : String(e);
        if (
          (o("WALogger").WARN(
            B ||
              (B = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [",
                "] setSinkId initial attempt failed for ",
                ": ",
                "",
              ])),
            n,
            t.slice(0, 8),
            a,
          ),
          a === "NotFoundError")
        )
          return (
            o("WALogger").WARN(
              W ||
                (W = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [",
                  "] device ",
                  " not found, skipping retries",
                ])),
              n,
              t.slice(0, 8),
            ),
            !1
          );
      }
      for (
        var i = [200, 500, 1e3],
          l = async function () {
            var a = i[u];
            (o("WALogger").LOG(
              U ||
                (U = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [",
                  "] retrying setSinkId in ",
                  "ms (attempt ",
                  "/",
                  ")",
                ])),
              n,
              a,
              u + 2,
              i.length + 1,
            ),
              await new Promise(function (e) {
                return window.setTimeout(e, a);
              }));
            try {
              return (
                await r.call(e, t),
                o("WALogger").LOG(
                  V ||
                    (V = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [",
                      "] setSinkId succeeded on attempt ",
                      " for ",
                      "",
                    ])),
                  n,
                  u + 2,
                  t.slice(0, 8),
                ),
                { v: !0 }
              );
            } catch (e) {
              var l = e instanceof Error ? e.name : String(e);
              if (
                (o("WALogger").WARN(
                  H ||
                    (H = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [",
                      "] setSinkId attempt ",
                      " failed for ",
                      ": ",
                      "",
                    ])),
                  n,
                  u + 2,
                  t.slice(0, 8),
                  l,
                ),
                l === "NotFoundError")
              )
                return (
                  o("WALogger").WARN(
                    G ||
                      (G = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [",
                        "] device ",
                        " not found, aborting retries",
                      ])),
                    n,
                    t.slice(0, 8),
                  ),
                  { v: !1 }
                );
            }
          },
          s,
          u = 0;
        u < i.length;
        u++
      )
        if (((s = await l()), s)) return s.v;
      return (
        o("WALogger").ERROR(
          q ||
            (q = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [",
              "] setSinkId failed after ",
              " attempts for ",
              "",
            ])),
          n,
          i.length + 1,
          t.slice(0, 8),
        ),
        !1
      );
    }
    async function Se(e, t) {
      var n = await Re(e, t);
      return (
        n != null && (ie = n),
        Ce(
          t,
          "call-start",
          o("WAWebAudioDeviceSelectedState").getCurrentSelectedAudioDevice(),
          n,
        ),
        n != null
      );
    }
    async function Re(e, t) {
      var n = se();
      if (
        (o("WALogger").LOG(
          z ||
            (z = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [",
              "] applying output device preference: ",
              "",
            ])),
          t,
          n != null ? n : "(none)",
        ),
        n != null)
      ) {
        var r = await ve(e, n, t);
        if (r) return n;
      }
      var a = await de();
      if (a != null && a !== n) {
        o("WALogger").LOG(
          j ||
            (j = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [",
              "] preferred device failed, falling back to ",
              "",
            ])),
          t,
          a.slice(0, 8),
        );
        var i = await ve(e, a, t);
        return i ? a : null;
      }
      return null;
    }
    async function Le(e, t, n, r) {
      var a, i, l;
      if (
        (o("WALogger").LOG(
          K ||
            (K = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [",
              "] switching to device: ",
              ", browser=",
              "/",
              ", os=",
              "",
            ])),
          n,
          e.slice(0, 8),
          (a = o("WAWebUA").UA.browser) != null ? a : "unknown",
          (i = o("WAWebUA").UA.browserVersion) != null ? i : "?",
          (l = o("WAWebUA").UA.os) != null ? l : "unknown",
        ),
        !t)
      )
        return (
          o("WALogger").WARN(
            Q ||
              (Q = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [",
                "] output sink not initialized",
                "",
              ])),
            n,
            r === !0 ? "" : ", saving preference",
          ),
          r !== !0 && ue(e, n),
          !1
        );
      try {
        var s,
          u = typeof t.setSinkId == "function",
          c = (s = t.sinkId) != null ? s : "(unknown)";
        if (
          (o("WALogger").LOG(
            X ||
              (X = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [",
                "] setSinkId supported=",
                ", currentSinkId=",
                "",
              ])),
            n,
            String(u),
            c,
          ),
          !u)
        )
          return (
            o("WALogger").WARN(
              Y ||
                (Y = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [",
                  "] setSinkId not supported in this browser",
                  "",
                ])),
              n,
              r === !0 ? "" : ", saving preference",
            ),
            r !== !0 && ue(e, n),
            !1
          );
        if (Ee(t, e, r))
          return (
            o("WALogger").LOG(
              J ||
                (J = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [",
                  "] output already on the default device, skipping setSinkId",
                ])),
              n,
            ),
            ke(e, n, r),
            !0
          );
        var d = await ve(t, e, n);
        return (
          d &&
            (o("WALogger").LOG(
              Z ||
                (Z = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [",
                  "] successfully switched to device: ",
                  "",
                ])),
              n,
              e.slice(0, 8),
            ),
            ke(e, n, r)),
          d
        );
      } catch (t) {
        var m = t instanceof Error ? t.name : String(t),
          p = t instanceof Error ? t.message : "";
        return (
          o("WALogger")
            .ERROR(
              ee ||
                (ee = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [",
                  "] setSinkId failed: name=",
                  ", message=",
                  ", targetDevice=",
                  "",
                ])),
              n,
              m,
              p,
              e.slice(0, 8),
            )
            .sendLogs("voip: switchAudioOutputSinkIdInternal setSinkId failed"),
          !1
        );
      }
    }
    function Ee(e, t, n) {
      return (
        n === !0 &&
        t === "default" &&
        (e.sinkId === "" || e.sinkId === "default")
      );
    }
    function ke(e, t, n) {
      (n !== !0 && o("WAWebUserPrefsVoip").setSelectedAudioOutputDevice(e),
        le(e),
        (ie = e),
        Ce(
          t,
          "output-switch",
          o("WAWebAudioDeviceSelectedState").getCurrentSelectedAudioDevice(),
          e,
        ));
    }
    async function Ie(e, t, n) {
      return Le(e, t, "AV:switchAudioOutputDeviceInternal", n);
    }
    ((l.coalescedEnumerateDevices = re),
      (l.isAnonymizedDeviceList = oe),
      (l.getCurrentSelectedAudioOutputDevice = se),
      (l.saveAudioOutputDevicePreference = ue),
      (l.preferAudioOutputDevice = ce),
      (l.selectAudioOutputDevice = de),
      (l.selectAudioDevice = me),
      (l.getAvailableAudioDevices = _e),
      (l.getAvailableAudioOutputDevices = fe),
      (l.switchAudioInputDeviceInternal = be),
      (l.applyPreferredAudioOutputSink = Se),
      (l.switchAudioOutputSinkIdInternal = Le),
      (l.switchAudioOutputDeviceInternal = Ie));
  },
  98,
);
