__d(
  "WAWebVoipAudioTopologyODS",
  ["WAPromiseTimeout", "WAWebAudioDeviceManager", "WAWebODS"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 2e3,
      s = [
        function () {
          return r("WAWebODS").incr(
            "web.call.audio_device.mic.count_unavailable",
          );
        },
        function () {
          return r("WAWebODS").incr("web.call.audio_device.mic.count.1");
        },
        function () {
          return r("WAWebODS").incr("web.call.audio_device.mic.count.2");
        },
        function () {
          return r("WAWebODS").incr("web.call.audio_device.mic.count.3");
        },
        function () {
          return r("WAWebODS").incr("web.call.audio_device.mic.count.4");
        },
        function () {
          return r("WAWebODS").incr("web.call.audio_device.mic.count.5_plus");
        },
      ],
      u = [
        function () {
          return r("WAWebODS").incr(
            "web.call.audio_device.speaker.count_unavailable",
          );
        },
        function () {
          return r("WAWebODS").incr("web.call.audio_device.speaker.count.1");
        },
        function () {
          return r("WAWebODS").incr("web.call.audio_device.speaker.count.2");
        },
        function () {
          return r("WAWebODS").incr("web.call.audio_device.speaker.count.3");
        },
        function () {
          return r("WAWebODS").incr("web.call.audio_device.speaker.count.4");
        },
        function () {
          return r("WAWebODS").incr(
            "web.call.audio_device.speaker.count.5_plus",
          );
        },
      ],
      c = {
        default: function () {
          return r("WAWebODS").incr(
            "web.call.audio_device.mic.selected.default",
          );
        },
        communications: function () {
          return r("WAWebODS").incr(
            "web.call.audio_device.mic.selected.communications",
          );
        },
        specific: function () {
          return r("WAWebODS").incr(
            "web.call.audio_device.mic.selected.specific",
          );
        },
        unknown: function () {
          return r("WAWebODS").incr(
            "web.call.audio_device.mic.selected.unknown",
          );
        },
      },
      d = {
        default: function () {
          return r("WAWebODS").incr(
            "web.call.audio_device.speaker.applied.default",
          );
        },
        communications: function () {
          return r("WAWebODS").incr(
            "web.call.audio_device.speaker.applied.communications",
          );
        },
        specific: function () {
          return r("WAWebODS").incr(
            "web.call.audio_device.speaker.applied.specific",
          );
        },
        unknown: function () {
          return r("WAWebODS").incr(
            "web.call.audio_device.speaker.applied.unknown",
          );
        },
      },
      m = {
        "playback-start": {
          same_group: function () {
            return r("WAWebODS").incr(
              "web.call.audio_device.pairing.playback_start.same_group",
            );
          },
          different_groups: function () {
            return r("WAWebODS").incr(
              "web.call.audio_device.pairing.playback_start.different_groups",
            );
          },
          unknown: function () {
            return r("WAWebODS").incr(
              "web.call.audio_device.pairing.playback_start.unknown",
            );
          },
        },
        "input-switch": {
          same_group: function () {
            return r("WAWebODS").incr(
              "web.call.audio_device.pairing.input_switch.same_group",
            );
          },
          different_groups: function () {
            return r("WAWebODS").incr(
              "web.call.audio_device.pairing.input_switch.different_groups",
            );
          },
          unknown: function () {
            return r("WAWebODS").incr(
              "web.call.audio_device.pairing.input_switch.unknown",
            );
          },
        },
        "output-switch": {
          same_group: function () {
            return r("WAWebODS").incr(
              "web.call.audio_device.pairing.output_switch.same_group",
            );
          },
          different_groups: function () {
            return r("WAWebODS").incr(
              "web.call.audio_device.pairing.output_switch.different_groups",
            );
          },
          unknown: function () {
            return r("WAWebODS").incr(
              "web.call.audio_device.pairing.output_switch.unknown",
            );
          },
        },
      };
    async function p(e, t) {
      if (e == null || e.state === "running" || t != null) return f(e, t);
      var n = e.sinkId;
      return (await _(e), e.sinkId === n ? f(e, null) : null);
    }
    function _(e) {
      return new Promise(function (t) {
        var n = function () {
            (window.clearTimeout(o),
              e.removeEventListener("statechange", r),
              t());
          },
          r = function () {
            (e.state === "running" || e.state === "closed") && n();
          },
          o = window.setTimeout(n, 1e3);
        e.addEventListener("statechange", r);
      });
    }
    function f(e, t) {
      var n;
      if (
        (e == null ? void 0 : e.state) !== "running" ||
        (t == null ? void 0 : t.paused) === !0
      )
        return null;
      var r = t != null ? t : e;
      return (n = r.sinkId) != null
        ? n
        : typeof r.setSinkId != "function"
          ? "default"
          : null;
    }
    async function g(e, t, n, r) {
      var o = y(t),
        a = await Promise.all([h(e), r]),
        i = a[0],
        l = a[1];
      b(
        e,
        i.filter(function (e) {
          return e.kind === "audioinput";
        }),
        i.filter(function (e) {
          return e.kind === "audiooutput";
        }),
        n,
        o,
        C(l),
      );
    }
    async function h(t) {
      try {
        var n = navigator.mediaDevices,
          a =
            n == null
              ? null
              : o("WAWebAudioDeviceManager").peekAudioDeviceEnumeration(n);
        return a == null
          ? (t === "playback-start" &&
              r("WAWebODS").incr(
                "web.call.audio_device.inventory.no_recent_lookup",
              ),
            [])
          : await o("WAPromiseTimeout").promiseTimeout(a, e);
      } catch (e) {
        return (
          t === "playback-start" &&
            r("WAWebODS").incr(
              "web.call.audio_device.inventory.lookup_failed_or_timed_out",
            ),
          []
        );
      }
    }
    function y(e) {
      try {
        var t;
        return e == null ||
          (t = e.getAudioTracks().find(function (e) {
            return e.readyState === "live";
          })) == null
          ? void 0
          : t.getSettings().deviceId;
      } catch (e) {
        return null;
      }
    }
    function C(e) {
      return typeof e != "string" ? null : e === "" ? "default" : e;
    }
    function b(e, t, n, o, a, i) {
      var l = L(t, a),
        p = L(n, i),
        _ = E(l, p);
      (m[e][_](),
        e === "playback-start" &&
          (s[v(t)](),
          u[v(n)](),
          c[R(o)](),
          d[R(i)](),
          _ === "different_groups" &&
            n.some(function (e) {
              return e.groupId === l;
            }) &&
            r("WAWebODS").incr(
              "web.call.audio_device.pairing.playback_start.different_with_matching_speaker_available",
            )));
    }
    function v(e) {
      var t = new Set(
        e
          .map(function (e) {
            return e.deviceId;
          })
          .filter(S),
      );
      return Math.min(5, t.size);
    }
    function S(e) {
      return e !== "" && e !== "default" && e !== "communications";
    }
    function R(e) {
      return e === "default" || e === "communications"
        ? e
        : e != null && e !== ""
          ? "specific"
          : "unknown";
    }
    function L(e, t) {
      var n;
      if (t == null || t === "") return null;
      var r =
        (n = e.find(function (e) {
          return e.deviceId === t;
        })) == null
          ? void 0
          : n.groupId;
      return r === "" ? null : r;
    }
    function E(e, t) {
      return e == null || t == null
        ? "unknown"
        : e === t
          ? "same_group"
          : "different_groups";
    }
    ((l.getTopologySinkAfterSwitch = p),
      (l.getActiveTopologySinkId = f),
      (l.sampleAudioDeviceTopology = g),
      (l.countAudioDeviceTopology = b));
  },
  98,
);
