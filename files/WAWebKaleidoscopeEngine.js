__d(
  "WAWebKaleidoscopeEngine",
  [
    "WAKaleidoscopeClassify",
    "WAKaleidoscopeComponent",
    "WAKaleidoscopeMp4RepairMux",
    "WAKaleidoscopeProvenance",
    "WAKaleidoscopeProvenanceWrite",
    "WAResultOrError",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["memoryBytes"];
    async function s() {
      await o("WAKaleidoscopeComponent").prewarmKaleidoscopeComponent();
    }
    async function u(t) {
      var n = t.input,
        r = t.mediaType,
        a = t.rawMimeType,
        i = t.strictValidation,
        l = await o("WAKaleidoscopeComponent").componentClassifyByMediaType(
          n,
          r,
          a,
          i,
        );
      if (l.success) {
        var s = l.value,
          u = s.memoryBytes,
          c = babelHelpers.objectWithoutPropertiesLoose(s, e);
        return o("WAResultOrError").makeResult(
          babelHelpers.extends({}, c, {
            engine: "component",
            componentMemoryBytes: u,
          }),
        );
      }
      var d = await o("WAKaleidoscopeClassify").kaleidoscopeClassifyByMediaType(
        n,
        r,
        a,
        i,
      );
      return d.success
        ? o("WAResultOrError").makeResult(
            babelHelpers.extends({}, d.value, {
              engine: "kscli",
              componentFailover: l.error,
            }),
          )
        : d;
    }
    async function c(e) {
      var t = await o("WAKaleidoscopeComponent").componentMp4RepairMux(e);
      return t.success
        ? t.value
        : await o("WAKaleidoscopeMp4RepairMux").mp4RepairMux({ input: e });
    }
    async function d(e) {
      var t = e.allowlists,
        n = e.hints,
        r = e.input,
        a = e.logProvenanceDetails,
        i = e.qpl,
        l = await o("WAKaleidoscopeComponent").componentDetectAiProvenance(
          r,
          i,
          n != null ? n : [],
          t,
        );
      if (l.success) return l.value;
      var s = l.error === "input-over-limit" ? i : m(i);
      return await o("WAKaleidoscopeProvenance").detectAiProvenanceFromBytes(
        r,
        s,
        n,
        t,
        { logProvenanceDetails: a },
      );
    }
    function m(e) {
      return e == null
        ? null
        : {
            addPoint: function (n, r) {
              n !== "extraction_start" && e.addPoint(n, r);
            },
            addAnnotations: function (n) {
              e.addAnnotations(n);
            },
          };
    }
    async function p(e) {
      var t = e.fields,
        n = e.hints,
        r = e.input,
        a = e.logProvenanceDetails,
        i = await o("WAKaleidoscopeComponent").componentProvenanceWrite({
          fields: t,
          hints: n,
          input: r,
          logProvenanceDetails: a,
        });
      return i.success
        ? i.value
        : await o("WAKaleidoscopeProvenanceWrite").provenanceWrite({
            fields: t,
            hints: n,
            input: r,
            logProvenanceDetails: a,
          });
    }
    ((l.prewarmKaleidoscope = s),
      (l.classifyWithKaleidoscope = u),
      (l.mp4RepairMuxWithKaleidoscope = c),
      (l.detectAiProvenanceWithKaleidoscope = d),
      (l.writeProvenanceWithKaleidoscope = p));
  },
  98,
);
