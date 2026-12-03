__d(
  "WAWebBizAiSmartComposerUpiQrCard",
  ["fbt", "WAWeb-qrcode"],
  function (t, n, r, o, a, i, l, s) {
    var e = "share_upi_qr.png",
      u = "upi://pay",
      c = "01",
      d = 2,
      m = 360,
      p = 16,
      _ = 24,
      f = 24,
      g = 28,
      h = 4,
      y = p + h + g,
      C = m - 2 * (p + _),
      b = y + g + 20,
      v = 18,
      S = 24,
      R = 4,
      L = 24,
      E = 13,
      k = 18,
      I = 2,
      T = 184,
      D = 20,
      x = 15,
      $ = 20,
      P = "\u2026",
      N = {
        avatar: "#EAEDEE",
        avatarText: "#5B6368",
        background: "#000000",
        card: "#FFFFFF",
        name: "#0A1014",
        scanText: "#5B6368",
        upiId: "#1B8755",
      };
    function M(e, t) {
      var n = t != null && t !== "" ? ["pn=" + A(t)] : [];
      return (n.push("mode=" + c, "pa=" + A(e)), u + "?" + n.join("&"));
    }
    async function w(t, n) {
      var r = F(M(t, n)),
        o = document.createElement("canvas"),
        a = o.getContext("2d");
      if (r == null || a == null) return null;
      var i = j();
      a.font = K(400, E, i);
      var l = O(U(a, X(), C));
      ((o.width = m * d),
        (o.height = l.height * d),
        a.scale(d, d),
        B(a, l),
        (a.textAlign = "center"),
        W(a, n, i),
        q(a, l, t, n, i),
        a.drawImage(r, (m - T) / 2, l.qrTop, T, T));
      var s = await Q(o);
      return s == null ? null : new File([s], e, { type: "image/png" });
    }
    function A(e) {
      return encodeURIComponent(e).replace(/%40/g, "@");
    }
    function F(e) {
      var t = document.createElement("div"),
        n = new (r("WAWeb-qrcode"))(t, {
          correctLevel: r("WAWeb-qrcode").CorrectLevel.M,
          height: T * d,
          text: "",
          width: T * d,
        });
      n.makeCode(e);
      var o = t.querySelector("canvas");
      return o instanceof HTMLCanvasElement ? o : null;
    }
    function O(e) {
      var t = b + S + R,
        n = t + e.length * k + D,
        r = n + T + D,
        o = r + $ + 2 * _;
      return {
        cardBottom: o,
        height: o + p,
        qrTop: n,
        scanLines: e,
        scanTop: t,
        upiIdTop: r,
      };
    }
    function B(e, t) {
      ((e.fillStyle = N.background),
        e.fillRect(0, 0, m, t.height),
        (e.fillStyle = N.card),
        H(e, p, y, m - 2 * p, t.cardBottom - y));
    }
    function W(e, t, n) {
      ((e.fillStyle = N.card),
        G(e, m / 2, y, g + h),
        (e.fillStyle = N.avatar),
        G(e, m / 2, y, g));
      var r = z(t);
      r != null &&
        ((e.fillStyle = N.avatarText),
        (e.font = K(500, L, n)),
        (e.textBaseline = "middle"),
        e.fillText(r, m / 2, y));
    }
    function q(e, t, n, r, o) {
      ((e.textBaseline = "top"),
        r != null &&
          r !== "" &&
          ((e.fillStyle = N.name),
          (e.font = K(500, v, o)),
          e.fillText(V(e, r, C), m / 2, b)),
        (e.fillStyle = N.scanText),
        (e.font = K(400, E, o)),
        t.scanLines.forEach(function (n, r) {
          e.fillText(n, m / 2, t.scanTop + r * k);
        }),
        (e.fillStyle = N.upiId),
        (e.font = K(500, x, o)),
        e.fillText(V(e, Y(n), C), m / 2, t.upiIdTop));
    }
    function U(e, t, n) {
      var r = t.includes(" ") ? " " : "",
        o = [],
        a = "";
      for (var i of r === "" ? Array.from(t) : t.split(" ")) {
        var l = a === "" ? i : "" + a + r + i;
        a !== "" && e.measureText(l).width > n ? (o.push(a), (a = i)) : (a = l);
      }
      o.push(a);
      var s = []
        .concat(o.slice(0, I - 1), [o.slice(I - 1).join(r)])
        .filter(function (e) {
          return e !== "";
        });
      return s.map(function (t) {
        return V(e, t, n);
      });
    }
    function V(e, t, n) {
      if (e.measureText(t).width <= n) return t;
      for (
        var r = Array.from(t);
        r.length > 0 && e.measureText("" + r.join("") + P).width > n;
      )
        r.pop();
      return "" + r.join("") + P;
    }
    function H(e, t, n, r, o) {
      (e.beginPath(),
        e.moveTo(t + f, n),
        e.arcTo(t + r, n, t + r, n + o, f),
        e.arcTo(t + r, n + o, t, n + o, f),
        e.arcTo(t, n + o, t, n, f),
        e.arcTo(t, n, t + r, n, f),
        e.closePath(),
        e.fill());
    }
    function G(e, t, n, r) {
      (e.beginPath(), e.arc(t, n, r, 0, 2 * Math.PI), e.fill());
    }
    function z(e) {
      var t,
        n = Array.from((t = e == null ? void 0 : e.trim()) != null ? t : "");
      return n.length > 0 ? n[0].toLocaleUpperCase() : null;
    }
    function j() {
      var e = document,
        t = e.body;
      return t != null ? window.getComputedStyle(t).fontFamily : "sans-serif";
    }
    function K(e, t, n) {
      return e + " " + t + "px " + n;
    }
    function Q(e) {
      return new Promise(function (t) {
        e.toBlob(t, "image/png");
      });
    }
    function X() {
      return s._(/*BTDS*/ "").toString();
    }
    function Y(e) {
      return s._(/*BTDS*/ "", [s._param("UPI ID", e)]).toString();
    }
    ((l.buildUpiPayUrl = M), (l.renderUpiQrCardFile = w));
  },
  226,
);
