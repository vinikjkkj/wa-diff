__d(
  "VideoPlayerImplementationEngineAPI",
  [
    "CurrentUser",
    "FBLogger",
    "MediaPlaybackCompoundEventStateMachineLogger",
    "RunComet",
    "VideoPlayerBanzaiLogFlusher",
    "VideoPlayerCaptionsController",
    "VideoPlayerEncodingCostTelemetry",
    "VideoPlayerImplementationControllerImpl",
    "VideoPlayerImplementationEngineStateMachineWithEffects",
    "VideoPlayerImplementationEngineVideoElementAPI",
    "VideoPlayerImplementationStateMachine",
    "VideoPlayerImplementationStateMachineLogger",
    "VideoPlayerMediaElementSourceRetention",
    "VideoPlayerUsageLogging",
    "clearTimeout",
    "cr:506",
    "cr:543",
    "deepEquals",
    "getErrorSafe",
    "gkx",
    "performanceNow",
    "setTimeout",
    "useConcurrentAutoplayManagementAPI",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      var t = e.autoLoopSuspendedRef,
        n = e.concurrentAutoplayManagementAPI,
        r = e.createExposedState,
        a = e.debugAPI,
        i = e.fullscreenControllerRef,
        l = e.loggerToSNAPL,
        s = e.loggerToVPL,
        u = e.machine,
        c = e.setVideoElementImpl,
        d = e.subscribers,
        m = e.videoElementAPIRef,
        p = e.videoPlayerPassiveViewabilityInfo,
        _ = {
          logVPLEvent_DO_NOT_USE: function (t, n) {
            s.logVPLEvent({
              eventType: t,
              logDataOverrides: n,
              state: u.getCurrentState(),
            });
          },
          setLoggingToSNAPLAdditionalData: function (t) {
            l == null || l.setLoggingToSNAPLAdditionalData(t);
          },
          setLoggingToVPLAdditionalData: function (t, n) {
            s.setLoggingToVPLAdditionalData(t, n);
          },
        };
      return o(
        "VideoPlayerImplementationControllerImpl",
      ).createVideoPlayerImplementationControllerImpl({
        concurrentAutoplayManagementAPI: n,
        debugAPI: a,
        exitPictureInPictureImpl: function () {
          u.dispatch({ type: "controller_picture_in_picture_exit_requested" });
        },
        fullscreenControllerRef: i,
        getCurrentExposedState: function () {
          return r(u.getCurrentState());
        },
        getCurrentIsDesktopPictureInPicture: function () {
          var e;
          return (e =
            u.getCurrentState().controlledState.isDesktopPictureInPicture) !=
            null
            ? e
            : !1;
        },
        getCurrentIsFullscreen: function () {
          var e = i.current;
          return e ? e.getIsFullscreen() : !1;
        },
        getCurrentLiveRewindPlayheadPosition: function () {
          var e,
            t = u.getCurrentState(),
            n = t.controlledState,
            r = n.isLiveRewindActive,
            o = n.seekableRanges,
            a = n.seekTargetPosition;
          if (!r || a == null) return null;
          var i = (e = o == null ? void 0 : o.end(0)) != null ? e : 0;
          return a - i;
        },
        getCurrentPlayheadPosition: function () {
          var e,
            t,
            n,
            r = 0;
          return (e =
            (t = (n = m.current) == null ? void 0 : n.getPlayheadPosition()) !=
            null
              ? t
              : u.getCurrentState().uncontrolledState
                  .videoElementPlayheadPosition) != null
            ? e
            : r;
        },
        internal_getCurrentStateMachineState: function () {
          return u.getCurrentState();
        },
        internal_injectFatalError: function (t) {
          u.dispatch({
            payload: { fatalError: t },
            type: "controller_inject_fatal_error",
          });
        },
        loggerAPI: _,
        pauseImpl: function (t) {
          u.dispatch({
            payload: { reason: t },
            type: "controller_pause_requested",
          });
        },
        playImpl: function (t) {
          u.dispatch({
            payload: { reason: t },
            type: "controller_play_requested",
          });
        },
        registerEmsgObserverImpl: function (t) {
          u.dispatch({ payload: { token: t }, type: "register_emsg_observer" });
        },
        requestPictureInPictureImpl: function () {
          u.dispatch({ type: "controller_picture_in_picture_requested" });
        },
        scrubBeginImpl: function () {
          u.dispatch({ type: "controller_scrub_begin_requested" });
        },
        scrubEndImpl: function (t) {
          u.dispatch({
            payload: { seekTargetPosition: t },
            type: "controller_scrub_end_requested",
          });
        },
        seekImpl: function (t) {
          u.dispatch({
            payload: { seekTargetPosition: t },
            type: "controller_seek_requested",
          });
        },
        selectVideoQualityImpl: function (t) {
          u.dispatch({
            payload: { selectedVideoQuality: t },
            type: "controller_quality_requested",
          });
        },
        selectVideoVariantImpl: function (t) {
          u.dispatch({
            payload: { selectedVideoVariant: t },
            type: "controller_video_variant_requested",
          });
        },
        setCaptionsDisplayStyleImpl: function (t) {
          u.dispatch({
            payload: { captionDisplayStyle: t },
            type: "controller_set_caption_display_style_requested",
          });
        },
        setCaptionsUrlImpl: function (t) {
          u.dispatch({
            payload: { captionsUrl: t },
            type: "controller_set_captions_url_requested",
          });
        },
        setCaptionsVisibleImpl: function (t) {
          u.dispatch({
            payload: { captionsVisible: t },
            type: "controller_set_captions_visible_requested",
          });
        },
        setIsLiveRewindActiveImpl: function (t) {
          u.dispatch({
            payload: { isLiveRewindActive: t },
            type: "controller_set_is_live_rewind_active_requested",
          });
        },
        setLatencyLevelImpl: function (t) {
          u.dispatch({
            payload: { latencyLevel: t },
            type: "controller_set_latency_level_requested",
          });
        },
        setMutedImpl: function (t, n) {
          u.dispatch({
            payload: { muted: t, reason: n },
            type: "controller_muted_requested",
          });
        },
        setPictureInPictureStateImpl: function (t) {
          u.dispatch({
            payload: { isInPictureInPictureMode: t },
            type: "controller_set_picture_in_picture_state_requested",
          });
        },
        setPlaybackRateImpl: function (t) {
          u.dispatch({
            payload: { playbackRate: t },
            type: "controller_set_playback_rate",
          });
        },
        setVideoElementImpl: c,
        setVolumeImpl: function (t) {
          u.dispatch({
            payload: { volume: t },
            type: "controller_volume_requested",
          });
        },
        subscribers: d,
        suspendAutoLoopImpl: function (n) {
          t.current = n;
        },
        unregisterEmsgObserverImpl: function (t) {
          u.dispatch({
            payload: { token: t },
            type: "unregister_emsg_observer",
          });
        },
        videoElementAPIRef: m,
        videoPlayerPassiveViewabilityInfo: p,
      });
    }
    function u(e) {
      var t = e.current;
      if (t == null)
        throw r("FBLogger")("comet_video_player").mustfixThrow(
          "Attempted to access VideoElementAPI while it is not available.",
        );
      return t;
    }
    function c(e, t, n, r) {
      (e !== t.current &&
        (n.current && (n.current.remove(), (n.current = null)),
        (t.current = e)),
        t.current &&
          !n.current &&
          (n.current = t.current.subscribe(function () {
            r.dispatch({ type: "notify_fullscreen_changed" });
          })));
    }
    function d(e, t, n) {
      (t.current && (t.current.remove(), (t.current = null)),
        e != null &&
          (t.current = e.subscribe(function () {
            n.dispatch({ type: "notify_viewability_changed" });
          })));
    }
    function m(e) {
      var t = e.coreVideoPlayerMetaData,
        n = e.engineMetadata,
        r = e.state,
        o = r.controlledState,
        a = o.activeCaptions,
        i = o.activeEmsgBoxes,
        l = o.bufferedRanges,
        s = o.captionDisplayStyle,
        u = o.captionsLoaded,
        c = o.captionsVisible,
        d = o.dimensions,
        m = o.domEventsLatestPerfMs,
        p = o.error,
        _ = o.hasPlayEverBeenRequested,
        f = o.implementationSeekSourcePosition,
        g = o.inbandCaptionsAutogenerated,
        h = o.isDesktopPictureInPicture,
        y = o.isLiveRewindActive,
        C = o.lastMuteReason,
        b = o.lastPauseReason,
        v = o.lastPlayedTimeMs,
        S = o.lastPlayReason,
        R = o.latencyLevel,
        L = o.loopCount,
        E = o.loopCurrent,
        k = o.muted,
        I = o.playbackState,
        T = o.scrubbing,
        D = o.seekableRanges,
        x = o.seeking,
        $ = o.seekTargetPosition,
        P = o.selectedVideoQuality,
        N = o.streamingFormat,
        M = o.streamInterrupted,
        w = o.targetPlaybackRate,
        A = o.ullIneligibilityReason,
        F = o.volume,
        O = o.watchTimeMs,
        B = r.uncontrolledState,
        W = B.availableAudioTracks,
        q = B.availableQualities,
        U = B.availableVideoTracks,
        V = B.currentPlayingAudioTrackID,
        H = B.currentPlayingVideoQuality,
        G = B.currentPlayingVideoTrackID,
        z = B.isDRM,
        j = B.isFullscreen,
        K = B.isLiveRewindAvailable,
        Q = B.targetAudioTrack,
        X = B.targetVideoQuality,
        Y = B.videoElementDuration,
        J = B.videoElementLastBufferEndPosition,
        Z = B.videoProjection,
        ee = B.videoRepresentationID,
        te = I === "ended",
        ne = I === "paused" || te,
        re = I === "playing",
        oe = !1,
        ae = I === "stalling",
        ie = {
          activeCaptions: a,
          activeEmsgBoxes: i,
          availableAudioTracks: W,
          availableVideoQualities: q,
          availableVideoTracks: U,
          bufferedRanges: l,
          bufferEnd: J != null ? J : 0,
          captionDisplayStyle: s,
          captionsLoaded: u,
          captionsVisible: c,
          currentAudioTrackID: V != null ? V : null,
          currentVideoQuality: H != null ? H : "",
          currentVideoTrackID: G != null ? G : null,
          domEventsLatestPerfMs: m,
          duration: Y != null ? Y : 0,
          ended: te,
          error: p,
          hasPlayEverBeenRequested: _,
          inbandCaptionsAutogenerated: g,
          inPlayStalling: oe,
          internal_coreVideoPlayerMetaData: t,
          isAbrEnabled: n.isAbrEnabled,
          isDesktopPictureInPicture: h != null ? h : !1,
          isDRM: z != null ? z : null,
          isFullscreen: j != null ? j : !1,
          isLiveRewindActive: y,
          isLiveRewindAvailable: K != null ? K : !1,
          lastMuteReason: C,
          lastPauseReason: b,
          lastPlayedTimeMs: v,
          lastPlayReason: S,
          latencyLevel: R,
          loopCount: L,
          loopCurrent: E,
          mediaSinkType: n.mediaSinkType,
          muted: k,
          paused: ne,
          playerInstanceKey: n.playerInstanceKey,
          playerVersion: r.playerVersion,
          playerViewportDimensions: d,
          playing: re,
          scrubbing: T,
          seekableRanges: D,
          seeking: x,
          seekSourcePosition: f,
          seekTargetPosition: $,
          selectedVideoQuality: P,
          stalling: ae,
          streamingFormat: N,
          streamInterrupted: M,
          targetAudioTrack: Q,
          targetPlaybackRate: w,
          targetVideoQuality: X,
          ullIneligibilityReason: A,
          videoFBID: t.videoFBID,
          videoPixelsAspectRatio: t.videoPixelsAspectRatio,
          videoProjection: Z,
          videoRepresentationID: ee,
          volume: F,
          watchTimeMs: O,
        };
      return ie;
    }
    var p = function () {},
      _ = !1;
    r("gkx")("13250") &&
      ((_ = !0),
      (p = function (t, n) {
        var e = t.debugLogId,
          r = t.engineMetadata;
        try {
          for (
            var o,
              a = arguments.length,
              i = new Array(a > 2 ? a - 2 : 0),
              l = 2;
            l < a;
            l++
          )
            i[l - 2] = arguments[l];
          (o = window.console).info.apply(
            o,
            [
              "[" + e + "][VideoPlayerEngine:" + r.playerVersion + "]" + n,
            ].concat(i),
          );
        } catch (e) {}
      }));
    function f(e) {
      var t = e.debugLogId,
        n = e.getEncodingCostMetadata,
        a = e.initialProps,
        i = e.loggingConfig,
        l = e.videoLiveTraceRef,
        s = i.loggingToVPLEnabled == null ? !0 : i.loggingToVPLEnabled,
        u = o(
          "VideoPlayerImplementationStateMachineLogger",
        ).createVideoPlayerImplementationStateMachineLogger({
          collectCanPlayType: s && i.disableLogging !== !0,
          debugLogId: t,
          initialCoreVideoPlayerMetaData: a.coreVideoPlayerMetaData,
          initialLoggingMetaData: a.loggingMetaData,
          videoLiveTraceRef: l,
        }),
        c = new (r("VideoPlayerBanzaiLogFlusher"))(t, u),
        d =
          i.loggingToSNAPLEnabled == null
            ? r("gkx")("8610")
            : i.loggingToSNAPLEnabled,
        m = i.loggingToSNAPLCreateMetadataProvider,
        p = d
          ? o(
              "MediaPlaybackCompoundEventStateMachineLogger",
            ).createMediaPlaybackCompoundEventStateMachineLogger({
              debugLogId: t,
              getEncodingCostMetadata: n,
              initialCoreVideoPlayerMetaData: a.coreVideoPlayerMetaData,
              initialLoggingMetaData: a.loggingMetaData,
              metadataProvider: m == null ? void 0 : m(),
            })
          : null,
        _ = i.loggingToSNAPLCreateLogFlusher,
        f = p != null && _ != null ? _(t, p) : null,
        g = i.loggingToSigmateCreateStateMachineLogger,
        h =
          i.disableLogging === !0 || g == null
            ? null
            : g({
                adClientToken: a.coreVideoPlayerMetaData.adClientToken,
                mediaID: a.coreVideoPlayerMetaData.videoFBID,
                playbackSessionID: a.loggingMetaData.instanceKey,
              });
      return (
        p != null &&
          f == null &&
          r("FBLogger")("comet_video_player").warn(
            "SNAPL enabled without flusher. playerSuborigin=%s",
            a.coreVideoPlayerMetaData.subOrigin,
          ),
        {
          logFlusherToSNAPL: f,
          logFlusherToVPL: c,
          loggerToSigmate: h,
          loggerToSNAPL: p,
          loggerToVPL: u,
          loggingToSNAPLEnabled: d,
          loggingToVPLEnabled: s,
        }
      );
    }
    function g(e) {
      return (
        e.sideLoadCaptionsExpectedFromProps ||
        e.sideLoadCaptionsUrlFromProps != null
      );
    }
    function h(e) {
      var t;
      return (
        e.inbandCaptionsExpectedFromProps &&
        ((t = e.inbandCaptionsExpectedFromManifest) != null ? t : !1)
      );
    }
    function y(e) {
      var t;
      return (t = e.inbandCaptionsAutogeneratedFromManifest) != null ? t : !1;
    }
    function C(e) {
      var t = e.logFlusherToSNAPL,
        n = e.logFlusherToVPL,
        r = e.loggingConfig,
        o = e.loggingToSNAPLEnabled,
        a = e.loggingToVPLEnabled;
      (!a || r.disableLogging === !0
        ? n.discardLogsWithoutFlushing()
        : n.flushLogs(),
        !o || r.disableLogging === !0
          ? t == null || t.discardLogsWithoutFlushing()
          : t == null || t.flushLogs());
    }
    function b(e, t, n) {
      if (r("gkx")("11945")) {
        var o = function () {
            t.dispatch({
              payload: { isInPictureInPictureMode: !0 },
              type: "controller_set_picture_in_picture_state_requested",
            });
          },
          a = function () {
            t.dispatch({
              payload: { isInPictureInPictureMode: !1 },
              type: "controller_set_picture_in_picture_state_requested",
            });
          };
        (e.addEventListener("enterpictureinpicture", o),
          e.addEventListener("leavepictureinpicture", a),
          n.push(
            {
              remove: function () {
                return e.removeEventListener("enterpictureinpicture", o);
              },
            },
            {
              remove: function () {
                return e.removeEventListener("leavepictureinpicture", a);
              },
            },
          ));
      }
    }
    function v(e, t) {
      r("gkx")("18183") &&
        (e
          ? (t.current == null ||
              e !== t.current.getUnderlyingVideoElement()) &&
            (t.current = o(
              "VideoPlayerImplementationEngineVideoElementAPI",
            ).createVideoPlayerImplementationEngineVideoElementAPI(e))
          : (t.current = null));
    }
    function S(e, t) {
      return r("gkx")("24349")
        ? e.controlledState.mountState === "mounted_onscreen" ||
            e.controlledState.mountState === "mounted_offscreen"
        : t === "mounted";
    }
    function R(t) {
      var a,
        i,
        l = t.createDebugAPI,
        u = t.createVideoPlayerError,
        R = t.destroyEngineParts,
        L = t.engineCreateArgs,
        E = t.engineExtrasAPI,
        k = t.engineMetadata,
        I = t.handleVideoElementChanged,
        T = t.handleVideoInfoChange,
        D = L.checkInDOM,
        x = L.handleFatalError,
        $ = L.initialProps,
        P = L.setExposedStateInReact,
        N = D === null,
        M = !1,
        w = $.loggingMetaData.instanceKey,
        A = "#" + ((e || (e = r("performanceNow")))() * 1e3).toFixed(0),
        F = w + ";vid=" + $.coreVideoPlayerMetaData.videoFBID + ";" + A;
      (o("VideoPlayerUsageLogging").countEngineInstantiated(k.playerVersion),
        o("VideoPlayerUsageLogging").logEngineInstantiatedDetailed(
          k.playerVersion,
          $.coreVideoPlayerMetaData.subOrigin,
          $.coreVideoPlayerMetaData.videoFBID,
          w,
        ));
      var O = function () {};
      if (_) {
        var B = { debugLogId: F, engineMetadata: k };
        ((O = function (t) {
          for (
            var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1;
            r < e;
            r++
          )
            n[r - 1] = arguments[r];
          return p.apply(void 0, [B, t].concat(n));
        }),
          O("[creating]", $));
      }
      var W = $.coreVideoPlayerMetaData,
        q = W.broadcastId,
        U = W.isLiveStreaming,
        V = W.isLiveTraceEnabled,
        H = {
          current:
            U && V && q != null && n("cr:543") != null
              ? new (n("cr:543"))(q, w, r("CurrentUser").getAccountID())
              : null,
        },
        G = $.loggingMetaData.instanceKey,
        z = $.coreVideoPlayerMetaData.videoFBID,
        j = null,
        K = $.coreVideoPlayerMetaData.loggingConfig,
        Q = f({
          debugLogId: F,
          getEncodingCostMetadata: function () {
            return j == null ? null : JSON.stringify(j.getSnapshot());
          },
          initialProps: $,
          loggingConfig: K,
          videoLiveTraceRef: H,
        }),
        X = Q.logFlusherToSNAPL,
        Y = Q.logFlusherToVPL,
        J = Q.loggerToSigmate,
        Z = Q.loggerToSNAPL,
        ee = Q.loggerToVPL,
        te = Q.loggingToSNAPLEnabled,
        ne = Q.loggingToVPLEnabled,
        re = { current: $.coreVideoPlayerMetaData },
        oe = { current: (a = $.fullscreenController) != null ? a : null },
        ae = { current: null },
        ie = o(
          "useConcurrentAutoplayManagementAPI",
        ).createConcurrentAutoplayManagementAPI(),
        le = [],
        se = function () {
          (le.forEach(function (e) {
            e();
          }),
            C({
              logFlusherToSNAPL: X,
              logFlusherToVPL: Y,
              loggingConfig: K,
              loggingToSNAPLEnabled: te,
              loggingToVPLEnabled: ne,
            }));
        },
        ue = { current: $.onExposedStateChanged },
        ce = { current: null },
        de = null,
        me = {
          current: {
            inbandCaptionsAutogeneratedFromManifest: !1,
            inbandCaptionsExpectedFromManifest: !1,
            inbandCaptionsExpectedFromProps:
              $.coreVideoPlayerMetaData.inbandCaptionsExpected,
            representationCaptionsExpectedFromManifest: !1,
            sideLoadCaptionsExpectedFromProps:
              $.coreVideoPlayerMetaData.sideLoadCaptionsExpected,
            sideLoadCaptionsUrlFromProps:
              (i = $.coreVideoPlayerMetaData.sideLoadCaptionsUrl) != null
                ? i
                : null,
          },
        },
        pe = { current: null },
        _e = { current: null },
        fe = [],
        ge = [],
        he = "before_mounted",
        ye = { current: null },
        Ce = function (t) {
          var e = m({
            coreVideoPlayerMetaData: re.current,
            engineMetadata: k,
            state: t,
          });
          return e;
        },
        be = { current: null },
        ve = { current: null },
        Se = function (t) {
          if (S(t, he)) {
            if (t === be.current) return;
            var e = Ce(t);
            if (ve.current != null && r("deepEquals")(ve.current, e)) return;
            ((be.current = t), (ve.current = e), P(e));
            var n = ue.current;
            n &&
              n({
                implementationController: je,
                implementationExposedState: e,
              });
          }
        },
        Re = function (t, n, r) {
          (ee.handleStateMachine(t, n, r),
            Z == null || Z.handleStateMachine(t, n, r),
            J == null || J.handleStateMachine(t, n, r),
            Se(n),
            se());
        },
        Le = function (t, n) {},
        Ee = function (t) {
          Le(t, "state_machine_fatal_error");
        },
        ke = { current: !1 },
        Ie = o(
          "VideoPlayerImplementationEngineStateMachineWithEffects",
        ).createVideoPlayerImplementationEngineStateMachineWithEffects({
          alwaysShowCaptions: !!$.coreVideoPlayerMetaData.alwaysShowCaptions,
          areCaptionsAutogenerated:
            !!$.coreVideoPlayerMetaData.areCaptionsAutogenerated,
          autoLoopSuspendedRef: ke,
          captionDisplayStyle: $.coreVideoPlayerMetaData.captionDisplayStyle,
          captionsControllerRef: ae,
          debugLogId: F,
          dimensions: $.dimensions,
          engineExtrasAPI: E,
          engineMetadata: k,
          fullscreenControllerRef: oe,
          handleFatalError: Ee,
          handleStateMachine: Re,
          videoElementAPIRef: ye,
          videoLiveTraceRef: H,
          videoPlayerPassiveViewabilityInfo:
            $.videoPlayerPassiveViewabilityInfo,
        });
      te &&
        K.disableLogging !== !0 &&
        K.loggingToSNAPLCreateMetadataProvider != null &&
        X != null &&
        (j = o(
          "VideoPlayerEncodingCostTelemetry",
        ).createVideoPlayerEncodingCostTelemetry({
          getRepresentationAtMediaTime: function (t) {
            var e,
              n =
                E.getVideoRepresentationAtMediaTime == null
                  ? void 0
                  : E.getVideoRepresentationAtMediaTime(t);
            return n == null
              ? null
              : {
                  codec: n.codec,
                  height: n.height,
                  representationID: n.id,
                  variantKey: (e = n.variantKey) != null ? e : void 0,
                  width: n.width,
                };
          },
          onBeforeReset: function () {
            Z == null || Z.checkpointEncodingCost(Ie.getCurrentState());
          },
        }));
      function Te(e, t) {
        var n;
        ((n = j) == null || n.attach(e), I(e, t));
      }
      var De = !1,
        xe = function (t) {
          var e,
            n = ce.current != null,
            o = ye.current != null;
          ((e = j) == null || e.stop(),
            fe.forEach(function (e) {
              return e.remove();
            }),
            (fe.length = 0),
            Ie.dispatch({
              payload: {
                reason: t,
                videoElementAPIExisted: o,
                videoElementExisted: n,
              },
              type: "implementation_engine_destroy_requested",
            }));
          var a = ["destroyEngine(" + t + ")"];
          try {
            if (De)
              _ && O("[destroyEngineParts] skip callChain:" + a.join(":"));
            else {
              ((De = !0),
                _ && O("[destroyEngineParts] begin callChain:" + a.join(":")));
              try {
                R(a);
              } finally {
                _ && O("[destroyEngineParts] end callChain:" + a.join(":"));
              }
            }
          } catch (e) {
            var i = r("getErrorSafe")(e);
            try {
              var l = r("FBLogger")("comet_video_player").catching(i),
                s = $.coreVideoPlayerMetaData.videoFBID;
              (s != null && (l = l.addMetadata("COMET_VIDEO", "VIDEO_ID", s)),
                (l = l.addMetadata(
                  "COMET_VIDEO",
                  "VIDEO_IMPLEMENTATION_DEBUG_DATA",
                  JSON.stringify({
                    destroy_reason: t,
                    player_instance_key: w,
                    player_version: k.playerVersion,
                    video_element_api_existed: o,
                    video_element_existed: n,
                  }),
                )),
                l.warn("Error thrown by destroyEngineParts: %s", i.message));
            } catch (e) {}
          }
          var u = ae.current;
          (u != null &&
            (Ie.getCurrentState().controlledState.captionsLoaded &&
              Ie.dispatch({ type: "captions_unloaded" }),
            (ae.current = null),
            u.destroy()),
            c(null, oe, pe, Ie),
            d(null, _e, Ie),
            Ie.dispatch({
              payload: {
                reason: t,
                videoElementAPIExisted: o,
                videoElementExisted: n,
              },
              type: "implementation_engine_destroyed",
            }),
            n &&
              (r("gkx")("17338") || r("gkx")("18183")) &&
              Ae(null, ["destroy", t]));
        };
      Le = function (t, n) {
        var e = u(t, n);
        (Ie.dispatch({
          payload: { fatalError: e },
          type: "implementation_fatal_error",
        }),
          N
            ? We("implementation_fatal_error")
            : xe("implementation_fatal_error"),
          x(e));
      };
      var $e = function (t) {
          var e = g(t),
            n = h(t),
            r = y(t),
            a = ae.current;
          (r !== y(me.current) &&
            Ie.dispatch({
              payload: { inbandCaptionsAutogenerated: r },
              type: "inband_captions_autogenerated_changed",
            }),
            a != null
              ? n !== h(me.current) &&
                (a.updateInbandCaptionsExpected(n),
                !n &&
                  Ie.getCurrentState().controlledState.captionsLoaded &&
                  Ie.dispatch({ type: "captions_unloaded" }))
              : (e || n) &&
                a == null &&
                (ae.current = o(
                  "VideoPlayerCaptionsController",
                ).createCaptionsController({
                  captionsUrl: e ? t.sideLoadCaptionsUrlFromProps : null,
                  inbandCaptionsExpected: n,
                  onCaptionsLoaded: function () {
                    Ie.dispatch({ type: "captions_loaded" });
                  },
                })),
            (me.current = t));
        },
        Pe = function (t) {
          if (E != null && t && t.width > 0 && t.height > 0) {
            E.setDimensions(t);
            var e = Ie.getCurrentState().controlledState.dimensions;
            (t.width !== e.width || t.height !== e.height) &&
              Ie.dispatch({
                payload: { dimensions: { height: t.height, width: t.width } },
                type: "player_dimensions_changed",
              });
          }
        },
        Ne = function (t) {
          t !== Ie.getCurrentState().controlledState.loopCount &&
            Ie.dispatch({
              payload: { loopCount: t },
              type: "loop_count_change_requested",
            });
        },
        Me = null,
        we = function (t) {
          (_ && O("[cleanupVideoElement]"),
            Me != null && (Me(), (Me = null)),
            o(
              "VideoPlayerMediaElementSourceRetention",
            ).shouldRetainVideoPlayerMediaElementSource(t) ||
              ("srcObject" in t && (t.srcObject = null),
              t.removeAttribute("src")),
            ge.forEach(function (e) {
              return e.remove();
            }),
            (ge.length = 0));
        },
        Ae = function (t, o) {
          var e;
          if (ce.current !== t) {
            (_ &&
              O("[handleVideoElement] callChain:" + o.join(":"), {
                videoElementMaybe: t,
              }),
              t != null &&
                ce.current != null &&
                ce.current !== t &&
                r("FBLogger")("comet_video_player").mustfix(
                  "The video element was recreated",
                ),
              de != null && de(),
              (e = j) == null || e.attach(t));
            var a = ce.current;
            if (
              (a && we(a),
              (ce.current = t),
              v(t, ye),
              n("cr:506") != null && t != null && (de = n("cr:506")(t, F)),
              t != null)
            ) {
              (b(t, Ie, ge),
                Ie.dispatch({ type: "implementation_video_node_mounted" }));
              var i = [].concat(o, ["handleVideoElement(non-null)"]);
              try {
                (_ &&
                  O(
                    "[handleVideoElementChanged(non-null)] begin callChain:" +
                      i.join(":"),
                    { videoElementMaybe: t },
                  ),
                  Te(t, i));
              } finally {
                _ &&
                  O(
                    "[handleVideoElementChanged(non-null)] end callChain:" +
                      i.join(":"),
                    { videoElementMaybe: t },
                  );
              }
            } else {
              Ie.dispatch({ type: "implementation_video_node_unmounted" });
              var l = [].concat(o, ["handleVideoElement(null)"]);
              try {
                (_ &&
                  O(
                    "[handleVideoElementChanged(null)] begin callChain:" +
                      l.join(":"),
                    { videoElementMaybe: t },
                  ),
                  Te(null, l));
              } finally {
                _ &&
                  O(
                    "[handleVideoElementChanged(null)] end callChain:" +
                      l.join(":"),
                    { videoElementMaybe: t },
                  );
              }
            }
          }
        },
        Fe = function (t) {
          var e = ce.current !== t;
          if (
            (t != null &&
              Ie.getCurrentState().controlledState.mountState ===
                "before_mounted" &&
              Ie.dispatch({ type: "implementation_mounted" }),
            Ae(t, ["controller_set_video_element"]),
            t != null &&
              !Ie.getCurrentState().controlledState.hostCallCanApply &&
              Te(t, ["controller_set_video_element_post_init_retry"]),
            t != null && e)
          ) {
            var n = [
              ["canplay", Ke.onCanPlay],
              ["durationchange", Ke.onDurationChange],
              ["ended", Ke.onEnded],
              ["error", Ke.onError],
              ["loadeddata", Ke.onLoadedData],
              ["loadedmetadata", Ke.onLoadedMetadata],
              ["pause", Ke.onPause],
              ["play", Ke.onPlay],
              ["playing", Ke.onPlaying],
              ["progress", Ke.onProgress],
              ["ratechange", Ke.onRateChange],
              ["seeked", Ke.onSeeked],
              ["seeking", Ke.onSeeking],
              ["timeupdate", Ke.onTimeUpdate],
              ["volumechange", Ke.onVolumeChange],
              ["waiting", Ke.onWaiting],
            ];
            for (var r of n) {
              var o = r[0],
                a = r[1];
              t.addEventListener(o, a);
            }
            Me = function () {
              for (var e of n) {
                var r = e[0],
                  o = e[1];
                t.removeEventListener(r, o);
              }
            };
          }
        },
        Oe = $.loggingMetaData.instanceKey,
        Be = function (t) {
          var e, n;
          if (
            ((ue.current = t.onExposedStateChanged),
            (re.current = t.coreVideoPlayerMetaData),
            !!S(Ie.getCurrentState(), he))
          ) {
            if (
              (_ &&
                (t.loggingMetaData.instanceKey !== Oe &&
                  (O(
                    "[handleReactPropsChanged][WARNING] instanceKey changed from " +
                      Oe +
                      " to " +
                      t.loggingMetaData.instanceKey,
                  ),
                  (Oe = t.loggingMetaData.instanceKey)),
                O("[handleReactPropsChanged]", t)),
              c((e = t.fullscreenController) != null ? e : null, oe, pe, Ie),
              d(
                (n = t.videoPlayerPassiveViewabilityInfo) != null ? n : null,
                _e,
                Ie,
              ),
              t.loggingMetaData.instanceKey !== G ||
                t.coreVideoPlayerMetaData.videoFBID !== z)
            ) {
              var r;
              ((r = j) == null || r.reset(),
                (G = t.loggingMetaData.instanceKey),
                (z = t.coreVideoPlayerMetaData.videoFBID));
            }
            if (!T(t)) {
              var o,
                a,
                i = {
                  inbandCaptionsAutogeneratedFromManifest:
                    me.current.inbandCaptionsAutogeneratedFromManifest,
                  inbandCaptionsExpectedFromManifest:
                    me.current.inbandCaptionsExpectedFromManifest,
                  inbandCaptionsExpectedFromProps:
                    t.coreVideoPlayerMetaData.inbandCaptionsExpected,
                  representationCaptionsExpectedFromManifest:
                    me.current.representationCaptionsExpectedFromManifest,
                  sideLoadCaptionsExpectedFromProps:
                    t.coreVideoPlayerMetaData.sideLoadCaptionsExpected,
                  sideLoadCaptionsUrlFromProps:
                    (o = t.coreVideoPlayerMetaData.sideLoadCaptionsUrl) != null
                      ? o
                      : null,
                };
              ($e(i),
                Pe(t.dimensions),
                Ne((a = t.coreVideoPlayerMetaData.loopCount) != null ? a : 0));
            }
            Ie.dispatch({
              payload: {
                coreVideoPlayerMetaData: t.coreVideoPlayerMetaData,
                loggingMetaData: t.loggingMetaData,
              },
              type: "notify_logging_metadata_change",
            });
          }
        };
      function We(e) {
        De ||
          (M &&
            ((he = "unmounted"),
            Ie.dispatch({
              payload: { reason: e },
              type: "implementation_unmounted",
            })),
          xe(e),
          Ae(null, ["disposeExternalLifecycle", e]));
      }
      var qe = function () {
          !N ||
            M ||
            De ||
            ((M = !0),
            (he = "mounted"),
            fe.push(
              o("RunComet").onBeforeUnload(function () {
                return Ye.handleOnBeforeUnload();
              }),
              o("RunComet").onUnload(function () {
                return We("page_unload");
              }),
            ),
            Ie.dispatch({ type: "implementation_mounted" }),
            Te(ce.current, ["startOutsideReactLifecycle"]));
        },
        Ue = null,
        Ve = function () {
          var e = Ie.getCurrentState().controlledState.mountState;
          switch (e) {
            case "before_mounted": {
              (fe.push(
                o("RunComet").onUnload(function () {
                  xe("page_unload");
                }),
              ),
                Ie.dispatch({ type: "implementation_mounted" }),
                Te(ce.current, ["handleReactEffectInit(before_mounted)"]));
              break;
            }
            case "mounted_onscreen":
              break;
            case "mounted_offscreen": {
              (r("clearTimeout")(Ue),
                (Ue = null),
                Ie.dispatch({ type: "implementation_onscreen" }));
              break;
            }
            case "unmounted":
              break;
            default:
          }
        },
        He = function () {
          if (D !== null) {
            var e = function () {
                if (
                  (r("clearTimeout")(Ue),
                  (Ue = null),
                  Ie.getCurrentState().controlledState.mountState !==
                    "unmounted")
                ) {
                  var t = D();
                  t
                    ? (Ue = r("setTimeout")(e, 1e3))
                    : (Ie.dispatch({
                        payload: { reason: "react_effect_cleanup" },
                        type: "implementation_unmounted",
                      }),
                      xe("implementation_unmounted:react_effect_cleanup"));
                }
              },
              t = Ie.getCurrentState().controlledState.mountState;
            switch (t) {
              case "before_mounted":
                break;
              case "mounted_onscreen": {
                (Ie.dispatch({ type: "implementation_offscreen" }), e());
                break;
              }
              case "mounted_offscreen": {
                e();
                break;
              }
              case "unmounted":
                break;
            }
          }
        },
        Ge = function () {
          S(Ie.getCurrentState(), he) ||
            ((he = "mounted"),
            fe.push(
              o("RunComet").onUnload(function () {
                xe("page_unload");
              }),
            ),
            Ie.dispatch({ type: "implementation_mounted" }),
            Te(ce.current, ["handleReactMount"]));
        },
        ze = function () {
          S(Ie.getCurrentState(), he) &&
            ((he = "unmounted"),
            Ie.dispatch({
              payload: { reason: "react_effect_cleanup" },
              type: "implementation_unmounted",
            }),
            xe("implementation_unmounted:react_effect_cleanup"));
        },
        je = s({
          autoLoopSuspendedRef: ke,
          concurrentAutoplayManagementAPI: ie,
          createExposedState: Ce,
          debugAPI: l({
            getVideoElementAPI: function () {
              return ye.current;
            },
            loggerToVPL: ee,
          }),
          fullscreenControllerRef: oe,
          loggerToSNAPL: Z,
          loggerToVPL: ee,
          machine: Ie,
          setVideoElementImpl: Fe,
          subscribers: le,
          videoElementAPIRef: ye,
          videoPlayerPassiveViewabilityInfo:
            $.videoPlayerPassiveViewabilityInfo,
        }),
        Ke = o(
          "VideoPlayerImplementationStateMachine",
        ).createReactVideoElementCallbacksForStateMachine(Ie, Ae),
        Qe = Ce(Ie.getInitialState()),
        Xe = _
          ? function (e, t) {
              return function () {
                O("[" + t + "] begin");
                try {
                  e();
                } finally {
                  O("[" + t + "] end");
                }
              };
            }
          : function (e, t) {
              return e;
            },
        Ye = {
          destroyOutsideReactLifecycle: function (t) {
            N ? We(t) : xe(t);
          },
          handleOnBeforeUnload: function () {
            $.coreVideoPlayerMetaData.loggingConfig
              .enablePauseAndFlushOnBeforeUnload === !0 &&
              (Z == null || Z.logPausedOnBeforeUnload(Ie.getCurrentState()),
              X == null || X.flushLogs(!0));
          },
          handleReactEffectCleanup: r("gkx")("24349")
            ? Xe(He, "handleReactEffectCleanup")
            : Xe(ze, "handleReactEffectCleanup->handleReactUnmount"),
          handleReactEffectInit: r("gkx")("24349")
            ? Xe(Ve, "handleReactEffectInit")
            : Xe(Ge, "handleReactEffectInit->handleReactMount"),
          handleReactPropsChanged: Be,
          implementationController: je,
          initialExposedState: Qe,
          logFlusherToVPL: Y,
          machine: Ie,
          notifySubscribers: se,
          startOutsideReactLifecycle: qe,
          videoElementCallbacks: Ke,
          videoElementRefCallback: function (t) {
            (t == null && r("gkx")("17338")) ||
              Ae(t, ["videoElementRefCallback"]);
          },
        };
      return (
        _ && O("[created]", { engine: Ye, machine: Ie, videoElementRef: ce }),
        {
          debugLog: O,
          engine: Ye,
          getCaptionsInfo: function () {
            return me.current;
          },
          getVideoElement: function () {
            return ce.current;
          },
          getVideoLiveTrace: function () {
            return H.current;
          },
          handleCaptionsInfoChange: $e,
          handleFatalImplementationError: Le,
          loggerToVPL: ee,
          machine: Ie,
          videoElementAPIRef: ye,
        }
      );
    }
    ((l.ensureVideoElementAPI = u),
      (l.internal_createVideoPlayerImplementationExposedStateFromStateMachineState =
        m),
      (l.createVideoPlayerImplementationEngine = R));
  },
  98,
);
