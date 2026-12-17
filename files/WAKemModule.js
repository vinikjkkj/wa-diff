__d(
  "WAKemModule",
  ["err", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("WAGetLiboqsWasm").__setRef("WAKemModule"),
      s = 1568,
      u = 3168,
      c = 1568,
      d = 32,
      m = 64,
      p = "ML-KEM-1024",
      _ = 0,
      f = null,
      g = 0,
      h = null;
    function y() {
      if (f == null) throw r("err")("KEM: WASM module not initialized");
      return f;
    }
    function C() {
      return f != null && g !== 0
        ? Promise.resolve()
        : (h != null ||
            (h = b().catch(function (e) {
              throw ((f = null), (g = 0), (h = null), e);
            })),
          h);
    }
    async function b() {
      var t = await e.load(),
        n = t.loadLiboqsWasm,
        o = await n();
      f = o;
      var a = 0;
      try {
        if (((a = N(p)), (g = o._create_kem(a)), g === 0))
          throw r("err")("KEM: Failed to create ML-KEM-1024 instance");
      } finally {
        a !== 0 && o._free(a);
      }
    }
    function v() {
      return R(null);
    }
    async function S(e) {
      if (e.length !== m)
        throw r("err")(
          "KEM: invalid seed length " + e.length + ", " + ("expected " + m),
        );
      return await R(e);
    }
    async function R(e) {
      await C();
      var t = y(),
        n = 0,
        o = 0,
        a = 0;
      try {
        ((n = e == null ? 0 : P(e)), (o = $(s)), (a = $(u)));
        var i = e == null ? t._keypair(g, o, a) : t._keypair_derand(g, o, a, n);
        if (i !== _)
          throw r("err")("KEM: keypair generation failed with code " + i);
        return { publicKey: w(o, s), secretKey: w(a, u) };
      } finally {
        (M(t, n, m), o !== 0 && t._free(o), M(t, a, u));
      }
    }
    async function L(e) {
      await C();
      var t = y();
      if (e.length !== s)
        throw r("err")(
          "KEM: invalid public key length " +
            e.length +
            ", " +
            ("expected " + s),
        );
      var n = 0,
        o = 0,
        a = 0;
      try {
        ((n = P(e)), (o = $(c)), (a = $(d)));
        var i = t._encaps(g, o, a, n);
        if (i !== _) throw r("err")("KEM: encapsulation failed with code " + i);
        return { ciphertext: w(o, c), sharedSecret: w(a, d) };
      } finally {
        (n !== 0 && t._free(n), o !== 0 && t._free(o), M(t, a, d));
      }
    }
    async function E(e, t) {
      await C();
      var n = y();
      if (e.length !== c)
        throw r("err")(
          "KEM: invalid ciphertext length " +
            e.length +
            ", " +
            ("expected " + c),
        );
      if (t.length !== u)
        throw r("err")(
          "KEM: invalid secret key length " +
            t.length +
            ", " +
            ("expected " + u),
        );
      var o = 0,
        a = 0,
        i = 0;
      try {
        ((o = P(e)), (a = P(t)), (i = $(d)));
        var l = n._decaps(g, i, o, a);
        if (l !== _) throw r("err")("KEM: decapsulation failed with code " + l);
        return w(i, d);
      } finally {
        (o !== 0 && n._free(o), M(n, a, u), M(n, i, d));
      }
    }
    var k = s,
      I = u,
      T = c,
      D = d,
      x = m;
    function $(e) {
      var t = y()._malloc(e);
      if (t === 0) throw r("err")("KEM: WASM _malloc failed (out of memory)");
      return t;
    }
    function P(e) {
      var t = y(),
        n = e.length,
        r = $(n);
      try {
        return (t.HEAPU8.set(e, r), r);
      } catch (e) {
        throw (M(t, r, n), e);
      }
    }
    function N(e) {
      var t = new TextEncoder(),
        n = t.encode(e + "\0");
      return P(new Uint8Array(n));
    }
    function M(e, t, n) {
      t !== 0 && (e.HEAPU8.fill(0, t, t + n), e._free(t));
    }
    function w(e, t) {
      var n = y(),
        r = new Uint8Array(t);
      return (r.set(n.HEAPU8.subarray(e, e + t)), r);
    }
    ((l.generateKeyPair = v),
      (l.generateKeyPairFromSeed = S),
      (l.encapsulate = L),
      (l.decapsulate = E),
      (l.KYBER_PUBLIC_KEY_BYTES = k),
      (l.KYBER_SECRET_KEY_BYTES = I),
      (l.KYBER_CIPHERTEXT_BYTES = T),
      (l.KYBER_SHARED_SECRET_BYTES = D),
      (l.KYBER_KEYPAIR_SEED_BYTES = x));
  },
  98,
);
