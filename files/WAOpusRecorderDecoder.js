__d(
  "WAOpusRecorderDecoder",
  ["WAOpusRecorderLibopus", "WAOpusRecorderResampler", "err"],
  function (t, n, r, o, a, i, l) {
    var e = 2,
      s = function (t) {
        var e, n, r, o;
        ((this.bufferLength = (e = t.bufferLength) != null ? e : 4096),
          (this.decoderSampleRate =
            (n = t.decoderSampleRate) != null ? n : 48e3),
          (this.outputBufferSampleRate =
            (r = t.outputBufferSampleRate) != null ? r : 48e3),
          (this.outputBuffers = []),
          (this.maxOutputFrames = (o = t.maxOutputFrames) != null ? o : 1 / 0),
          (this.outputFrameCount = 0),
          (this._sawHeader = !1));
      };
    ((s.prototype.decode = function (t) {
      var n = new DataView(t.buffer);
      this.getPageBoundaries(n).map(function (o) {
        if (!(this.outputFrameCount >= this.maxOutputFrames)) {
          var a = n.getUint8(o + 5, !0),
            i = n.getUint32(o + 18, !0);
          if (!this._sawHeader && a & 2) {
            if (
              ((this._sawHeader = !0),
              (this.numberOfChannels = n.getUint8(o + 37, !0)),
              this.numberOfChannels < 1 || this.numberOfChannels > e)
            )
              throw r("err")(
                "unsupported channel count " + this.numberOfChannels,
              );
            this.init();
          }
          if (i > 1)
            for (
              var l = n.getUint8(o + 26, !0), s = o + 27 + l, u = 0;
              u < l && this.outputFrameCount < this.maxOutputFrames;
              u++
            ) {
              var c = n.getUint8(o + 27 + u, !0);
              if (
                (this.decoderBuffer.set(
                  t.subarray(s, (s += c)),
                  this.decoderBufferIndex,
                ),
                (this.decoderBufferIndex += c),
                c < 255)
              ) {
                var d = r("WAOpusRecorderLibopus")._opus_decode_float(
                  this.decoder,
                  this.decoderBufferPointer,
                  this.decoderBufferIndex,
                  this.decoderOutputPointer,
                  this.decoderOutputMaxLength,
                  0,
                );
                (this.sendToOutputBuffers(
                  this.decoderOutputBuffer.subarray(
                    0,
                    d * this.numberOfChannels,
                  ),
                ),
                  (this.decoderBufferIndex = 0));
              }
            }
        }
      }, this);
    }),
      (s.prototype.deinterleave = function (e) {
        for (var t = [], n = 0, r = 0; r < this.numberOfChannels; r++)
          t.push(new Float32Array(e.length / this.numberOfChannels));
        for (var o = 0; o < e.length; o++) {
          var a = o % this.numberOfChannels;
          ((t[a][n] = e[o]), (n += a === t.length - 1 ? 1 : 0));
        }
        return t;
      }),
      (s.prototype.getPageBoundaries = function (e) {
        for (var t = [], n = 0; n < e.byteLength - 32; n++)
          e.getUint32(n, !0) === 1399285583 && t.push(n);
        return t;
      }),
      (s.prototype.init = function () {
        (this.resetOutputBuffers(),
          this.initCodec(),
          (this.resampler = new (r("WAOpusRecorderResampler"))({
            resampledRate: this.outputBufferSampleRate,
            originalSampleRate: this.decoderSampleRate,
            numberOfChannels: this.numberOfChannels,
          })),
          this.numberOfChannels === 1 &&
            (this.deinterleave = function (e) {
              return [e];
            }));
      }),
      (s.prototype.initCodec = function () {
        var e;
        ((this.decoder = (e = r("WAOpusRecorderLibopus"))._opus_decoder_create(
          this.decoderSampleRate,
          this.numberOfChannels,
          e.allocate(4, "i32", e.ALLOC_STACK),
        )),
          (this.decoderBufferMaxLength = 4e3),
          (this.decoderBufferPointer = e._malloc(this.decoderBufferMaxLength)),
          (this.decoderBuffer = e.HEAPU8.subarray(
            this.decoderBufferPointer,
            this.decoderBufferPointer + this.decoderBufferMaxLength,
          )),
          (this.decoderBufferIndex = 0),
          (this.decoderOutputMaxLength =
            (this.decoderSampleRate * this.numberOfChannels * 120) / 1e3),
          (this.decoderOutputPointer = e._malloc(
            this.decoderOutputMaxLength * 4,
          )),
          (this.decoderOutputBuffer = e.HEAPF32.subarray(
            this.decoderOutputPointer >> 2,
            (this.decoderOutputPointer >> 2) + this.decoderOutputMaxLength,
          )));
      }),
      (s.prototype.resetOutputBuffers = function () {
        ((this.outputBuffers = []),
          (this.outputBufferArrayBuffers = []),
          (this.outputBufferIndex = 0));
        for (var e = 0; e < this.numberOfChannels; e++)
          (this.outputBuffers.push(new Float32Array(this.bufferLength)),
            this.outputBufferArrayBuffers.push(this.outputBuffers[e].buffer));
      }),
      (s.prototype.sendLastBuffer = function () {
        (this.resampler != null &&
          this.sendToOutputBuffers(
            new Float32Array(
              (this.bufferLength - this.outputBufferIndex) *
                this.numberOfChannels,
            ),
          ),
          postMessage(null),
          close());
      }),
      (s.prototype.sendToOutputBuffers = function (e) {
        for (var t = this.deinterleave(e), n = 0, r = 0; r < t.length; r++)
          t[r] = this.resampler.resample(t[r], r);
        for (; n < t[0].length; ) {
          for (
            var o = Math.min(
                t[0].length - n,
                this.bufferLength - this.outputBufferIndex,
              ),
              a = 0;
            a < t.length;
            a++
          )
            this.outputBuffers[a].set(
              t[a].subarray(n, n + o),
              this.outputBufferIndex,
            );
          ((this.outputBufferIndex += o),
            (this.outputFrameCount += o),
            (n += o),
            this.outputBufferIndex === this.bufferLength &&
              (postMessage(this.outputBuffers, this.outputBufferArrayBuffers),
              this.resetOutputBuffers()));
        }
      }));
    var u,
      c = {
        init: function (t) {
          u = new s(t);
        },
        decode: function (t) {
          u && u.decode(t);
        },
        done: function () {
          u && u.sendLastBuffer();
        },
      };
    l.default = c;
  },
  98,
);
