__d(
  "oz-player/streams/OzMediaStream",
  [
    "oz-player/manifests/IOzSegment",
    "oz-player/networks/OzNetworkManager",
    "oz-player/networks/OzReadableStreamDataReader",
    "oz-player/networks/OzStreamingTaskStateManager",
    "oz-player/networks/getOzBandwidthEstimatorPipeThroughReporter",
    "oz-player/shims/OzDeferred",
    "oz-player/shims/OzEventEmitter",
    "oz-player/shims/OzMaybeNativePromise",
    "oz-player/shims/OzNetworkDiagnostics",
    "oz-player/shims/OzSubscriptionsHandler",
    "oz-player/shims/ozClearTimeout",
    "oz-player/shims/ozReportUnexpectedError",
    "oz-player/shims/ozSetTimeoutAcrossTransitions",
    "oz-player/shims/ozvariant",
    "oz-player/strategies/OzStreamLengthStrategy",
    "oz-player/streams/OzMediaStreamLoopDriver",
    "oz-player/streams/OzSegmentLocator",
    "oz-player/streams/OzSegmentUtils",
    "oz-player/utils/OzBufferingUtils",
    "oz-player/utils/OzCustomErrorCode",
    "oz-player/utils/OzErrorEmitter",
    "oz-player/utils/OzErrorUtils",
    "oz-player/utils/OzMimeUtil",
    "oz-player/utils/OzTaggedTimeRanges",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1e3,
      s = 0.2,
      u = { AUDIO: 1, CAPTION: 3, VIDEO: 0 },
      c = (function (t) {
        function n(e) {
          var n, a;
          ((a = t.call(this) || this),
            (a.$OzMediaStream$p_2 = 0),
            (a.$OzMediaStream$p_3 = 0),
            (a.$OzMediaStream$p_4 = null),
            (a.$OzMediaStream$p_13 = null),
            (a.$OzMediaStream$p_15 = !1),
            (a.$OzMediaStream$p_16 = null),
            (a.$OzMediaStream$p_17 = new (r(
              "oz-player/shims/OzSubscriptionsHandler",
            ))()),
            (a.$OzMediaStream$p_19 = []),
            (a.$OzMediaStream$p_22 = 0),
            (a.$OzMediaStream$p_29 = !0),
            (a.$OzMediaStream$p_31 = 0),
            (a.$OzMediaStream$p_32 = -1),
            (a.$OzMediaStream$p_33 = !1),
            (a.$OzMediaStream$p_34 = null),
            (a.$OzMediaStream$p_35 = null),
            (a.$OzMediaStream$p_36 = new (r(
              "oz-player/utils/OzErrorEmitter",
            ))()),
            (a.$OzMediaStream$p_38 = !0),
            (a.$OzMediaStream$p_41 = 0),
            (a.$OzMediaStream$p_42 = null),
            (a.$OzMediaStream$p_43 = null),
            (a.$OzMediaStream$p_45 = 0));
          var i = e.abrManager,
            l = e.blockedRepresentationsManager,
            s = e.bufferTargetCalculator,
            u = e.config,
            c = e.dynamicVideoLibrary,
            d = e.endOfStreamWatcher,
            m = e.loggerProvider,
            p = e.mediaStreamType,
            _ = e.mpd,
            f = e.networkManager,
            g = e.playbackState,
            h = e.priorityCalculator,
            y = e.representation,
            C = e.segmentLocator,
            b = e.setCustomFetchStreamLoggingAttributes,
            v = e.shouldAppendOncePerStream,
            S = e.sourceBufferManagerPromise,
            R = e.streamSegmentsCountCalculator,
            L = e.warningEmitter;
          return (
            (a.$OzMediaStream$p_1 = u),
            (a.$OzMediaStream$p_5 = S),
            a.$OzMediaStream$p_5
              .then(
                function (e) {
                  ((a.$OzMediaStream$p_6 = e),
                    a.$OzMediaStream$p_16 &&
                      a.$OzMediaStream$p_16.setSourceBuffer(e),
                    a.$OzMediaStream$p_27.setSourceBufferState(
                      e.getSourceBufferState(),
                    ),
                    a.$OzMediaStream$p_51());
                },
                function () {},
              )
              .catch(function (e) {
                r("oz-player/shims/ozReportUnexpectedError")(
                  e,
                  "OzMediaStream SBM promise then - create",
                );
              }),
            (a.$OzMediaStream$p_12 = f),
            (a.$OzMediaStream$p_7 = g),
            (a.$OzMediaStream$p_14 = d),
            (n = a.$OzMediaStream$p_14) == null || n.registerMediaStream(a),
            (a.$OzMediaStream$p_26 = s),
            (a.$OzMediaStream$p_27 = h),
            (a.$OzMediaStream$p_28 = R),
            (a.$OzMediaStream$p_16 = i),
            (a.$OzMediaStream$p_18 = m.cloneContext()),
            (a.$OzMediaStream$p_39 = C),
            (a.$OzMediaStream$p_25 = new (r(
              "oz-player/utils/OzTaggedTimeRanges",
            ))(function (e, t) {
              return e.id === t.id;
            })),
            (a.$OzMediaStream$p_42 = b),
            (a.$OzMediaStream$p_43 = l),
            (a.$OzMediaStream$p_46 = c),
            (a.$OzMediaStream$p_47 = v),
            (a.$OzMediaStream$p_48 = p),
            (a.$OzMediaStream$p_49 = L),
            (a.$OzMediaStream$p_50 = _),
            a.$OzMediaStream$p_17.addSubscriptions(
              a.$OzMediaStream$p_7.addEventListener("seeking", function () {
                var e,
                  t,
                  n = g.getCurrentTime(),
                  r = a.$OzMediaStream$p_1.getBool("enable_seek_race_fix"),
                  i =
                    r && a.$OzMediaStream$p_6 != null
                      ? (e = o(
                          "oz-player/streams/OzSegmentLocator",
                        ).getCoveringRange(
                          g,
                          a.$OzMediaStream$p_6.getSourceBufferState(),
                        )) == null
                        ? void 0
                        : e.endTime
                      : null,
                  l = i != null ? i : n,
                  s =
                    r &&
                    a.$OzMediaStream$p_33 &&
                    a.$OzMediaStream$p_34 != null &&
                    l >= a.$OzMediaStream$p_34.startTime - 0.1 &&
                    l < a.$OzMediaStream$p_34.endTime,
                  u = null;
                (s ||
                (a.$OzMediaStream$p_1.getBool(
                  "ignore_reset_after_seek_if_bufferahead",
                ) &&
                  a.$OzMediaStream$p_8.canPredict() &&
                  a.$OzMediaStream$p_6 &&
                  o(
                    "oz-player/utils/OzBufferingUtils",
                  ).getBufferAheadFromCurrentTime(
                    n,
                    a.$OzMediaStream$p_6
                      .getSourceBufferState()
                      .getBufferedRanges(),
                  ) > 0)
                  ? (u = "no_reset_anchor")
                  : ((u = "reset_anchor"),
                    r && a.$OzMediaStream$p_45++,
                    (a.$OzMediaStream$p_44 = Date.now()),
                    (a.$OzMediaStream$p_9 != null ||
                      (r && a.$OzMediaStream$p_33)) &&
                      (a.$OzMediaStream$p_52(),
                      (a.$OzMediaStream$p_33 = !1),
                      (a.$OzMediaStream$p_34 = null),
                      r &&
                        (a.$OzMediaStream$p_53(),
                        a.$OzMediaStream$p_13 != null &&
                          (a.$OzMediaStream$p_13.cancel(),
                          (a.$OzMediaStream$p_13 = null)),
                        a.$OzMediaStream$p_30.resetForSeek()),
                      a.$OzMediaStream$p_24 &&
                        a.$OzMediaStream$p_24.resolve())),
                  a.$OzMediaStream$p_18
                    .cloneContext()
                    .getOperationLogger("media_element_event")
                    .setInitiator("seeking")
                    .setLength(n * 1e3)
                    .setReason(u)
                    .setUserInfo({
                      streamAnchorSegmentNumber: String(
                        (t = a.$OzMediaStream$p_9) == null
                          ? void 0
                          : t.getSequenceNumber(),
                      ),
                    })
                    .log());
              }),
            ),
            a.$OzMediaStream$p_43 != null &&
              a.$OzMediaStream$p_17.addSubscriptions(
                a.$OzMediaStream$p_43.onRepresentationBlocked(function (e) {
                  return a.$OzMediaStream$p_54(e);
                }),
              ),
            (a.$OzMediaStream$p_21 = o(
              "oz-player/utils/OzMimeUtil",
            ).getMimeType(y.getMimeCodecs())),
            (a.$OzMediaStream$p_30 = new (r(
              "oz-player/networks/OzStreamingTaskStateManager",
            ))({
              mimeType: a.$OzMediaStream$p_21,
              priorityCalculator: a.$OzMediaStream$p_27,
              loggerProvider: a.$OzMediaStream$p_18,
              setCustomFetchStreamLoggingAttributes: a.$OzMediaStream$p_42,
              config: a.$OzMediaStream$p_1,
              bandwidthEstimator: a.$OzMediaStream$p_12.getBandwidthEstimator(),
            })),
            (a.$OzMediaStream$p_23 = new (r(
              "oz-player/streams/OzMediaStreamLoopDriver",
            ))(a, a.$OzMediaStream$p_18)),
            a.$OzMediaStream$p_55(y),
            a
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.start = function () {
            this.$OzMediaStream$p_23.start();
          }),
          (a.getCurrentRepresentation = function () {
            return this.$OzMediaStream$p_8;
          }),
          (a.switchRepresentation = function (t, n) {
            (n === void 0 && (n = null),
              this.$OzMediaStream$p_55(t, "user", n));
          }),
          (a.onError = function (t) {
            return this.$OzMediaStream$p_36.onError(t);
          }),
          (a.updateRunTimeConfigs = function (t) {
            var e = t.resetStreamAnchor,
              n = t.streamDataHandler;
            (n !== void 0 && (this.$OzMediaStream$p_37 = n),
              e === !0 &&
                this.$OzMediaStream$p_8.canApproximateId() &&
                (this.$OzMediaStream$p_52(),
                (this.$OzMediaStream$p_10 = null)));
          }),
          (a.$OzMediaStream$p_55 = function (t, n, a) {
            var e,
              i = this;
            if (
              (n === void 0 && (n = "internal"),
              a === void 0 && (a = null),
              t == null)
            ) {
              if (
                this.$OzMediaStream$p_1.getBool(
                  "no_rep_to_switch_fallback_progressive",
                )
              ) {
                var l = o("oz-player/utils/OzErrorUtils").createOzError({
                  type: "OZ_NO_AVAILABLE_REP_TO_SWITCH",
                  description:
                    "No available representation to switch to because all are blocked",
                });
                this.$OzMediaStream$p_36.emitError(l);
              }
              return;
            }
            (n === "user" && this.$OzMediaStream$p_52(),
              (e = this.$OzMediaStream$p_20) == null || e.remove(),
              (this.$OzMediaStream$p_20 = null));
            var s = this.$OzMediaStream$p_18
                .cloneContext()
                .setType(this.$OzMediaStream$p_21 + ";init"),
              u = s.cloneContext().setRepresentationID(t.getID()),
              c = t.getInitSegment(),
              d = c.getData(),
              m = s
                .getOperationLogger("stream_switch")
                .setPreviousRepresentationID(
                  this.$OzMediaStream$p_8
                    ? this.$OzMediaStream$p_8.getID()
                    : null,
                )
                .setInitiator(n)
                .setRepresentationID(t.getID())
                .setReason(
                  n === "internal"
                    ? this.$OzMediaStream$p_16 &&
                        this.$OzMediaStream$p_16.getLastEvaluationReason()
                    : n,
                )
                .start();
            this.$OzMediaStream$p_8 = t;
            var p = ++this.$OzMediaStream$p_31,
              _ = function () {
                var e;
                (i.$OzMediaStream$p_31 === p && (i.$OzMediaStream$p_32 = p),
                  m.log(),
                  i.$OzMediaStream$p_26.handleEvent("append_succeeded"),
                  i.emit("initAppended"),
                  (e = i.$OzMediaStream$p_14) == null ||
                    e.notifyRepresentationSwitched(i));
              },
              f = function (n) {
                var e;
                if (
                  !(
                    i.$OzMediaStream$p_1.getBool("enable_seek_race_fix") &&
                    o("oz-player/utils/OzErrorUtils").isOzError(n) &&
                    n.getType() === "OZ_CANCELLED" &&
                    i.$OzMediaStream$p_31 !== p
                  ) &&
                  (m.setError(n).log(),
                  i.$OzMediaStream$p_56(n),
                  (e = i.$OzMediaStream$p_43) == null ||
                    e.handleError(t.getID(), n),
                  t.getID() !== i.$OzMediaStream$p_8.getID())
                ) {
                  var r;
                  (r = i.$OzMediaStream$p_24) == null || r.resolve();
                }
              };
            if (d == null) {
              var g = this.$OzMediaStream$p_12.request({
                debugName: "OzMediaStream/init/" + this.$OzMediaStream$p_48,
                segments: [c],
                pipeThroughRangeStreamProviders: [
                  r(
                    "oz-player/networks/getOzBandwidthEstimatorPipeThroughReporter",
                  )(
                    this.$OzMediaStream$p_21,
                    this.$OzMediaStream$p_12.getBandwidthEstimator(),
                  ),
                ],
                loggerProvider: u,
                requestOptions: null,
                mediaStreamType: this.$OzMediaStream$p_48,
                dataAppendedCallback: _,
                dataAppendedErrorCallback: f,
              });
              d = g.getStream();
            }
            if (
              (this.emit("switchRepresentation", n, t),
              this.$OzMediaStream$p_57({
                data: d,
                mimeCodecs: t.getMimeCodecs(),
                clearSourceBufferRange: a,
                dataAppendedCallback: _,
                dataAppendedErrorCallback: f,
                loggerProvider: u.cloneContext(),
                appendTarget: 0,
                preserveToken: p,
              }),
              a)
            ) {
              var h = t.getSegmentByTime(a[0]);
              if (h) {
                var y = this.$OzMediaStream$p_12.request({
                    debugName:
                      "OzMediaStream/startingSegment/" +
                      this.$OzMediaStream$p_48,
                    segments: [h],
                    pipeThroughRangeStreamProviders: [
                      r(
                        "oz-player/networks/getOzBandwidthEstimatorPipeThroughReporter",
                      )(
                        this.$OzMediaStream$p_21,
                        this.$OzMediaStream$p_12.getBandwidthEstimator(),
                      ),
                    ],
                    loggerProvider: u,
                    requestOptions: null,
                    mediaStreamType: this.$OzMediaStream$p_48,
                    dataAppendedCallback: _,
                    dataAppendedErrorCallback: f,
                  }),
                  C = y.getStream();
                this.$OzMediaStream$p_57({
                  data: C,
                  mimeCodecs: t.getMimeCodecs(),
                  clearSourceBufferRange: null,
                  dataAppendedCallback: _,
                  dataAppendedErrorCallback: f,
                  loggerProvider: u.cloneContext(),
                  appendTarget: 1,
                });
              }
            }
          }),
          (a.getLoopInterval = function () {
            return this.$OzMediaStream$p_22;
          }),
          (a.execute = function () {
            var e = this.$OzMediaStream$p_58();
            if (e) {
              var t = (this.$OzMediaStream$p_24 = new (r(
                "oz-player/shims/OzDeferred",
              ))(r("oz-player/shims/OzMaybeNativePromise")));
              return (
                e
                  .then(function () {
                    return t.resolve();
                  })
                  .catch(function (e) {
                    t.reject(
                      e instanceof Error
                        ? e
                        : o(
                            "oz-player/utils/OzErrorUtils",
                          ).convertPromiseRejectionReasonToOzError(e, {
                            type: "OZ_STREAM",
                            description: "OzMediaStream execute body rejection",
                          }),
                    );
                  }),
                t.getPromise()
              );
            }
            return null;
          }),
          (a.$OzMediaStream$p_59 = function (t) {
            if (
              this.$OzMediaStream$p_16 &&
              this.$OzMediaStream$p_29 &&
              this.$OzMediaStream$p_15
            ) {
              var e = this.$OzMediaStream$p_16.getBestRepresentation(t);
              if (this.$OzMediaStream$p_8 !== e) return e;
            }
            return null;
          }),
          (a.$OzMediaStream$p_60 = function (t) {
            var e = this.$OzMediaStream$p_6
                ? this.$OzMediaStream$p_6.getSourceBufferState()
                : null,
              n = this.$OzMediaStream$p_26.computeBufferTarget();
            if (n <= 0) return null;
            var r = null;
            t && (r = this.$OzMediaStream$p_8.getCustomFieldFirstSegment());
            var a = this.$OzMediaStream$p_39;
            if (!r && this.$OzMediaStream$p_8.canPredict() && a != null) {
              var i =
                this.$OzMediaStream$p_38 && this.$OzMediaStream$p_7.isPlaying();
              return a.getSegment(
                this.$OzMediaStream$p_8,
                this.$OzMediaStream$p_7,
                n,
                e,
                this.$OzMediaStream$p_9,
                this.$OzMediaStream$p_10,
                this.$OzMediaStream$p_1,
                i,
                this.$OzMediaStream$p_21,
              );
            } else if (
              (r ||
                (r = o("oz-player/streams/OzSegmentLocator").getSegment(
                  this.$OzMediaStream$p_8,
                  this.$OzMediaStream$p_7,
                  n,
                  e,
                  this.$OzMediaStream$p_8,
                  this.$OzMediaStream$p_9,
                  this.$OzMediaStream$p_1,
                  this.$OzMediaStream$p_35,
                )),
              this.$OzMediaStream$p_8.canPredict())
            ) {
              var l =
                  (this.$OzMediaStream$p_10 &&
                    this.$OzMediaStream$p_10.getSequenceNumber()) ||
                  0,
                s = (r && r.getSequenceNumber()) || 0;
              if (r && this.$OzMediaStream$p_10 && l >= s) {
                var u = o(
                  "oz-player/streams/OzSegmentLocator",
                ).getEndingSequenceNumber(this.$OzMediaStream$p_8);
                return (u || 0) >= l ? this.$OzMediaStream$p_10 : null;
              }
            }
            if (!r && !this.$OzMediaStream$p_61()) {
              var c = this.$OzMediaStream$p_8.getEndingSegment();
              if (c && this.$OzMediaStream$p_8.isEndingSegment(c)) {
                var d = c.getTimeRange().endTime,
                  m = o("oz-player/streams/OzSegmentLocator").getTimeToQuery(
                    this.$OzMediaStream$p_7,
                    e,
                    this.$OzMediaStream$p_9,
                    this.$OzMediaStream$p_1.getBool("enable_seek_race_fix"),
                  );
                m >= d && !this.$OzMediaStream$p_61() && (r = c);
              }
            }
            return r;
          }),
          (a.$OzMediaStream$p_62 = function () {
            return !this.$OzMediaStream$p_15;
          }),
          (a.$OzMediaStream$p_63 = function (t, n) {
            var e,
              a,
              i = (e = n.fetchSingleSegment) != null ? e : !1,
              l = (a = n.preventRepresentationSwitch) != null ? a : !1,
              s = [];
            if (i) s = [t];
            else {
              var u = this.$OzMediaStream$p_28.computeMin(
                this.$OzMediaStream$p_7,
                t,
                this.$OzMediaStream$p_8,
              );
              if (
                ((s = o(
                  "oz-player/strategies/OzStreamLengthStrategy",
                ).getStreamingSegments(
                  this.$OzMediaStream$p_1,
                  u,
                  this.$OzMediaStream$p_8,
                  this.$OzMediaStream$p_7,
                  t,
                )),
                (s = r(
                  "oz-player/networks/OzNetworkManager",
                ).getStreamableSegmentsRange(s)),
                !l)
              ) {
                var c = this.$OzMediaStream$p_59(s);
                if (c) {
                  this.$OzMediaStream$p_55(c);
                  var d = this.$OzMediaStream$p_60(!1);
                  return d
                    ? this.$OzMediaStream$p_63(d, {
                        fetchSingleSegment: !1,
                        preventRepresentationSwitch: !0,
                      })
                    : [];
                }
              }
            }
            return s;
          }),
          (a.$OzMediaStream$p_64 = function () {
            var e = this,
              t = function (n) {
                (n == null || n.remove(),
                  e.$OzMediaStream$p_20 === n &&
                    (e.$OzMediaStream$p_20 = null));
              };
            t(this.$OzMediaStream$p_20);
            var n = null;
            return new (r("oz-player/shims/OzMaybeNativePromise"))(function (
              r,
              o,
            ) {
              ((n = e.getCurrentRepresentation().addUpdateListener(function () {
                (t(n), r());
              })),
                (e.$OzMediaStream$p_20 = n));
            }).catch(function (e) {
              throw (t(n), e);
            });
          }),
          (a.$OzMediaStream$p_58 = function () {
            var t = this,
              n = this.$OzMediaStream$p_6
                ? this.$OzMediaStream$p_6.getSourceBufferState()
                : null;
            if (
              this.$OzMediaStream$p_8.canPredict() &&
              this.$OzMediaStream$p_10 &&
              this.$OzMediaStream$p_8.isEndingSegment(this.$OzMediaStream$p_10)
            ) {
              (this.endStream("pdash_ending_segment_had_error"),
                this.$OzMediaStream$p_18
                  .cloneContext()
                  .getOperationLogger("media_loop_end")
                  .setInitiator("end1")
                  .setRepresentationID(this.$OzMediaStream$p_8.getID())
                  .log());
              return;
            }
            if (
              this.$OzMediaStream$p_8.canPredict() &&
              this.$OzMediaStream$p_9 &&
              this.$OzMediaStream$p_8.isEndingSegment(this.$OzMediaStream$p_9)
            ) {
              (this.endStream("pdash_anchor_segment_is_ending_segment"),
                this.$OzMediaStream$p_18
                  .cloneContext()
                  .getOperationLogger("media_loop_end")
                  .setInitiator("end2")
                  .setRepresentationID(this.$OzMediaStream$p_8.getID())
                  .log());
              return;
            }
            var a = this.$OzMediaStream$p_62(),
              i = this.$OzMediaStream$p_60(a);
            if (
              this.$OzMediaStream$p_8.canPredict() &&
              this.$OzMediaStream$p_11 != null &&
              o(
                "oz-player/manifests/IOzSegment",
              ).isSequenceNumberGreaterOrEqual(i, this.$OzMediaStream$p_11)
            ) {
              this.$OzMediaStream$p_18
                .cloneContext()
                .getOperationLogger("media_loop_end")
                .setInitiator("segment_end")
                .setRepresentationID(this.$OzMediaStream$p_8.getID())
                .log();
              return;
            }
            if (
              (o("oz-player/manifests/IOzSegment").isSequenceNumberEqual(
                i,
                this.$OzMediaStream$p_40,
              )
                ? this.$OzMediaStream$p_41++
                : (this.$OzMediaStream$p_41 = 0),
              (this.$OzMediaStream$p_40 = i),
              this.$OzMediaStream$p_7.isPlaying() &&
                this.$OzMediaStream$p_41 > 0 &&
                this.$OzMediaStream$p_18
                  .cloneContext()
                  .getOperationLogger("get_segment_to_stream_same_segment")
                  .setReason(
                    (i == null ? void 0 : i.getSequenceNumber()) != null
                      ? String(i == null ? void 0 : i.getSequenceNumber())
                      : null,
                  )
                  .setLength(this.$OzMediaStream$p_41)
                  .setRepresentationID(this.$OzMediaStream$p_8.getID())
                  .setSegmentStartTime(
                    i == null ? void 0 : i.getTimeRange().startTime,
                  )
                  .setSegmentEndTime(
                    i == null ? void 0 : i.getTimeRange().endTime,
                  )
                  .log(),
              this.$OzMediaStream$p_33)
            ) {
              var l, s;
              return (
                (this.$OzMediaStream$p_22 = e),
                this.$OzMediaStream$p_18
                  .cloneContext()
                  .getOperationLogger("media_loop_end")
                  .setInitiator("ongoing_stream")
                  .setReason(
                    ((l = this.$OzMediaStream$p_9) == null
                      ? void 0
                      : l.getSequenceNumber()) != null
                      ? String(
                          (s = this.$OzMediaStream$p_9) == null
                            ? void 0
                            : s.getSequenceNumber(),
                        )
                      : null,
                  )
                  .setRepresentationID(this.$OzMediaStream$p_8.getID())
                  .log(),
                null
              );
            }
            if (!i || this.$OzMediaStream$p_33) {
              if (
                this.$OzMediaStream$p_8.canPredict() &&
                this.$OzMediaStream$p_1.getBool("ms_promise_for_null")
              ) {
                var u = this.$OzMediaStream$p_1.getNumber(
                  "ms_promise_for_null_ms",
                );
                return new (r("oz-player/shims/OzMaybeNativePromise"))(
                  function (e, n) {
                    var o = r("oz-player/shims/ozSetTimeoutAcrossTransitions")(
                      function () {
                        (r("oz-player/shims/ozClearTimeout")(o), e());
                      },
                      u || (t.$OzMediaStream$p_8.getMaxGopSec() || 1) * 1e3,
                    );
                  },
                );
              }
              return (
                (this.$OzMediaStream$p_22 = e),
                this.$OzMediaStream$p_33 ||
                  this.$OzMediaStream$p_30.finishTaskIfNoOngoingStream(),
                this.$OzMediaStream$p_64()
              );
            }
            this.$OzMediaStream$p_22 = 0;
            var c = this.$OzMediaStream$p_63(i, { fetchSingleSegment: a });
            if (c.length === 0) {
              var p, _;
              return (
                this.$OzMediaStream$p_18
                  .cloneContext()
                  .getOperationLogger("media_loop_end")
                  .setInitiator("no_stream_segments")
                  .setReason(
                    ((p = this.$OzMediaStream$p_9) == null
                      ? void 0
                      : p.getSequenceNumber()) != null
                      ? String(
                          (_ = this.$OzMediaStream$p_9) == null
                            ? void 0
                            : _.getSequenceNumber(),
                        )
                      : null,
                  )
                  .setRepresentationID(this.$OzMediaStream$p_8.getID())
                  .log(),
                this.$OzMediaStream$p_64()
              );
            }
            this.$OzMediaStream$p_15 = !0;
            var f = c[c.length - 1] || null,
              g = this.$OzMediaStream$p_8,
              h = function () {
                return g.isEndingSegment(f);
              };
            c.length !== 0 || r("oz-player/shims/ozvariant")(0, 23148);
            var y = c[0],
              C = y.getTimeRange().startTime,
              b = f.getTimeRange().endTime,
              v = {
                startTime: C,
                endTime: b,
                tag: { id: this.$OzMediaStream$p_8.getID() },
              },
              S = this.$OzMediaStream$p_45,
              R = function (n) {
                (D.setAppendedBufferMs(Math.round(n.appendedSec * 1e3)),
                  D.log(),
                  t.$OzMediaStream$p_26.handleEvent("append_succeeded"),
                  c.forEach(function (e) {
                    t.emit("SegmentAppended", t.$OzMediaStream$p_65(e, v));
                  }),
                  t.$OzMediaStream$p_45 === S &&
                    h() &&
                    t.endStream("appended_ending_segment"),
                  t.$OzMediaStream$p_66(v, n));
              },
              L = function (n) {
                if (t.$OzMediaStream$p_45 === S) {
                  D.setError(n).log();
                  var e = I || k;
                  (e && e.cancel(), t.$OzMediaStream$p_56(n));
                }
              },
              E = this.$OzMediaStream$p_18.cloneContext();
            (E.setRepresentationID(this.$OzMediaStream$p_8.getID()),
              E.setSegmentStartTime(C).setSegmentEndTime(b));
            var k, I;
            (a
              ? ((k = this.$OzMediaStream$p_12.request({
                  debugName:
                    "OzMediaStream/streamableSegments/" +
                    this.$OzMediaStream$p_48 +
                    "/prefetch",
                  segments: c,
                  pipeThroughRangeStreamProviders: [
                    r(
                      "oz-player/networks/getOzBandwidthEstimatorPipeThroughReporter",
                    )(
                      this.$OzMediaStream$p_21,
                      this.$OzMediaStream$p_12.getBandwidthEstimator(),
                    ),
                  ],
                  loggerProvider: E.cloneContext(),
                  requestOptions: null,
                  mediaStreamType: this.$OzMediaStream$p_48,
                  dataAppendedCallback: R,
                  dataAppendedErrorCallback: L,
                })),
                (this.$OzMediaStream$p_13 = k))
              : ((I = this.$OzMediaStream$p_30.startStreamDeferred({
                  debugName:
                    "OzMediaStream/streamableSegments/" +
                    this.$OzMediaStream$p_48,
                  segments: c,
                  networkManager: this.$OzMediaStream$p_12,
                  sourceBufferState: n,
                  playbackState: this.$OzMediaStream$p_7,
                  segmentsLoggerProvider: E.cloneContext(),
                  mediaStreamType: this.$OzMediaStream$p_48,
                  dataAppendedCallback: R,
                  dataAppendedErrorCallback: L,
                })),
                (this.$OzMediaStream$p_13 = this.$OzMediaStream$p_1.getBool(
                  "enable_seek_race_fix",
                )
                  ? I
                  : k)),
              (this.$OzMediaStream$p_33 = !0),
              (this.$OzMediaStream$p_34 = { endTime: b, startTime: C }));
            var T = this.$OzMediaStream$p_67(y, f, c.length),
              D = E.getOperationLogger("queued_append");
            D.start().setReason(
              this.$OzMediaStream$p_16 &&
                this.$OzMediaStream$p_16.getLastEvaluationReason(),
            );
            var x = function (n, r) {
                t.$OzMediaStream$p_57({
                  data: n,
                  mimeCodecs: r,
                  clearSourceBufferRange: null,
                  dataAppendedCallback: R,
                  dataAppendedErrorCallback: L,
                  loggerProvider: E.cloneContext(),
                  appendTarget: T,
                });
              },
              $;
            I || k || r("oz-player/shims/ozvariant")(0, 23147);
            var P = this.$OzMediaStream$p_8.getMimeCodecs();
            if (I) {
              var N = I;
              (N.genStream()
                .then(function (e) {
                  if (t.$OzMediaStream$p_45 !== S) {
                    N.cancel();
                    return;
                  }
                  x(e, P);
                })
                .catch(function (e) {
                  t.$OzMediaStream$p_45 === S &&
                    t.$OzMediaStream$p_36.emitError(
                      e instanceof Error
                        ? e
                        : o(
                            "oz-player/utils/OzErrorUtils",
                          ).convertPromiseRejectionReasonToOzError(e, {
                            type: "OZ_STREAM",
                            description: "OzMediaStream genStream rejection",
                          }),
                    );
                }),
                ($ = N.getStatusChangePromise()));
            } else k && (x(k.getStream(), P), ($ = k.getStatusChangePromise()));
            $ || r("oz-player/shims/ozvariant")(0, 51928);
            var M = $.then(function (e) {
              if (t.$OzMediaStream$p_45 === S)
                return (t.$OzMediaStream$p_68(e, f), t.$OzMediaStream$p_69());
            }).then(function () {
              t.$OzMediaStream$p_45 === S && (t.$OzMediaStream$p_2 = 0);
            });
            return M.catch(function (e) {
              var n, r;
              if (t.$OzMediaStream$p_45 === S) {
                var a =
                    e instanceof Error
                      ? e
                      : o(
                          "oz-player/utils/OzErrorUtils",
                        ).convertPromiseRejectionReasonToOzError(e, {
                          type: "OZ_NETWORK",
                          description:
                            "OzMediaStream resumeStreaming rejection",
                          extra: {
                            code: d(e),
                            url: (n = m(e)) != null ? n : y.getURI().toString(),
                          },
                        }),
                  i = t.$OzMediaStream$p_9;
                return (
                  t.$OzMediaStream$p_70(f),
                  (r = t.$OzMediaStream$p_43) == null ||
                    r.handleError(g.getID(), a),
                  t.$OzMediaStream$p_71(a, f, i)
                );
              }
            });
          }),
          (a.handleError = function (t) {
            var e = this.$OzMediaStream$p_18.getOperationLogger(
              "media_stream_loop_error",
            );
            return (
              e.setError(t).setResult("failed").log(),
              this.$OzMediaStream$p_1.getNumber(
                "loop_body_handle_error_interval_ms",
              )
            );
          }),
          (a.$OzMediaStream$p_71 = function (t, n, a) {
            var e = this;
            this.$OzMediaStream$p_33 = !1;
            var i = new (r("oz-player/shims/OzDeferred"))(
                r("oz-player/shims/OzMaybeNativePromise"),
              ),
              l = o("oz-player/utils/OzErrorUtils").getNormalizedErrorAndCode(
                t,
              ),
              s = l[0],
              u = l[1],
              c = o("oz-player/utils/OzErrorUtils").getOzErrorWithMIMEType(
                s,
                this.$OzMediaStream$p_21,
              ),
              d = function (l) {
                if (
                  (e.$OzMediaStream$p_2++,
                  e.$OzMediaStream$p_18
                    .getOperationLogger("media_stream")
                    .setInitiator(
                      "fetch_stream_" +
                        (l.behavior != null ? l.behavior : "default"),
                    )
                    .setLength(l.timeoutMs)
                    .setReason("" + c.getDescription())
                    .setError(c)
                    .setCode(u.length > 0 ? Number.parseInt(u, 10) : null)
                    .setType(e.$OzMediaStream$p_21)
                    .log(),
                  l.behavior === "retry_failed_request")
                )
                  e.$OzMediaStream$p_9 = a;
                else if (
                  l.behavior === "recover_failed_request" &&
                  o("oz-player/utils/OzErrorUtils").isOzError(t)
                ) {
                  var n,
                    s = (n = t.getExtra()) == null ? void 0 : n.headers,
                    d = r(
                      "oz-player/shims/OzNetworkDiagnostics",
                    ).getNextValidSegmentId(s);
                  d != null &&
                    (e.$OzMediaStream$p_9 = o(
                      "oz-player/streams/OzSegmentUtils",
                    ).getSegmentForSequenceNumber(e.$OzMediaStream$p_8, d - 1));
                }
                r("oz-player/shims/ozSetTimeoutAcrossTransitions")(function () {
                  return (e.emit("streamErrorRetry", c), i.resolve());
                }, l.timeoutMs);
              };
            this.$OzMediaStream$p_4 !== u
              ? ((this.$OzMediaStream$p_4 = u), (this.$OzMediaStream$p_3 = 1))
              : this.$OzMediaStream$p_3++;
            var m = !0,
              p = function () {
                m = !1;
              },
              _ = {
                consecutiveFailuresForErrorCode: this.$OzMediaStream$p_3,
                endStream: function () {
                  (p(),
                    (e.$OzMediaStream$p_10 = n),
                    (e.$OzMediaStream$p_11 = n),
                    e.endStream("streamError_event_object"),
                    i.resolve());
                },
                error: c,
                isInitialRequest: !1,
                retry: function (t) {
                  var e;
                  (p(),
                    d({
                      timeoutMs:
                        (e = t == null ? void 0 : t.waitMs) != null ? e : 0,
                      behavior: t == null ? void 0 : t.behavior,
                    }));
                },
                retryAttemptCount: this.$OzMediaStream$p_2,
              };
            return (
              this.emit("streamError", _),
              m &&
                (this.$OzMediaStream$p_36.emitError(c),
                (this.$OzMediaStream$p_2 = 0),
                i.resolve()),
              i.getPromise()
            );
          }),
          (a.$OzMediaStream$p_70 = function (t) {
            (this.$OzMediaStream$p_52(),
              (this.$OzMediaStream$p_34 = null),
              (this.$OzMediaStream$p_10 = t),
              this.$OzMediaStream$p_30.finishTaskIfNoOngoingStream());
            var e = this.$OzMediaStream$p_6;
            e && e.cancelOperationAndCleanQueue(this.$OzMediaStream$p_18);
          }),
          (a.$OzMediaStream$p_68 = function (t, n) {
            t === "done" && (this.$OzMediaStream$p_9 = n);
          }),
          (a.$OzMediaStream$p_69 = function () {
            ((this.$OzMediaStream$p_33 = !1),
              (this.$OzMediaStream$p_34 = null));
          }),
          (a.$OzMediaStream$p_57 = function (t) {
            (this.$OzMediaStream$p_19.push(t),
              this.$OzMediaStream$p_6 && this.$OzMediaStream$p_51());
          }),
          (a.$OzMediaStream$p_66 = function (t, n) {
            t != null &&
              (this.$OzMediaStream$p_8.canPredict() &&
              n.startTime_UNSAFE &&
              n.endTime_UNSAFE
                ? this.$OzMediaStream$p_25.add(
                    n.startTime_UNSAFE,
                    n.endTime_UNSAFE,
                    t.tag,
                  )
                : this.$OzMediaStream$p_25.add(t.startTime, t.endTime, t.tag));
          }),
          (a.$OzMediaStream$p_51 = function () {
            var e = this;
            (this.$OzMediaStream$p_19.forEach(function (t) {
              var n = t.appendTarget,
                a = t.clearSourceBufferRange,
                i = t.data,
                l = t.dataAppendedCallback,
                s = t.dataAppendedErrorCallback,
                u = t.loggerProvider,
                c = t.mimeCodecs,
                d = t.preserveToken,
                m =
                  i instanceof Uint8Array || e.$OzMediaStream$p_37 == null
                    ? i
                    : i.pipeThrough(
                        new (r(
                          "oz-player/networks/OzReadableStreamDataReader",
                        ))(
                          e.$OzMediaStream$p_37.bind(e, e.$OzMediaStream$p_8),
                          e.$OzMediaStream$p_1,
                        ),
                      );
              e.$OzMediaStream$p_6 &&
                e.$OzMediaStream$p_6
                  .queueData(m, c, a, u, n, d)
                  .then(function (e) {
                    e && l(e);
                  })
                  .catch(function (e) {
                    s(
                      e instanceof Error
                        ? e
                        : o(
                            "oz-player/utils/OzErrorUtils",
                          ).convertPromiseRejectionReasonToOzError(e, {
                            type: "OZ_STREAM",
                            description: "OzMediaStream appendStream rejection",
                          }),
                    );
                  });
            }),
              (this.$OzMediaStream$p_19 = []));
          }),
          (a.$OzMediaStream$p_72 = function () {
            var e = this.$OzMediaStream$p_6;
            if (!e) return r("oz-player/shims/OzMaybeNativePromise").resolve();
            var t = this.$OzMediaStream$p_7.getCurrentTime(),
              n = [{ fromTime: 0, toTime: t }],
              o = this.$OzMediaStream$p_1.getNumber(
                "clear_buffer_around_playhead_boundary_ms",
              );
            if (o > 0) {
              var a = o / 1e3,
                i = e.getSourceBufferState(),
                l = i.getBufferedRanges(),
                s = l.length >= 1 ? l[l.length - 1].endTime : t,
                u = { fromTime: 0, toTime: Math.max(0, t - a) };
              ((n = [u]), t + a < s && n.push({ fromTime: t + a, toTime: s }));
            }
            return e.clearRangeWithWait(n);
          }),
          (a.$OzMediaStream$p_73 = function (t) {
            return !1;
          }),
          (a.$OzMediaStream$p_56 = function (t) {
            var e = this;
            if (
              o("oz-player/utils/OzErrorUtils").isOzError(t) &&
              t.getType() === "OZ_SOURCE_BUFFER_QUOTA_EXCEEDED"
            ) {
              (this.emit(
                "streamErrorRetry",
                o("oz-player/utils/OzErrorUtils").getOzErrorWithMIMEType(
                  t,
                  this.$OzMediaStream$p_21,
                ),
              ),
                this.$OzMediaStream$p_26.handleEvent("append_quota_exceeded"));
              var n = this.$OzMediaStream$p_72();
              n.then(function () {
                e.restartLoopBody();
              }).catch(function (t) {
                var n = o("oz-player/utils/OzErrorUtils").createOzError({
                  type: "OZ_STREAM_APPEND_QUOTA_EXCEEDED_HANDLER_ERROR",
                  description: "Stream append quota exceeded: " + String(t),
                  extra: {
                    originalError: t,
                    code: r("oz-player/utils/OzCustomErrorCode")
                      .STREAM_APPEND_QUOTA_EXCEEDED_HANDLER_ERROR,
                  },
                });
                e.$OzMediaStream$p_36.emitError(n);
              });
            } else {
              if (
                o("oz-player/utils/OzErrorUtils").isOzError(t) &&
                t.getType() === "OZ_CANCELLED"
              )
                return;
              if (
                o("oz-player/utils/OzErrorUtils").isOzError(t) &&
                t.getType() === "OZ_SOURCE_BUFFER_CHANGE_TYPE"
              )
                this.$OzMediaStream$p_36.emitError(t);
              else if (
                o("oz-player/utils/OzErrorUtils").isOzError(t) &&
                t.getType() === "OZ_SOURCE_BUFFER_CHANGE_TYPE_UNAVAILABLE"
              )
                this.$OzMediaStream$p_36.emitError(t);
              else if (
                o("oz-player/utils/OzErrorUtils").isOzError(t) &&
                t.getType() === "OZ_WEBVTT_CAPTION_PARSE_ERROR"
              ) {
                var a;
                (r("oz-player/shims/ozReportUnexpectedError")(
                  t,
                  "OzMediaStream append error callback: OZ_WEBVTT_CAPTION_PARSE_ERROR branch",
                  "warn",
                ),
                  (a = this.$OzMediaStream$p_49) == null || a.emitError(t));
              } else
                (r("oz-player/shims/ozReportUnexpectedError")(
                  t,
                  "OzMediaStream append error callback",
                  "warn",
                ),
                  this.$OzMediaStream$p_73(t) &&
                    this.$OzMediaStream$p_36.emitError(t));
            }
          }),
          (a.$OzMediaStream$p_67 = function (t, n, r) {
            var e = 0;
            if (this.$OzMediaStream$p_47) return 1 / 0;
            var o = this.$OzMediaStream$p_1.getNumber("appends_per_segment");
            if (o > 0) {
              var a = t.getByteRange(),
                i = n.getByteRange();
              a &&
                i &&
                i.endByte != null &&
                (e = Math.ceil((i.endByte - a.startByte + 1) / (r * o)));
            }
            return (
              e === 0 &&
                (e = this.$OzMediaStream$p_1.getNumber(
                  "append_byte_target_without_range",
                )),
              e
            );
          }),
          (a.getIsAdaptationEnabled = function () {
            return this.$OzMediaStream$p_29;
          }),
          (a.enableAdaptation = function () {
            this.$OzMediaStream$p_29 = !0;
          }),
          (a.disableAdaptation = function () {
            this.$OzMediaStream$p_29 = !1;
          }),
          (a.destroy = function () {
            (this.$OzMediaStream$p_23.stop(),
              this.$OzMediaStream$p_5
                .then(
                  function (e) {
                    e.destroy();
                  },
                  function () {},
                )
                .catch(function (e) {
                  r("oz-player/shims/ozReportUnexpectedError")(
                    e,
                    "OzMediaStream SBM promise then - destroy",
                  );
                }),
              this.$OzMediaStream$p_30.destroy(),
              this.$OzMediaStream$p_17.release(),
              this.$OzMediaStream$p_17.engage(),
              this.removeAllListeners(),
              this.$OzMediaStream$p_20 &&
                (this.$OzMediaStream$p_20.remove(),
                (this.$OzMediaStream$p_20 = null)));
          }),
          (a.getRepresentationIDAtTime = function (t) {
            var e = this.$OzMediaStream$p_25.get(t);
            if (!e) {
              var n = this.$OzMediaStream$p_8.getTimeRanges(),
                r = n[n.length - 1],
                o = 0.001;
              r &&
                t >= r.endTime &&
                t <= this.$OzMediaStream$p_7.getDuration() + o &&
                (e = this.$OzMediaStream$p_25.get(r.endTime - o));
            }
            return e ? e.id : null;
          }),
          (a.endStream = function (t) {
            var e;
            ((e = this.$OzMediaStream$p_14) == null ||
              e.notifyMediaStreamEnded(this, t),
              this.$OzMediaStream$p_74());
          }),
          (a.endStreamIfBufferedToEndTime = function () {
            var e = this.$OzMediaStream$p_8.getTimeRanges();
            if (e.length > 0) {
              var t = e[e.length - 1].endTime;
              if (this.$OzMediaStream$p_6) {
                var n = this.$OzMediaStream$p_6
                  .getSourceBufferState()
                  .getBufferedRanges();
                n.length > 0 &&
                  Math.abs(n[n.length - 1].endTime - t) < s &&
                  this.endStream("buffered_to_end_time");
              }
            }
          }),
          (a.$OzMediaStream$p_65 = function (t, n) {
            var e, r;
            return {
              type:
                this.$OzMediaStream$p_21.indexOf("audio") === 0
                  ? u.AUDIO
                  : this.$OzMediaStream$p_21.indexOf("video") === 0
                    ? u.VIDEO
                    : u.CAPTION,
              segment: t,
              sourceBuffer:
                (e =
                  (r = this.$OzMediaStream$p_6) == null ||
                  (r = r.getDebug()) == null
                    ? void 0
                    : r.SourceBuffer) != null
                  ? e
                  : null,
              timeRange: n,
            };
          }),
          (a.$OzMediaStream$p_52 = function () {
            this.$OzMediaStream$p_9 = null;
          }),
          (a.$OzMediaStream$p_53 = function () {
            var e =
              this.$OzMediaStream$p_32 !== this.$OzMediaStream$p_31
                ? this.$OzMediaStream$p_31
                : null;
            ((this.$OzMediaStream$p_19 =
              e != null
                ? this.$OzMediaStream$p_19.filter(function (t) {
                    return t.preserveToken === e;
                  })
                : []),
              this.$OzMediaStream$p_6 != null &&
                this.$OzMediaStream$p_6.cancelOperationAndCleanQueue(
                  this.$OzMediaStream$p_18,
                  e,
                ));
          }),
          (a.restartLoopBody = function () {
            var e = this.$OzMediaStream$p_1.getBool("enable_seek_race_fix");
            (e && this.$OzMediaStream$p_45++,
              this.$OzMediaStream$p_52(),
              (this.$OzMediaStream$p_33 = !1),
              (this.$OzMediaStream$p_34 = null),
              e && this.$OzMediaStream$p_53(),
              this.$OzMediaStream$p_13 &&
                (this.$OzMediaStream$p_13.cancel(),
                e && (this.$OzMediaStream$p_13 = null)),
              e && this.$OzMediaStream$p_30.resetForSeek(),
              (e || this.$OzMediaStream$p_22 !== 0) &&
                this.$OzMediaStream$p_24 &&
                this.$OzMediaStream$p_24.resolve());
          }),
          (a.$OzMediaStream$p_74 = function () {
            if (this.$OzMediaStream$p_6) {
              var e = this.$OzMediaStream$p_6
                .getSourceBufferState()
                .getBufferedRanges();
              e.length > 0 &&
                (this.$OzMediaStream$p_35 = e[e.length - 1].endTime);
            }
          }),
          (a.$OzMediaStream$p_61 = function () {
            return this.$OzMediaStream$p_35 !== null;
          }),
          (a.$OzMediaStream$p_54 = function (t) {
            this.$OzMediaStream$p_8.getID() === t &&
              this.$OzMediaStream$p_16 != null &&
              this.$OzMediaStream$p_55(
                this.$OzMediaStream$p_16.getBestRepresentation(),
              );
          }),
          (a.setEnableLiveheadCatchup = function (t) {
            this.$OzMediaStream$p_38 = t;
          }),
          (a.clearSourceBufferRange = function (t, n) {
            var e = this.$OzMediaStream$p_6;
            return e
              ? e.clearRangeWithWait([{ fromTime: t, toTime: n }])
              : r("oz-player/shims/OzMaybeNativePromise").resolve();
          }),
          (a.getDebug = function () {
            return {
              SourceBufferManager: this.$OzMediaStream$p_6,
              MediaStreamAbrManager: this.$OzMediaStream$p_16,
            };
          }),
          n
        );
      })(r("oz-player/shims/OzEventEmitter"));
    function d(e) {
      var t = typeof e == "object" && e != null ? e.status : null;
      return t != null && t !== "" ? String(t) : "0";
    }
    function m(e) {
      var t = typeof e == "object" && e != null ? e.url : null;
      return typeof t == "string" ? t : null;
    }
    l.default = c;
  },
  98,
);
