__d(
  "WAWebVoipWebCodecsEncodedFrameWasm",
  ["WAWebVoipMediaEnums", "WAWebVoipVideoCaptureOffThread"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e, t, n, r) {
      var o = e._malloc(n.byteLength);
      try {
        return (e.GROWABLE_HEAP_U8().set(n, o), u(e, t, o, n.byteLength, r));
      } finally {
        e._free(o);
      }
    }
    function u(t, n, r, a, i) {
      if (n === o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.H264)
        return t.onEncodedVideoDataFromJsForStream(
          i.streamId,
          r,
          a,
          i.codedWidth,
          i.codedHeight,
          i.captureTimestampMs,
          i.isKeyFrame,
          i.encodeLatencyMs,
          i.orientation,
        );
      var l = t.onEncodedVideoDataFromJsForStreamWithFormat;
      return l == null
        ? (o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode][stream=",
                "] no format-aware WASM entry point, dropping codec ",
                " frame",
              ])),
            i.streamId,
            n,
          ),
          -1)
        : l(
            i.streamId,
            r,
            a,
            i.codedWidth,
            i.codedHeight,
            i.captureTimestampMs,
            i.isKeyFrame,
            i.encodeLatencyMs,
            i.orientation,
            n,
          );
    }
    l.sendEncodedFrameToWasm = s;
  },
  98,
);
