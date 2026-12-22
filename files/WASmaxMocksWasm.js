__d(
  "WASmaxMocksWasm",
  [],
  function (t, n, r, o, a, i) {
    var e = (function (e) {
      var t =
        (e = globalThis.document) == null || (e = e.currentScript) == null
          ? void 0
          : e.src;
      return async function (e) {
        e === void 0 && (e = {});
        var n,
          r = e,
          o = !0,
          a = !1,
          i = "./this.program",
          l = "";
        function s(e) {
          return l + e;
        }
        var u, c;
        try {
          l = new URL(".", t).href;
        } catch (e) {}
        u = async function (t) {
          var e = await fetch(t, { credentials: "same-origin" });
          if (e.ok) return e.arrayBuffer();
          throw new Error(e.status + " : " + e.url);
        };
        var d = console.log.bind(console),
          m = console.error.bind(console),
          p,
          _ = !1,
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
          E = !1;
        function k() {
          var e = sr.buffer;
          ((h = new Int8Array(e)),
            (C = new Int16Array(e)),
            (r.HEAPU8 = y = new Uint8Array(e)),
            (b = new Uint16Array(e)),
            (v = new Int32Array(e)),
            (S = new Uint32Array(e)),
            (R = new Float32Array(e)),
            (L = new Float64Array(e)));
        }
        function I() {}
        function T() {
          ((E = !0),
            !r.noFSInit && !Ee.initialized && Ee.init(),
            ue.init(),
            pr.t(),
            (Ee.ignorePermissions = !1));
        }
        function D() {}
        function x(e) {
          ((e = "Aborted(" + e + ")"),
            m(e),
            (_ = !0),
            (e += ". Build with -sASSERTIONS for more info."));
          var t = new WebAssembly.RuntimeError(e);
          throw (g == null || g(t), t);
        }
        var $;
        function P() {
          return s("smax_mocks_wasm.wasm");
        }
        function N(e) {
          if (c) return c(e);
          throw "both async and sync fetching of the wasm failed";
        }
        async function M(e) {
          if (!p)
            try {
              var t = await u(e);
              return new Uint8Array(t);
            } catch (e) {}
          return N(e);
        }
        async function w(e, t) {
          try {
            var n = await M(e),
              r = await WebAssembly.instantiate(n, t);
            return r;
          } catch (e) {
            (m("failed to asynchronously prepare wasm: " + e), x(e));
          }
        }
        async function A(e, t, n) {
          if (!e)
            try {
              var r = fetch(t, { credentials: "same-origin" }),
                o = await WebAssembly.instantiateStreaming(r, n);
              return o;
            } catch (e) {
              (m("wasm streaming compile failed: " + e),
                m("falling back to ArrayBuffer instantiation"));
            }
          return w(t, n);
        }
        function F() {
          var e = { a: dr };
          return e;
        }
        async function O() {
          function e(e, t) {
            return ((pr = e.exports), cr(pr), k(), pr);
          }
          function t(t) {
            return e(t.instance);
          }
          var n = F();
          if (r.instantiateWasm)
            return new Promise(function (t, o) {
              r.instantiateWasm(n, function (n, r) {
                t(e(n, r));
              });
            });
          $ != null || ($ = P());
          var o = await A(p, $, n),
            a = t(o);
          return a;
        }
        var B,
          W,
          q = function (t) {
            "use strict";
            ((this.name = "ExitStatus"),
              (this.message = "Program terminated with exit(" + t + ")"),
              (this.status = t));
          };
        function U(e, t) {
          switch (
            (t === void 0 && (t = "i8"), t.endsWith("*") && (t = "*"), t)
          ) {
            case "i1":
              return h[e];
            case "i8":
              return h[e];
            case "i16":
              return C[e >> 1];
            case "i32":
              return v[e >> 2];
            case "i64":
              x("to do getValue(i64) use WASM_BIGINT");
            case "float":
              return R[e >> 2];
            case "double":
              return L[e >> 3];
            case "*":
              return S[e >> 2];
            default:
              x("invalid type for getValue: " + t);
          }
        }
        function V(e, t, n) {
          switch (
            (n === void 0 && (n = "i8"), n.endsWith("*") && (n = "*"), n)
          ) {
            case "i1":
              h[e] = t;
              break;
            case "i8":
              h[e] = t;
              break;
            case "i16":
              C[e >> 1] = t;
              break;
            case "i32":
              v[e >> 2] = t;
              break;
            case "i64":
              x("to do setValue(i64) use WASM_BIGINT");
            case "float":
              R[e >> 2] = t;
              break;
            case "double":
              L[e >> 3] = t;
              break;
            case "*":
              S[e >> 2] = t;
              break;
            default:
              x("invalid type for setValue: " + n);
          }
        }
        var H = function (t) {
            return Kn(t);
          },
          G = function () {
            return Xn();
          },
          z = globalThis.TextDecoder && new TextDecoder(),
          j = function (t, n, r, o) {
            var e = n + r;
            if (o) return e;
            for (; t[n] && !(n >= e); ) ++n;
            return n;
          },
          K = function (t, n, r, o) {
            n === void 0 && (n = 0);
            var e = j(t, n, r, o);
            if (e - n > 16 && t.buffer && z) return z.decode(t.subarray(n, e));
            for (var a = ""; n < e; ) {
              var i = t[n++];
              if (!(i & 128)) {
                a += String.fromCharCode(i);
                continue;
              }
              var l = t[n++] & 63;
              if ((i & 224) == 192) {
                a += String.fromCharCode(((i & 31) << 6) | l);
                continue;
              }
              var s = t[n++] & 63;
              if (
                ((i & 240) == 224
                  ? (i = ((i & 15) << 12) | (l << 6) | s)
                  : (i =
                      ((i & 7) << 18) | (l << 12) | (s << 6) | (t[n++] & 63)),
                i < 65536)
              )
                a += String.fromCharCode(i);
              else {
                var u = i - 65536;
                a += String.fromCharCode(55296 | (u >> 10), 56320 | (u & 1023));
              }
            }
            return a;
          },
          Q = function (t, n, r) {
            return t ? K(y, t, n, r) : "";
          },
          X = function (t, n, r, o) {
            return x(
              "Assertion failed: " +
                Q(t) +
                ", at: " +
                [
                  n ? Q(n) : "unknown filename",
                  r,
                  o ? Q(o) : "unknown function",
                ],
            );
          },
          Y = (function () {
            "use strict";
            function e(e) {
              ((this.excPtr = e), (this.ptr = e - 24));
            }
            var t = e.prototype;
            return (
              (t.set_type = function (t) {
                S[(this.ptr + 4) >> 2] = t;
              }),
              (t.get_type = function () {
                return S[(this.ptr + 4) >> 2];
              }),
              (t.set_destructor = function (t) {
                S[(this.ptr + 8) >> 2] = t;
              }),
              (t.get_destructor = function () {
                return S[(this.ptr + 8) >> 2];
              }),
              (t.set_caught = function (t) {
                ((t = t ? 1 : 0), (h[this.ptr + 12] = t));
              }),
              (t.get_caught = function () {
                return h[this.ptr + 12] != 0;
              }),
              (t.set_rethrown = function (t) {
                ((t = t ? 1 : 0), (h[this.ptr + 13] = t));
              }),
              (t.get_rethrown = function () {
                return h[this.ptr + 13] != 0;
              }),
              (t.init = function (t, n) {
                (this.set_adjusted_ptr(0),
                  this.set_type(t),
                  this.set_destructor(n));
              }),
              (t.set_adjusted_ptr = function (t) {
                S[(this.ptr + 16) >> 2] = t;
              }),
              (t.get_adjusted_ptr = function () {
                return S[(this.ptr + 16) >> 2];
              }),
              e
            );
          })(),
          J = function () {
            var e = v[+ke.varargs >> 2];
            return ((ke.varargs += 4), e);
          },
          Z = J,
          ee = {
            isAbs: function (t) {
              return t.charAt(0) === "/";
            },
            splitPath: function (t) {
              var e =
                /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
              return e.exec(t).slice(1);
            },
            normalizeArray: function (t, n) {
              for (var e = 0, r = t.length - 1; r >= 0; r--) {
                var o = t[r];
                o === "."
                  ? t.splice(r, 1)
                  : o === ".."
                    ? (t.splice(r, 1), e++)
                    : e && (t.splice(r, 1), e--);
              }
              if (n) for (; e; e--) t.unshift("..");
              return t;
            },
            normalize: function (t) {
              var e = ee.isAbs(t),
                n = t.slice(-1) === "/";
              return (
                (t = ee
                  .normalizeArray(
                    t.split("/").filter(function (e) {
                      return !!e;
                    }),
                    !e,
                  )
                  .join("/")),
                !t && !e && (t = "."),
                t && n && (t += "/"),
                (e ? "/" : "") + t
              );
            },
            dirname: function (t) {
              var e = ee.splitPath(t),
                n = e[0],
                r = e[1];
              return !n && !r ? "." : (r && (r = r.slice(0, -1)), n + r);
            },
            basename: function (t) {
              return t && t.match(/([^\/]+|\/)\/*$/)[1];
            },
            join: function () {
              for (
                var e = arguments.length, t = new Array(e), n = 0;
                n < e;
                n++
              )
                t[n] = arguments[n];
              return ee.normalize(t.join("/"));
            },
            join2: function (t, n) {
              return ee.normalize(t + "/" + n);
            },
          },
          te = function () {
            return function (e) {
              return crypto.getRandomValues(e);
            };
          },
          ne = function (t) {
            (ne = te())(t);
          },
          re = {
            resolve: function () {
              for (
                var e = "", t = !1, n = arguments.length - 1;
                n >= -1 && !t;
                n--
              ) {
                var r =
                  n >= 0
                    ? n < 0 || arguments.length <= n
                      ? void 0
                      : arguments[n]
                    : Ee.cwd();
                if (typeof r != "string")
                  throw new TypeError(
                    "Arguments to path.resolve must be strings",
                  );
                if (!r) return "";
                ((e = r + "/" + e), (t = ee.isAbs(r)));
              }
              return (
                (e = ee
                  .normalizeArray(
                    e.split("/").filter(function (e) {
                      return !!e;
                    }),
                    !t,
                  )
                  .join("/")),
                (t ? "/" : "") + e || "."
              );
            },
            relative: function (t, n) {
              ((t = re.resolve(t).slice(1)), (n = re.resolve(n).slice(1)));
              function e(e) {
                for (var t = 0; t < e.length && e[t] === ""; t++);
                for (var n = e.length - 1; n >= 0 && e[n] === ""; n--);
                return t > n ? [] : e.slice(t, n - t + 1);
              }
              for (
                var r = e(t.split("/")),
                  o = e(n.split("/")),
                  a = Math.min(r.length, o.length),
                  i = a,
                  l = 0;
                l < a;
                l++
              )
                if (r[l] !== o[l]) {
                  i = l;
                  break;
                }
              for (var s = [], l = i; l < r.length; l++) s.push("..");
              return ((s = s.concat(o.slice(i))), s.join("/"));
            },
          },
          oe = [],
          ae = function (t) {
            for (var e = 0, n = 0; n < t.length; ++n) {
              var r = t.charCodeAt(n);
              r <= 127
                ? e++
                : r <= 2047
                  ? (e += 2)
                  : r >= 55296 && r <= 57343
                    ? ((e += 4), ++n)
                    : (e += 3);
            }
            return e;
          },
          ie = function (t, n, r, o) {
            if (!(o > 0)) return 0;
            for (var e = r, a = r + o - 1, i = 0; i < t.length; ++i) {
              var l = t.codePointAt(i);
              if (l <= 127) {
                if (r >= a) break;
                n[r++] = l;
              } else if (l <= 2047) {
                if (r + 1 >= a) break;
                ((n[r++] = 192 | (l >> 6)), (n[r++] = 128 | (l & 63)));
              } else if (l <= 65535) {
                if (r + 2 >= a) break;
                ((n[r++] = 224 | (l >> 12)),
                  (n[r++] = 128 | ((l >> 6) & 63)),
                  (n[r++] = 128 | (l & 63)));
              } else {
                if (r + 3 >= a) break;
                ((n[r++] = 240 | (l >> 18)),
                  (n[r++] = 128 | ((l >> 12) & 63)),
                  (n[r++] = 128 | ((l >> 6) & 63)),
                  (n[r++] = 128 | (l & 63)),
                  i++);
              }
            }
            return ((n[r] = 0), r - e);
          },
          le = function (t, n, r) {
            var e = r > 0 ? r : ae(t) + 1,
              o = new Array(e),
              a = ie(t, o, 0, o.length);
            return (n && (o.length = a), o);
          },
          se = function () {
            if (!oe.length) {
              var e,
                t = null;
              if (
                ((e = globalThis.window) != null &&
                  e.prompt &&
                  ((t = window.prompt("Input: ")),
                  t !== null &&
                    (t += `
`)),
                !t)
              )
                return null;
              oe = le(t, !0);
            }
            return oe.shift();
          },
          ue = {
            ttys: [],
            init: function () {},
            shutdown: function () {},
            register: function (t, n) {
              ((ue.ttys[t] = { input: [], output: [], ops: n }),
                Ee.registerDevice(t, ue.stream_ops));
            },
            stream_ops: {
              open: function (t) {
                var e = ue.ttys[t.node.rdev];
                if (!e) throw new Ee.ErrnoError(43);
                ((t.tty = e), (t.seekable = !1));
              },
              close: function (t) {
                t.tty.ops.fsync(t.tty);
              },
              fsync: function (t) {
                t.tty.ops.fsync(t.tty);
              },
              read: function (t, n, r, o, a) {
                if (!t.tty || !t.tty.ops.get_char) throw new Ee.ErrnoError(60);
                for (var e = 0, i = 0; i < o; i++) {
                  var l;
                  try {
                    l = t.tty.ops.get_char(t.tty);
                  } catch (e) {
                    throw new Ee.ErrnoError(29);
                  }
                  if (l === void 0 && e === 0) throw new Ee.ErrnoError(6);
                  if (l == null) break;
                  (e++, (n[r + i] = l));
                }
                return (e && (t.node.atime = Date.now()), e);
              },
              write: function (t, n, r, o, a) {
                if (!t.tty || !t.tty.ops.put_char) throw new Ee.ErrnoError(60);
                try {
                  for (var e = 0; e < o; e++)
                    t.tty.ops.put_char(t.tty, n[r + e]);
                } catch (e) {
                  throw new Ee.ErrnoError(29);
                }
                return (o && (t.node.mtime = t.node.ctime = Date.now()), e);
              },
            },
            default_tty_ops: {
              get_char: function (t) {
                return se();
              },
              put_char: function (t, n) {
                n === null || n === 10
                  ? (d(K(t.output)), (t.output = []))
                  : n != 0 && t.output.push(n);
              },
              fsync: function (t) {
                var e;
                ((e = t.output) == null ? void 0 : e.length) > 0 &&
                  (d(K(t.output)), (t.output = []));
              },
              ioctl_tcgets: function (t) {
                return {
                  c_iflag: 25856,
                  c_oflag: 5,
                  c_cflag: 191,
                  c_lflag: 35387,
                  c_cc: [
                    3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22,
                    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                  ],
                };
              },
              ioctl_tcsets: function (t, n, r) {
                return 0;
              },
              ioctl_tiocgwinsz: function (t) {
                return [24, 80];
              },
            },
            default_tty1_ops: {
              put_char: function (t, n) {
                n === null || n === 10
                  ? (m(K(t.output)), (t.output = []))
                  : n != 0 && t.output.push(n);
              },
              fsync: function (t) {
                var e;
                ((e = t.output) == null ? void 0 : e.length) > 0 &&
                  (m(K(t.output)), (t.output = []));
              },
            },
          },
          ce = function (t) {
            x();
          },
          de = {
            ops_table: null,
            mount: function (t) {
              return de.createNode(null, "/", 16895, 0);
            },
            createNode: function (t, n, r, o) {
              if (Ee.isBlkdev(r) || Ee.isFIFO(r)) throw new Ee.ErrnoError(63);
              de.ops_table ||
                (de.ops_table = {
                  dir: {
                    node: {
                      getattr: de.node_ops.getattr,
                      setattr: de.node_ops.setattr,
                      lookup: de.node_ops.lookup,
                      mknod: de.node_ops.mknod,
                      rename: de.node_ops.rename,
                      unlink: de.node_ops.unlink,
                      rmdir: de.node_ops.rmdir,
                      readdir: de.node_ops.readdir,
                      symlink: de.node_ops.symlink,
                    },
                    stream: { llseek: de.stream_ops.llseek },
                  },
                  file: {
                    node: {
                      getattr: de.node_ops.getattr,
                      setattr: de.node_ops.setattr,
                    },
                    stream: {
                      llseek: de.stream_ops.llseek,
                      read: de.stream_ops.read,
                      write: de.stream_ops.write,
                      mmap: de.stream_ops.mmap,
                      msync: de.stream_ops.msync,
                    },
                  },
                  link: {
                    node: {
                      getattr: de.node_ops.getattr,
                      setattr: de.node_ops.setattr,
                      readlink: de.node_ops.readlink,
                    },
                    stream: {},
                  },
                  chrdev: {
                    node: {
                      getattr: de.node_ops.getattr,
                      setattr: de.node_ops.setattr,
                    },
                    stream: Ee.chrdev_stream_ops,
                  },
                });
              var e = Ee.createNode(t, n, r, o);
              return (
                Ee.isDir(e.mode)
                  ? ((e.node_ops = de.ops_table.dir.node),
                    (e.stream_ops = de.ops_table.dir.stream),
                    (e.contents = {}))
                  : Ee.isFile(e.mode)
                    ? ((e.node_ops = de.ops_table.file.node),
                      (e.stream_ops = de.ops_table.file.stream),
                      (e.usedBytes = 0),
                      (e.contents = null))
                    : Ee.isLink(e.mode)
                      ? ((e.node_ops = de.ops_table.link.node),
                        (e.stream_ops = de.ops_table.link.stream))
                      : Ee.isChrdev(e.mode) &&
                        ((e.node_ops = de.ops_table.chrdev.node),
                        (e.stream_ops = de.ops_table.chrdev.stream)),
                (e.atime = e.mtime = e.ctime = Date.now()),
                t &&
                  ((t.contents[n] = e),
                  (t.atime = t.mtime = t.ctime = e.atime)),
                e
              );
            },
            getFileDataAsTypedArray: function (t) {
              return t.contents
                ? t.contents.subarray
                  ? t.contents.subarray(0, t.usedBytes)
                  : new Uint8Array(t.contents)
                : new Uint8Array(0);
            },
            expandFileStorage: function (t, n) {
              var e = t.contents ? t.contents.length : 0;
              if (!(e >= n)) {
                var r = 1024 * 1024;
                ((n = Math.max(n, (e * (e < r ? 2 : 1.125)) >>> 0)),
                  e != 0 && (n = Math.max(n, 256)));
                var o = t.contents;
                ((t.contents = new Uint8Array(n)),
                  t.usedBytes > 0 &&
                    t.contents.set(o.subarray(0, t.usedBytes), 0));
              }
            },
            resizeFileStorage: function (t, n) {
              if (t.usedBytes != n)
                if (n == 0) ((t.contents = null), (t.usedBytes = 0));
                else {
                  var e = t.contents;
                  ((t.contents = new Uint8Array(n)),
                    e &&
                      t.contents.set(e.subarray(0, Math.min(n, t.usedBytes))),
                    (t.usedBytes = n));
                }
            },
            node_ops: {
              getattr: function (t) {
                var e = {};
                return (
                  (e.dev = Ee.isChrdev(t.mode) ? t.id : 1),
                  (e.ino = t.id),
                  (e.mode = t.mode),
                  (e.nlink = 1),
                  (e.uid = 0),
                  (e.gid = 0),
                  (e.rdev = t.rdev),
                  Ee.isDir(t.mode)
                    ? (e.size = 4096)
                    : Ee.isFile(t.mode)
                      ? (e.size = t.usedBytes)
                      : Ee.isLink(t.mode)
                        ? (e.size = t.link.length)
                        : (e.size = 0),
                  (e.atime = new Date(t.atime)),
                  (e.mtime = new Date(t.mtime)),
                  (e.ctime = new Date(t.ctime)),
                  (e.blksize = 4096),
                  (e.blocks = Math.ceil(e.size / e.blksize)),
                  e
                );
              },
              setattr: function (t, n) {
                for (var e of ["mode", "atime", "mtime", "ctime"])
                  n[e] != null && (t[e] = n[e]);
                n.size !== void 0 && de.resizeFileStorage(t, n.size);
              },
              lookup: function (t, n) {
                throw (
                  de.doesNotExistError ||
                    ((de.doesNotExistError = new Ee.ErrnoError(44)),
                    (de.doesNotExistError.stack = "<generic error, no stack>")),
                  de.doesNotExistError
                );
              },
              mknod: function (t, n, r, o) {
                return de.createNode(t, n, r, o);
              },
              rename: function (t, n, r) {
                var e;
                try {
                  e = Ee.lookupNode(n, r);
                } catch (e) {}
                if (e) {
                  if (Ee.isDir(t.mode))
                    for (var o in e.contents) throw new Ee.ErrnoError(55);
                  Ee.hashRemoveNode(e);
                }
                (delete t.parent.contents[t.name],
                  (n.contents[r] = t),
                  (t.name = r),
                  (n.ctime =
                    n.mtime =
                    t.parent.ctime =
                    t.parent.mtime =
                      Date.now()));
              },
              unlink: function (t, n) {
                (delete t.contents[n], (t.ctime = t.mtime = Date.now()));
              },
              rmdir: function (t, n) {
                var e = Ee.lookupNode(t, n);
                for (var r in e.contents) throw new Ee.ErrnoError(55);
                (delete t.contents[n], (t.ctime = t.mtime = Date.now()));
              },
              readdir: function (t) {
                return [".", ".."].concat(Object.keys(t.contents));
              },
              symlink: function (t, n, r) {
                var e = de.createNode(t, n, 41471, 0);
                return ((e.link = r), e);
              },
              readlink: function (t) {
                if (!Ee.isLink(t.mode)) throw new Ee.ErrnoError(28);
                return t.link;
              },
            },
            stream_ops: {
              read: function (t, n, r, o, a) {
                var e = t.node.contents;
                if (a >= t.node.usedBytes) return 0;
                var i = Math.min(t.node.usedBytes - a, o);
                if (i > 8 && e.subarray) n.set(e.subarray(a, a + i), r);
                else for (var l = 0; l < i; l++) n[r + l] = e[a + l];
                return i;
              },
              write: function (t, n, r, o, a, i) {
                if (!o) return 0;
                var e = t.node;
                if (
                  ((e.mtime = e.ctime = Date.now()),
                  n.subarray && (!e.contents || e.contents.subarray))
                ) {
                  if (i)
                    return (
                      (e.contents = n.subarray(r, r + o)),
                      (e.usedBytes = o),
                      o
                    );
                  if (e.usedBytes === 0 && a === 0)
                    return (
                      (e.contents = n.slice(r, r + o)),
                      (e.usedBytes = o),
                      o
                    );
                  if (a + o <= e.usedBytes)
                    return (e.contents.set(n.subarray(r, r + o), a), o);
                }
                if (
                  (de.expandFileStorage(e, a + o),
                  e.contents.subarray && n.subarray)
                )
                  e.contents.set(n.subarray(r, r + o), a);
                else for (var l = 0; l < o; l++) e.contents[a + l] = n[r + l];
                return ((e.usedBytes = Math.max(e.usedBytes, a + o)), o);
              },
              llseek: function (t, n, r) {
                var e = n;
                if (
                  (r === 1
                    ? (e += t.position)
                    : r === 2 &&
                      Ee.isFile(t.node.mode) &&
                      (e += t.node.usedBytes),
                  e < 0)
                )
                  throw new Ee.ErrnoError(28);
                return e;
              },
              mmap: function (t, n, r, o, a) {
                if (!Ee.isFile(t.node.mode)) throw new Ee.ErrnoError(43);
                var e,
                  i,
                  l = t.node.contents;
                if (!(a & 2) && l && l.buffer === h.buffer)
                  ((i = !1), (e = l.byteOffset));
                else {
                  if (((i = !0), (e = ce(n)), !e)) throw new Ee.ErrnoError(48);
                  l &&
                    ((r > 0 || r + n < l.length) &&
                      (l.subarray
                        ? (l = l.subarray(r, r + n))
                        : (l = Array.prototype.slice.call(l, r, r + n))),
                    h.set(l, e));
                }
                return { ptr: e, allocated: i };
              },
              msync: function (t, n, r, o, a) {
                return (de.stream_ops.write(t, n, 0, o, r, !1), 0);
              },
            },
          },
          me = function (t) {
            var e = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 },
              n = e[t];
            if (typeof n == "undefined")
              throw new Error("Unknown file open mode: " + t);
            return n;
          },
          pe = function (t, n) {
            var e = 0;
            return (t && (e |= 365), n && (e |= 146), e);
          },
          _e = async function (t) {
            var e = await u(t);
            return new Uint8Array(e);
          },
          fe = function () {
            return Ee.createDataFile.apply(Ee, arguments);
          },
          ge = function (t) {
            return t;
          },
          he = 0,
          ye = null,
          Ce = function (t) {
            if ((he--, he == 0 && ye)) {
              var e = ye;
              ((ye = null), e());
            }
          },
          be = function (t) {
            he++;
          },
          ve = [],
          Se = async function (t, n) {
            typeof Browser != "undefined" && Browser.init();
            for (var e of ve) if (e.canHandle(n)) return e.handle(t, n);
            return t;
          },
          Re = async function (t, n, r, o, a, i, l, s) {
            var e = n ? re.resolve(ee.join2(t, n)) : t,
              u = ge("cp " + e);
            be(u);
            try {
              var c = r;
              (typeof r == "string" && (c = await _e(r)),
                (c = await Se(c, e)),
                s == null || s(),
                i || fe(t, n, c, o, a, l));
            } finally {
              Ce(u);
            }
          },
          Le = function (t, n, r, o, a, i, l, s, u, c) {
            Re(t, n, r, o, a, s, u, c).then(i).catch(l);
          },
          Ee = {
            root: null,
            mounts: [],
            devices: {},
            streams: [],
            nextInode: 1,
            nameTable: null,
            currentPath: "/",
            initialized: !1,
            ignorePermissions: !0,
            filesystems: null,
            syncFSRequests: 0,
            ErrnoError: function (t) {
              "use strict";
              ((this.name = "ErrnoError"), (this.errno = t));
            },
            FSStream: (function () {
              "use strict";
              function e() {
                this.shared = {};
              }
              return babelHelpers.createClass(e, [
                {
                  key: "object",
                  get: function () {
                    return this.node;
                  },
                  set: function (t) {
                    this.node = t;
                  },
                },
                {
                  key: "isRead",
                  get: function () {
                    return (this.flags & 2097155) !== 1;
                  },
                },
                {
                  key: "isWrite",
                  get: function () {
                    return (this.flags & 2097155) !== 0;
                  },
                },
                {
                  key: "isAppend",
                  get: function () {
                    return this.flags & 1024;
                  },
                },
                {
                  key: "flags",
                  get: function () {
                    return this.shared.flags;
                  },
                  set: function (t) {
                    this.shared.flags = t;
                  },
                },
                {
                  key: "position",
                  get: function () {
                    return this.shared.position;
                  },
                  set: function (t) {
                    this.shared.position = t;
                  },
                },
              ]);
            })(),
            FSNode: (function () {
              "use strict";
              function e(e, t, n, r) {
                ((this.node_ops = {}),
                  (this.stream_ops = {}),
                  (this.readMode = 365),
                  (this.writeMode = 146),
                  (this.mounted = null),
                  e || (e = this),
                  (this.parent = e),
                  (this.mount = e.mount),
                  (this.id = Ee.nextInode++),
                  (this.name = t),
                  (this.mode = n),
                  (this.rdev = r),
                  (this.atime = this.mtime = this.ctime = Date.now()));
              }
              return babelHelpers.createClass(e, [
                {
                  key: "read",
                  get: function () {
                    return (this.mode & this.readMode) === this.readMode;
                  },
                  set: function (t) {
                    t
                      ? (this.mode |= this.readMode)
                      : (this.mode &= ~this.readMode);
                  },
                },
                {
                  key: "write",
                  get: function () {
                    return (this.mode & this.writeMode) === this.writeMode;
                  },
                  set: function (t) {
                    t
                      ? (this.mode |= this.writeMode)
                      : (this.mode &= ~this.writeMode);
                  },
                },
                {
                  key: "isFolder",
                  get: function () {
                    return Ee.isDir(this.mode);
                  },
                },
                {
                  key: "isDevice",
                  get: function () {
                    return Ee.isChrdev(this.mode);
                  },
                },
              ]);
            })(),
            lookupPath: function (t, n) {
              var e, r;
              if ((n === void 0 && (n = {}), !t)) throw new Ee.ErrnoError(44);
              ((r = (e = n).follow_mount) != null || (e.follow_mount = !0),
                ee.isAbs(t) || (t = Ee.cwd() + "/" + t));
              e: for (var o = 0; o < 40; o++) {
                for (
                  var a = t.split("/").filter(function (e) {
                      return !!e;
                    }),
                    i = Ee.root,
                    l = "/",
                    s = 0;
                  s < a.length;
                  s++
                ) {
                  var u = s === a.length - 1;
                  if (u && n.parent) break;
                  if (a[s] !== ".") {
                    if (a[s] === "..") {
                      if (((l = ee.dirname(l)), Ee.isRoot(i))) {
                        ((t = l + "/" + a.slice(s + 1).join("/")), o--);
                        continue e;
                      } else i = i.parent;
                      continue;
                    }
                    l = ee.join2(l, a[s]);
                    try {
                      i = Ee.lookupNode(i, a[s]);
                    } catch (e) {
                      if (
                        (e == null ? void 0 : e.errno) === 44 &&
                        u &&
                        n.noent_okay
                      )
                        return { path: l };
                      throw e;
                    }
                    if (
                      (Ee.isMountpoint(i) &&
                        (!u || n.follow_mount) &&
                        (i = i.mounted.root),
                      Ee.isLink(i.mode) && (!u || n.follow))
                    ) {
                      if (!i.node_ops.readlink) throw new Ee.ErrnoError(52);
                      var c = i.node_ops.readlink(i);
                      (ee.isAbs(c) || (c = ee.dirname(l) + "/" + c),
                        (t = c + "/" + a.slice(s + 1).join("/")));
                      continue e;
                    }
                  }
                }
                return { path: l, node: i };
              }
              throw new Ee.ErrnoError(32);
            },
            getPath: function (t) {
              for (var e; ; ) {
                if (Ee.isRoot(t)) {
                  var n = t.mount.mountpoint;
                  return e
                    ? n[n.length - 1] !== "/"
                      ? n + "/" + e
                      : n + e
                    : n;
                }
                ((e = e ? t.name + "/" + e : t.name), (t = t.parent));
              }
            },
            hashName: function (t, n) {
              for (var e = 0, r = 0; r < n.length; r++)
                e = ((e << 5) - e + n.charCodeAt(r)) | 0;
              return ((t + e) >>> 0) % Ee.nameTable.length;
            },
            hashAddNode: function (t) {
              var e = Ee.hashName(t.parent.id, t.name);
              ((t.name_next = Ee.nameTable[e]), (Ee.nameTable[e] = t));
            },
            hashRemoveNode: function (t) {
              var e = Ee.hashName(t.parent.id, t.name);
              if (Ee.nameTable[e] === t) Ee.nameTable[e] = t.name_next;
              else
                for (var n = Ee.nameTable[e]; n; ) {
                  if (n.name_next === t) {
                    n.name_next = t.name_next;
                    break;
                  }
                  n = n.name_next;
                }
            },
            lookupNode: function (t, n) {
              var e = Ee.mayLookup(t);
              if (e) throw new Ee.ErrnoError(e);
              for (
                var r = Ee.hashName(t.id, n), o = Ee.nameTable[r];
                o;
                o = o.name_next
              ) {
                var a = o.name;
                if (o.parent.id === t.id && a === n) return o;
              }
              return Ee.lookup(t, n);
            },
            createNode: function (t, n, r, o) {
              var e = new Ee.FSNode(t, n, r, o);
              return (Ee.hashAddNode(e), e);
            },
            destroyNode: function (t) {
              Ee.hashRemoveNode(t);
            },
            isRoot: function (t) {
              return t === t.parent;
            },
            isMountpoint: function (t) {
              return !!t.mounted;
            },
            isFile: function (t) {
              return (t & 61440) === 32768;
            },
            isDir: function (t) {
              return (t & 61440) === 16384;
            },
            isLink: function (t) {
              return (t & 61440) === 40960;
            },
            isChrdev: function (t) {
              return (t & 61440) === 8192;
            },
            isBlkdev: function (t) {
              return (t & 61440) === 24576;
            },
            isFIFO: function (t) {
              return (t & 61440) === 4096;
            },
            isSocket: function (t) {
              return (t & 49152) === 49152;
            },
            flagsToPermissionString: function (t) {
              var e = ["r", "w", "rw"][t & 3];
              return (t & 512 && (e += "w"), e);
            },
            nodePermissions: function (t, n) {
              return Ee.ignorePermissions
                ? 0
                : (n.includes("r") && !(t.mode & 292)) ||
                    (n.includes("w") && !(t.mode & 146)) ||
                    (n.includes("x") && !(t.mode & 73))
                  ? 2
                  : 0;
            },
            mayLookup: function (t) {
              if (!Ee.isDir(t.mode)) return 54;
              var e = Ee.nodePermissions(t, "x");
              return e || (t.node_ops.lookup ? 0 : 2);
            },
            mayCreate: function (t, n) {
              if (!Ee.isDir(t.mode)) return 54;
              try {
                var e = Ee.lookupNode(t, n);
                return 20;
              } catch (e) {}
              return Ee.nodePermissions(t, "wx");
            },
            mayDelete: function (t, n, r) {
              var e;
              try {
                e = Ee.lookupNode(t, n);
              } catch (e) {
                return e.errno;
              }
              var o = Ee.nodePermissions(t, "wx");
              if (o) return o;
              if (r) {
                if (!Ee.isDir(e.mode)) return 54;
                if (Ee.isRoot(e) || Ee.getPath(e) === Ee.cwd()) return 10;
              } else if (Ee.isDir(e.mode)) return 31;
              return 0;
            },
            mayOpen: function (t, n) {
              return t
                ? Ee.isLink(t.mode)
                  ? 32
                  : Ee.isDir(t.mode) &&
                      (Ee.flagsToPermissionString(n) !== "r" || n & 576)
                    ? 31
                    : Ee.nodePermissions(t, Ee.flagsToPermissionString(n))
                : 44;
            },
            checkOpExists: function (t, n) {
              if (!t) throw new Ee.ErrnoError(n);
              return t;
            },
            MAX_OPEN_FDS: 4096,
            nextfd: function () {
              for (var e = 0; e <= Ee.MAX_OPEN_FDS; e++)
                if (!Ee.streams[e]) return e;
              throw new Ee.ErrnoError(33);
            },
            getStreamChecked: function (t) {
              var e = Ee.getStream(t);
              if (!e) throw new Ee.ErrnoError(8);
              return e;
            },
            getStream: function (t) {
              return Ee.streams[t];
            },
            createStream: function (t, n) {
              return (
                n === void 0 && (n = -1),
                (t = Object.assign(new Ee.FSStream(), t)),
                n == -1 && (n = Ee.nextfd()),
                (t.fd = n),
                (Ee.streams[n] = t),
                t
              );
            },
            closeStream: function (t) {
              Ee.streams[t] = null;
            },
            dupStream: function (t, n) {
              var e;
              n === void 0 && (n = -1);
              var r = Ee.createStream(t, n);
              return (
                (e = r.stream_ops) == null || e.dup == null || e.dup(r),
                r
              );
            },
            doSetAttr: function (t, n, r) {
              var e = t == null ? void 0 : t.stream_ops.setattr,
                o = e ? t : n;
              (e != null || (e = n.node_ops.setattr),
                Ee.checkOpExists(e, 63),
                e(o, r));
            },
            chrdev_stream_ops: {
              open: function (t) {
                var e = Ee.getDevice(t.node.rdev);
                ((t.stream_ops = e.stream_ops),
                  t.stream_ops.open == null || t.stream_ops.open(t));
              },
              llseek: function () {
                throw new Ee.ErrnoError(70);
              },
            },
            major: function (t) {
              return t >> 8;
            },
            minor: function (t) {
              return t & 255;
            },
            makedev: function (t, n) {
              return (t << 8) | n;
            },
            registerDevice: function (t, n) {
              Ee.devices[t] = { stream_ops: n };
            },
            getDevice: function (t) {
              return Ee.devices[t];
            },
            getMounts: function (t) {
              for (var e = [], n = [t]; n.length; ) {
                var r = n.pop();
                (e.push(r), n.push.apply(n, r.mounts));
              }
              return e;
            },
            syncfs: function (t, n) {
              (typeof t == "function" && ((n = t), (t = !1)),
                Ee.syncFSRequests++,
                Ee.syncFSRequests > 1 &&
                  m(
                    "warning: " +
                      Ee.syncFSRequests +
                      " FS.syncfs operations in flight at once, probably just doing extra work",
                  ));
              var e = Ee.getMounts(Ee.root.mount),
                r = 0;
              function o(e) {
                return (Ee.syncFSRequests--, n(e));
              }
              function a(t) {
                if (t) return a.errored ? void 0 : ((a.errored = !0), o(t));
                ++r >= e.length && o(null);
              }
              for (var i of e) i.type.syncfs ? i.type.syncfs(i, t, a) : a(null);
            },
            mount: function (t, n, r) {
              var e = r === "/",
                o = !r,
                a;
              if (e && Ee.root) throw new Ee.ErrnoError(10);
              if (!e && !o) {
                var i = Ee.lookupPath(r, { follow_mount: !1 });
                if (((r = i.path), (a = i.node), Ee.isMountpoint(a)))
                  throw new Ee.ErrnoError(10);
                if (!Ee.isDir(a.mode)) throw new Ee.ErrnoError(54);
              }
              var l = { type: t, opts: n, mountpoint: r, mounts: [] },
                s = t.mount(l);
              return (
                (s.mount = l),
                (l.root = s),
                e
                  ? (Ee.root = s)
                  : a && ((a.mounted = l), a.mount && a.mount.mounts.push(l)),
                s
              );
            },
            unmount: function (t) {
              var e = Ee.lookupPath(t, { follow_mount: !1 });
              if (!Ee.isMountpoint(e.node)) throw new Ee.ErrnoError(28);
              var n = e.node,
                r = n.mounted,
                o = Ee.getMounts(r);
              for (var a of Object.entries(Ee.nameTable))
                for (var i = a[0], l = a[1]; l; ) {
                  var s = l.name_next;
                  (o.includes(l.mount) && Ee.destroyNode(l), (l = s));
                }
              n.mounted = null;
              var u = n.mount.mounts.indexOf(r);
              n.mount.mounts.splice(u, 1);
            },
            lookup: function (t, n) {
              return t.node_ops.lookup(t, n);
            },
            mknod: function (t, n, r) {
              var e = Ee.lookupPath(t, { parent: !0 }),
                o = e.node,
                a = ee.basename(t);
              if (!a) throw new Ee.ErrnoError(28);
              if (a === "." || a === "..") throw new Ee.ErrnoError(20);
              var i = Ee.mayCreate(o, a);
              if (i) throw new Ee.ErrnoError(i);
              if (!o.node_ops.mknod) throw new Ee.ErrnoError(63);
              return o.node_ops.mknod(o, a, n, r);
            },
            statfs: function (t) {
              return Ee.statfsNode(Ee.lookupPath(t, { follow: !0 }).node);
            },
            statfsStream: function (t) {
              return Ee.statfsNode(t.node);
            },
            statfsNode: function (t) {
              var e = {
                bsize: 4096,
                frsize: 4096,
                blocks: 1e6,
                bfree: 5e5,
                bavail: 5e5,
                files: Ee.nextInode,
                ffree: Ee.nextInode - 1,
                fsid: 42,
                flags: 2,
                namelen: 255,
              };
              return (
                t.node_ops.statfs &&
                  Object.assign(e, t.node_ops.statfs(t.mount.opts.root)),
                e
              );
            },
            create: function (t, n) {
              return (
                n === void 0 && (n = 438),
                (n &= 4095),
                (n |= 32768),
                Ee.mknod(t, n, 0)
              );
            },
            mkdir: function (t, n) {
              return (
                n === void 0 && (n = 511),
                (n &= 1023),
                (n |= 16384),
                Ee.mknod(t, n, 0)
              );
            },
            mkdirTree: function (t, n) {
              var e = t.split("/"),
                r = "";
              for (var o of e)
                if (o) {
                  ((r || ee.isAbs(t)) && (r += "/"), (r += o));
                  try {
                    Ee.mkdir(r, n);
                  } catch (e) {
                    if (e.errno != 20) throw e;
                  }
                }
            },
            mkdev: function (t, n, r) {
              return (
                typeof r == "undefined" && ((r = n), (n = 438)),
                (n |= 8192),
                Ee.mknod(t, n, r)
              );
            },
            symlink: function (t, n) {
              if (!re.resolve(t)) throw new Ee.ErrnoError(44);
              var e = Ee.lookupPath(n, { parent: !0 }),
                r = e.node;
              if (!r) throw new Ee.ErrnoError(44);
              var o = ee.basename(n),
                a = Ee.mayCreate(r, o);
              if (a) throw new Ee.ErrnoError(a);
              if (!r.node_ops.symlink) throw new Ee.ErrnoError(63);
              return r.node_ops.symlink(r, o, t);
            },
            rename: function (t, n) {
              var e = ee.dirname(t),
                r = ee.dirname(n),
                o = ee.basename(t),
                a = ee.basename(n),
                i,
                l,
                s;
              if (
                ((i = Ee.lookupPath(t, { parent: !0 })),
                (l = i.node),
                (i = Ee.lookupPath(n, { parent: !0 })),
                (s = i.node),
                !l || !s)
              )
                throw new Ee.ErrnoError(44);
              if (l.mount !== s.mount) throw new Ee.ErrnoError(75);
              var u = Ee.lookupNode(l, o),
                c = re.relative(t, r);
              if (c.charAt(0) !== ".") throw new Ee.ErrnoError(28);
              if (((c = re.relative(n, e)), c.charAt(0) !== "."))
                throw new Ee.ErrnoError(55);
              var d;
              try {
                d = Ee.lookupNode(s, a);
              } catch (e) {}
              if (u !== d) {
                var m = Ee.isDir(u.mode),
                  p = Ee.mayDelete(l, o, m);
                if (p) throw new Ee.ErrnoError(p);
                if (((p = d ? Ee.mayDelete(s, a, m) : Ee.mayCreate(s, a)), p))
                  throw new Ee.ErrnoError(p);
                if (!l.node_ops.rename) throw new Ee.ErrnoError(63);
                if (Ee.isMountpoint(u) || (d && Ee.isMountpoint(d)))
                  throw new Ee.ErrnoError(10);
                if (s !== l && ((p = Ee.nodePermissions(l, "w")), p))
                  throw new Ee.ErrnoError(p);
                Ee.hashRemoveNode(u);
                try {
                  (l.node_ops.rename(u, s, a), (u.parent = s));
                } catch (e) {
                  throw e;
                } finally {
                  Ee.hashAddNode(u);
                }
              }
            },
            rmdir: function (t) {
              var e = Ee.lookupPath(t, { parent: !0 }),
                n = e.node,
                r = ee.basename(t),
                o = Ee.lookupNode(n, r),
                a = Ee.mayDelete(n, r, !0);
              if (a) throw new Ee.ErrnoError(a);
              if (!n.node_ops.rmdir) throw new Ee.ErrnoError(63);
              if (Ee.isMountpoint(o)) throw new Ee.ErrnoError(10);
              (n.node_ops.rmdir(n, r), Ee.destroyNode(o));
            },
            readdir: function (t) {
              var e = Ee.lookupPath(t, { follow: !0 }),
                n = e.node,
                r = Ee.checkOpExists(n.node_ops.readdir, 54);
              return r(n);
            },
            unlink: function (t) {
              var e = Ee.lookupPath(t, { parent: !0 }),
                n = e.node;
              if (!n) throw new Ee.ErrnoError(44);
              var r = ee.basename(t),
                o = Ee.lookupNode(n, r),
                a = Ee.mayDelete(n, r, !1);
              if (a) throw new Ee.ErrnoError(a);
              if (!n.node_ops.unlink) throw new Ee.ErrnoError(63);
              if (Ee.isMountpoint(o)) throw new Ee.ErrnoError(10);
              (n.node_ops.unlink(n, r), Ee.destroyNode(o));
            },
            readlink: function (t) {
              var e = Ee.lookupPath(t),
                n = e.node;
              if (!n) throw new Ee.ErrnoError(44);
              if (!n.node_ops.readlink) throw new Ee.ErrnoError(28);
              return n.node_ops.readlink(n);
            },
            stat: function (t, n) {
              var e = Ee.lookupPath(t, { follow: !n }),
                r = e.node,
                o = Ee.checkOpExists(r.node_ops.getattr, 63);
              return o(r);
            },
            fstat: function (t) {
              var e = Ee.getStreamChecked(t),
                n = e.node,
                r = e.stream_ops.getattr,
                o = r ? e : n;
              return (
                r != null || (r = n.node_ops.getattr),
                Ee.checkOpExists(r, 63),
                r(o)
              );
            },
            lstat: function (t) {
              return Ee.stat(t, !0);
            },
            doChmod: function (t, n, r, o) {
              Ee.doSetAttr(t, n, {
                mode: (r & 4095) | (n.mode & -4096),
                ctime: Date.now(),
                dontFollow: o,
              });
            },
            chmod: function (t, n, r) {
              var e;
              if (typeof t == "string") {
                var o = Ee.lookupPath(t, { follow: !r });
                e = o.node;
              } else e = t;
              Ee.doChmod(null, e, n, r);
            },
            lchmod: function (t, n) {
              Ee.chmod(t, n, !0);
            },
            fchmod: function (t, n) {
              var e = Ee.getStreamChecked(t);
              Ee.doChmod(e, e.node, n, !1);
            },
            doChown: function (t, n, r) {
              Ee.doSetAttr(t, n, { timestamp: Date.now(), dontFollow: r });
            },
            chown: function (t, n, r, o) {
              var e;
              if (typeof t == "string") {
                var a = Ee.lookupPath(t, { follow: !o });
                e = a.node;
              } else e = t;
              Ee.doChown(null, e, o);
            },
            lchown: function (t, n, r) {
              Ee.chown(t, n, r, !0);
            },
            fchown: function (t, n, r) {
              var e = Ee.getStreamChecked(t);
              Ee.doChown(e, e.node, !1);
            },
            doTruncate: function (t, n, r) {
              if (Ee.isDir(n.mode)) throw new Ee.ErrnoError(31);
              if (!Ee.isFile(n.mode)) throw new Ee.ErrnoError(28);
              var e = Ee.nodePermissions(n, "w");
              if (e) throw new Ee.ErrnoError(e);
              Ee.doSetAttr(t, n, { size: r, timestamp: Date.now() });
            },
            truncate: function (t, n) {
              if (n < 0) throw new Ee.ErrnoError(28);
              var e;
              if (typeof t == "string") {
                var r = Ee.lookupPath(t, { follow: !0 });
                e = r.node;
              } else e = t;
              Ee.doTruncate(null, e, n);
            },
            ftruncate: function (t, n) {
              var e = Ee.getStreamChecked(t);
              if (n < 0 || (e.flags & 2097155) === 0)
                throw new Ee.ErrnoError(28);
              Ee.doTruncate(e, e.node, n);
            },
            utime: function (t, n, r) {
              var e = Ee.lookupPath(t, { follow: !0 }),
                o = e.node,
                a = Ee.checkOpExists(o.node_ops.setattr, 63);
              a(o, { atime: n, mtime: r });
            },
            open: function (t, n, r) {
              if ((r === void 0 && (r = 438), t === ""))
                throw new Ee.ErrnoError(44);
              ((n = typeof n == "string" ? me(n) : n),
                n & 64 ? (r = (r & 4095) | 32768) : (r = 0));
              var e, o;
              if (typeof t == "object") e = t;
              else {
                o = t.endsWith("/");
                var a = Ee.lookupPath(t, {
                  follow: !(n & 131072),
                  noent_okay: !0,
                });
                ((e = a.node), (t = a.path));
              }
              var i = !1;
              if (n & 64)
                if (e) {
                  if (n & 128) throw new Ee.ErrnoError(20);
                } else {
                  if (o) throw new Ee.ErrnoError(31);
                  ((e = Ee.mknod(t, r | 511, 0)), (i = !0));
                }
              if (!e) throw new Ee.ErrnoError(44);
              if (
                (Ee.isChrdev(e.mode) && (n &= -513),
                n & 65536 && !Ee.isDir(e.mode))
              )
                throw new Ee.ErrnoError(54);
              if (!i) {
                var l = Ee.mayOpen(e, n);
                if (l) throw new Ee.ErrnoError(l);
              }
              (n & 512 && !i && Ee.truncate(e, 0), (n &= -131713));
              var s = Ee.createStream({
                node: e,
                path: Ee.getPath(e),
                flags: n,
                seekable: !0,
                position: 0,
                stream_ops: e.stream_ops,
                ungotten: [],
                error: !1,
              });
              return (
                s.stream_ops.open && s.stream_ops.open(s),
                i && Ee.chmod(e, r & 511),
                s
              );
            },
            close: function (t) {
              if (Ee.isClosed(t)) throw new Ee.ErrnoError(8);
              t.getdents && (t.getdents = null);
              try {
                t.stream_ops.close && t.stream_ops.close(t);
              } catch (e) {
                throw e;
              } finally {
                Ee.closeStream(t.fd);
              }
              t.fd = null;
            },
            isClosed: function (t) {
              return t.fd === null;
            },
            llseek: function (t, n, r) {
              if (Ee.isClosed(t)) throw new Ee.ErrnoError(8);
              if (!t.seekable || !t.stream_ops.llseek)
                throw new Ee.ErrnoError(70);
              if (r != 0 && r != 1 && r != 2) throw new Ee.ErrnoError(28);
              return (
                (t.position = t.stream_ops.llseek(t, n, r)),
                (t.ungotten = []),
                t.position
              );
            },
            read: function (t, n, r, o, a) {
              if (o < 0 || a < 0) throw new Ee.ErrnoError(28);
              if (Ee.isClosed(t)) throw new Ee.ErrnoError(8);
              if ((t.flags & 2097155) === 1) throw new Ee.ErrnoError(8);
              if (Ee.isDir(t.node.mode)) throw new Ee.ErrnoError(31);
              if (!t.stream_ops.read) throw new Ee.ErrnoError(28);
              var e = typeof a != "undefined";
              if (!e) a = t.position;
              else if (!t.seekable) throw new Ee.ErrnoError(70);
              var i = t.stream_ops.read(t, n, r, o, a);
              return (e || (t.position += i), i);
            },
            write: function (t, n, r, o, a, i) {
              if (o < 0 || a < 0) throw new Ee.ErrnoError(28);
              if (Ee.isClosed(t)) throw new Ee.ErrnoError(8);
              if ((t.flags & 2097155) === 0) throw new Ee.ErrnoError(8);
              if (Ee.isDir(t.node.mode)) throw new Ee.ErrnoError(31);
              if (!t.stream_ops.write) throw new Ee.ErrnoError(28);
              t.seekable && t.flags & 1024 && Ee.llseek(t, 0, 2);
              var e = typeof a != "undefined";
              if (!e) a = t.position;
              else if (!t.seekable) throw new Ee.ErrnoError(70);
              var l = t.stream_ops.write(t, n, r, o, a, i);
              return (e || (t.position += l), l);
            },
            mmap: function (t, n, r, o, a) {
              if ((o & 2) !== 0 && (a & 2) === 0 && (t.flags & 2097155) !== 2)
                throw new Ee.ErrnoError(2);
              if ((t.flags & 2097155) === 1) throw new Ee.ErrnoError(2);
              if (!t.stream_ops.mmap) throw new Ee.ErrnoError(43);
              if (!n) throw new Ee.ErrnoError(28);
              return t.stream_ops.mmap(t, n, r, o, a);
            },
            msync: function (t, n, r, o, a) {
              return t.stream_ops.msync ? t.stream_ops.msync(t, n, r, o, a) : 0;
            },
            ioctl: function (t, n, r) {
              if (!t.stream_ops.ioctl) throw new Ee.ErrnoError(59);
              return t.stream_ops.ioctl(t, n, r);
            },
            readFile: function (t, n) {
              (n === void 0 && (n = {}),
                (n.flags = n.flags || 0),
                (n.encoding = n.encoding || "binary"),
                n.encoding !== "utf8" &&
                  n.encoding !== "binary" &&
                  x('Invalid encoding type "' + n.encoding + '"'));
              var e = Ee.open(t, n.flags),
                r = Ee.stat(t),
                o = r.size,
                a = new Uint8Array(o);
              return (
                Ee.read(e, a, 0, o, 0),
                n.encoding === "utf8" && (a = K(a)),
                Ee.close(e),
                a
              );
            },
            writeFile: function (t, n, r) {
              (r === void 0 && (r = {}), (r.flags = r.flags || 577));
              var e = Ee.open(t, r.flags, r.mode);
              (typeof n == "string" && (n = new Uint8Array(le(n, !0))),
                ArrayBuffer.isView(n)
                  ? Ee.write(e, n, 0, n.byteLength, void 0, r.canOwn)
                  : x("Unsupported data type"),
                Ee.close(e));
            },
            cwd: function () {
              return Ee.currentPath;
            },
            chdir: function (t) {
              var e = Ee.lookupPath(t, { follow: !0 });
              if (e.node === null) throw new Ee.ErrnoError(44);
              if (!Ee.isDir(e.node.mode)) throw new Ee.ErrnoError(54);
              var n = Ee.nodePermissions(e.node, "x");
              if (n) throw new Ee.ErrnoError(n);
              Ee.currentPath = e.path;
            },
            createDefaultDirectories: function () {
              (Ee.mkdir("/tmp"), Ee.mkdir("/home"), Ee.mkdir("/home/web_user"));
            },
            createDefaultDevices: function () {
              (Ee.mkdir("/dev"),
                Ee.registerDevice(Ee.makedev(1, 3), {
                  read: function () {
                    return 0;
                  },
                  write: function (t, n, r, o, a) {
                    return o;
                  },
                  llseek: function () {
                    return 0;
                  },
                }),
                Ee.mkdev("/dev/null", Ee.makedev(1, 3)),
                ue.register(Ee.makedev(5, 0), ue.default_tty_ops),
                ue.register(Ee.makedev(6, 0), ue.default_tty1_ops),
                Ee.mkdev("/dev/tty", Ee.makedev(5, 0)),
                Ee.mkdev("/dev/tty1", Ee.makedev(6, 0)));
              var e = new Uint8Array(1024),
                t = 0,
                n = function () {
                  return (t === 0 && (ne(e), (t = e.byteLength)), e[--t]);
                };
              (Ee.createDevice("/dev", "random", n),
                Ee.createDevice("/dev", "urandom", n),
                Ee.mkdir("/dev/shm"),
                Ee.mkdir("/dev/shm/tmp"));
            },
            createSpecialDirectories: function () {
              Ee.mkdir("/proc");
              var e = Ee.mkdir("/proc/self");
              (Ee.mkdir("/proc/self/fd"),
                Ee.mount(
                  {
                    mount: function () {
                      var t = Ee.createNode(e, "fd", 16895, 73);
                      return (
                        (t.stream_ops = { llseek: de.stream_ops.llseek }),
                        (t.node_ops = {
                          lookup: function (t, n) {
                            var e = +n,
                              r = Ee.getStreamChecked(e),
                              o = {
                                parent: null,
                                mount: { mountpoint: "fake" },
                                node_ops: {
                                  readlink: function () {
                                    return r.path;
                                  },
                                },
                                id: e + 1,
                              };
                            return ((o.parent = o), o);
                          },
                          readdir: function () {
                            return Array.from(Ee.streams.entries())
                              .filter(function (e) {
                                var t = e[0],
                                  n = e[1];
                                return n;
                              })
                              .map(function (e) {
                                var t = e[0],
                                  n = e[1];
                                return t.toString();
                              });
                          },
                        }),
                        t
                      );
                    },
                  },
                  {},
                  "/proc/self/fd",
                ));
            },
            createStandardStreams: function (t, n, r) {
              (t
                ? Ee.createDevice("/dev", "stdin", t)
                : Ee.symlink("/dev/tty", "/dev/stdin"),
                n
                  ? Ee.createDevice("/dev", "stdout", null, n)
                  : Ee.symlink("/dev/tty", "/dev/stdout"),
                r
                  ? Ee.createDevice("/dev", "stderr", null, r)
                  : Ee.symlink("/dev/tty1", "/dev/stderr"));
              var e = Ee.open("/dev/stdin", 0),
                o = Ee.open("/dev/stdout", 1),
                a = Ee.open("/dev/stderr", 1);
            },
            staticInit: function () {
              ((Ee.nameTable = new Array(4096)),
                Ee.mount(de, {}, "/"),
                Ee.createDefaultDirectories(),
                Ee.createDefaultDevices(),
                Ee.createSpecialDirectories(),
                (Ee.filesystems = { MEMFS: de }));
            },
            init: function (t, n, r) {
              ((Ee.initialized = !0), Ee.createStandardStreams(t, n, r));
            },
            quit: function () {
              Ee.initialized = !1;
              for (var e of Ee.streams) e && Ee.close(e);
            },
            findObject: function (t, n) {
              var e = Ee.analyzePath(t, n);
              return e.exists ? e.object : null;
            },
            analyzePath: function (t, n) {
              try {
                var e = Ee.lookupPath(t, { follow: !n });
                t = e.path;
              } catch (e) {}
              var r = {
                isRoot: !1,
                exists: !1,
                error: 0,
                name: null,
                path: null,
                object: null,
                parentExists: !1,
                parentPath: null,
                parentObject: null,
              };
              try {
                var e = Ee.lookupPath(t, { parent: !0 });
                ((r.parentExists = !0),
                  (r.parentPath = e.path),
                  (r.parentObject = e.node),
                  (r.name = ee.basename(t)),
                  (e = Ee.lookupPath(t, { follow: !n })),
                  (r.exists = !0),
                  (r.path = e.path),
                  (r.object = e.node),
                  (r.name = e.node.name),
                  (r.isRoot = e.path === "/"));
              } catch (e) {
                r.error = e.errno;
              }
              return r;
            },
            createPath: function (t, n, r, o) {
              t = typeof t == "string" ? t : Ee.getPath(t);
              for (var e = n.split("/").reverse(); e.length; ) {
                var a = e.pop();
                if (a) {
                  var i = ee.join2(t, a);
                  try {
                    Ee.mkdir(i);
                  } catch (e) {
                    if (e.errno != 20) throw e;
                  }
                  t = i;
                }
              }
              return i;
            },
            createFile: function (t, n, r, o, a) {
              var e = ee.join2(typeof t == "string" ? t : Ee.getPath(t), n),
                i = pe(o, a);
              return Ee.create(e, i);
            },
            createDataFile: function (t, n, r, o, a, i) {
              var e = n;
              t &&
                ((t = typeof t == "string" ? t : Ee.getPath(t)),
                (e = n ? ee.join2(t, n) : t));
              var l = pe(o, a),
                s = Ee.create(e, l);
              if (r) {
                if (typeof r == "string") {
                  for (
                    var u = new Array(r.length), c = 0, d = r.length;
                    c < d;
                    ++c
                  )
                    u[c] = r.charCodeAt(c);
                  r = u;
                }
                Ee.chmod(s, l | 146);
                var m = Ee.open(s, 577);
                (Ee.write(m, r, 0, r.length, 0, i),
                  Ee.close(m),
                  Ee.chmod(s, l));
              }
            },
            createDevice: function (t, n, r, o) {
              var e,
                a,
                i = ee.join2(typeof t == "string" ? t : Ee.getPath(t), n),
                l = pe(!!r, !!o);
              (a = (e = Ee.createDevice).major) != null || (e.major = 64);
              var s = Ee.makedev(Ee.createDevice.major++, 0);
              return (
                Ee.registerDevice(s, {
                  open: function (t) {
                    t.seekable = !1;
                  },
                  close: function (t) {
                    var e;
                    o != null && (e = o.buffer) != null && e.length && o(10);
                  },
                  read: function (t, n, o, a, i) {
                    for (var e = 0, l = 0; l < a; l++) {
                      var s;
                      try {
                        s = r();
                      } catch (e) {
                        throw new Ee.ErrnoError(29);
                      }
                      if (s === void 0 && e === 0) throw new Ee.ErrnoError(6);
                      if (s == null) break;
                      (e++, (n[o + l] = s));
                    }
                    return (e && (t.node.atime = Date.now()), e);
                  },
                  write: function (t, n, r, a, i) {
                    for (var e = 0; e < a; e++)
                      try {
                        o(n[r + e]);
                      } catch (e) {
                        throw new Ee.ErrnoError(29);
                      }
                    return (a && (t.node.mtime = t.node.ctime = Date.now()), e);
                  },
                }),
                Ee.mkdev(i, l, s)
              );
            },
            forceLoadFile: function (t) {
              if (t.isDevice || t.isFolder || t.link || t.contents) return !0;
              if (globalThis.XMLHttpRequest)
                x(
                  "Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.",
                );
              else
                try {
                  t.contents = c(t.url);
                } catch (e) {
                  throw new Ee.ErrnoError(29);
                }
            },
            createLazyFile: function (t, n, r, o, a) {
              var e = (function () {
                "use strict";
                function e() {
                  ((this.lengthKnown = !1), (this.chunks = []));
                }
                var t = e.prototype;
                return (
                  (t.get = function (t) {
                    if (!(t > this.length - 1 || t < 0)) {
                      var e = t % this.chunkSize,
                        n = (t / this.chunkSize) | 0;
                      return this.getter(n)[e];
                    }
                  }),
                  (t.setDataGetter = function (t) {
                    this.getter = t;
                  }),
                  (t.cacheLength = function () {
                    var e = new XMLHttpRequest();
                    (e.open("HEAD", r, !1),
                      e.send(null),
                      (e.status >= 200 && e.status < 300) ||
                        e.status === 304 ||
                        x("Couldn't load " + r + ". Status: " + e.status));
                    var t = Number(e.getResponseHeader("Content-length")),
                      n,
                      o =
                        (n = e.getResponseHeader("Accept-Ranges")) &&
                        n === "bytes",
                      a =
                        (n = e.getResponseHeader("Content-Encoding")) &&
                        n === "gzip",
                      i = 1024 * 1024;
                    o || (i = t);
                    var l = function (n, o) {
                        (n > o &&
                          x(
                            "invalid range (" +
                              n +
                              ", " +
                              o +
                              ") or no bytes requested!",
                          ),
                          o > t - 1 &&
                            x(
                              "only " +
                                t +
                                " bytes available! programmer error!",
                            ));
                        var e = new XMLHttpRequest();
                        return (
                          e.open("GET", r, !1),
                          t !== i &&
                            e.setRequestHeader("Range", "bytes=" + n + "-" + o),
                          (e.responseType = "arraybuffer"),
                          e.overrideMimeType &&
                            e.overrideMimeType(
                              "text/plain; charset=x-user-defined",
                            ),
                          e.send(null),
                          (e.status >= 200 && e.status < 300) ||
                            e.status === 304 ||
                            x("Couldn't load " + r + ". Status: " + e.status),
                          e.response !== void 0
                            ? new Uint8Array(e.response || [])
                            : le(e.responseText || "", !0)
                        );
                      },
                      s = this;
                    (s.setDataGetter(function (e) {
                      var n = e * i,
                        r = (e + 1) * i - 1;
                      return (
                        (r = Math.min(r, t - 1)),
                        typeof s.chunks[e] == "undefined" &&
                          (s.chunks[e] = l(n, r)),
                        typeof s.chunks[e] == "undefined" && x("doXHR failed!"),
                        s.chunks[e]
                      );
                    }),
                      (a || !t) &&
                        ((i = t = 1),
                        (t = this.getter(0).length),
                        (i = t),
                        d(
                          "LazyFiles on gzip forces download of the whole file when length is accessed",
                        )),
                      (this.$1 = t),
                      (this.$2 = i),
                      (this.lengthKnown = !0));
                  }),
                  babelHelpers.createClass(e, [
                    {
                      key: "length",
                      get: function () {
                        return (
                          this.lengthKnown || this.cacheLength(),
                          this.$1
                        );
                      },
                    },
                    {
                      key: "chunkSize",
                      get: function () {
                        return (
                          this.lengthKnown || this.cacheLength(),
                          this.$2
                        );
                      },
                    },
                  ])
                );
              })();
              if (globalThis.XMLHttpRequest) {
                x(
                  "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc",
                );
                var i = new e(),
                  l = { isDevice: !1, contents: i };
              } else var l = { isDevice: !1, url: r };
              var s = Ee.createFile(t, n, l, o, a);
              (l.contents
                ? (s.contents = l.contents)
                : l.url && ((s.contents = null), (s.url = l.url)),
                Object.defineProperties(s, {
                  usedBytes: {
                    get: function () {
                      return this.contents.length;
                    },
                  },
                }));
              var u = {},
                c = function () {
                  var e = m[0],
                    t = m[1];
                  u[e] = function () {
                    return (Ee.forceLoadFile(s), t.apply(void 0, arguments));
                  };
                };
              for (var m of Object.entries(s.stream_ops)) c();
              function p(e, t, n, r, o) {
                var a = e.node.contents;
                if (o >= a.length) return 0;
                var i = Math.min(a.length - o, r);
                if (a.slice) for (var l = 0; l < i; l++) t[n + l] = a[o + l];
                else for (var l = 0; l < i; l++) t[n + l] = a.get(o + l);
                return i;
              }
              return (
                (u.read = function (e, t, n, r, o) {
                  return (Ee.forceLoadFile(s), p(e, t, n, r, o));
                }),
                (u.mmap = function (e, t, n, r, o) {
                  Ee.forceLoadFile(s);
                  var a = ce(t);
                  if (!a) throw new Ee.ErrnoError(48);
                  return (p(e, h, a, t, n), { ptr: a, allocated: !0 });
                }),
                (s.stream_ops = u),
                s
              );
            },
          },
          ke = {
            DEFAULT_POLLMASK: 5,
            calculateAt: function (t, n, r) {
              if (ee.isAbs(n)) return n;
              var e;
              if (t === -100) e = Ee.cwd();
              else {
                var o = ke.getStreamFromFD(t);
                e = o.path;
              }
              if (n.length == 0) {
                if (!r) throw new Ee.ErrnoError(44);
                return e;
              }
              return e + "/" + n;
            },
            writeStat: function (t, n) {
              ((S[t >> 2] = n.dev),
                (S[(t + 4) >> 2] = n.mode),
                (S[(t + 8) >> 2] = n.nlink),
                (S[(t + 12) >> 2] = n.uid),
                (S[(t + 16) >> 2] = n.gid),
                (S[(t + 20) >> 2] = n.rdev),
                (W = [
                  n.size >>> 0,
                  ((B = n.size),
                  +Math.abs(B) >= 1
                    ? B > 0
                      ? +Math.floor(B / 4294967296) >>> 0
                      : ~~+Math.ceil((B - +(~~B >>> 0)) / 4294967296) >>> 0
                    : 0),
                ]),
                (v[(t + 24) >> 2] = W[0]),
                (v[(t + 28) >> 2] = W[1]),
                (v[(t + 32) >> 2] = 4096),
                (v[(t + 36) >> 2] = n.blocks));
              var e = n.atime.getTime(),
                r = n.mtime.getTime(),
                o = n.ctime.getTime();
              return (
                (W = [
                  Math.floor(e / 1e3) >>> 0,
                  ((B = Math.floor(e / 1e3)),
                  +Math.abs(B) >= 1
                    ? B > 0
                      ? +Math.floor(B / 4294967296) >>> 0
                      : ~~+Math.ceil((B - +(~~B >>> 0)) / 4294967296) >>> 0
                    : 0),
                ]),
                (v[(t + 40) >> 2] = W[0]),
                (v[(t + 44) >> 2] = W[1]),
                (S[(t + 48) >> 2] = (e % 1e3) * 1e3 * 1e3),
                (W = [
                  Math.floor(r / 1e3) >>> 0,
                  ((B = Math.floor(r / 1e3)),
                  +Math.abs(B) >= 1
                    ? B > 0
                      ? +Math.floor(B / 4294967296) >>> 0
                      : ~~+Math.ceil((B - +(~~B >>> 0)) / 4294967296) >>> 0
                    : 0),
                ]),
                (v[(t + 56) >> 2] = W[0]),
                (v[(t + 60) >> 2] = W[1]),
                (S[(t + 64) >> 2] = (r % 1e3) * 1e3 * 1e3),
                (W = [
                  Math.floor(o / 1e3) >>> 0,
                  ((B = Math.floor(o / 1e3)),
                  +Math.abs(B) >= 1
                    ? B > 0
                      ? +Math.floor(B / 4294967296) >>> 0
                      : ~~+Math.ceil((B - +(~~B >>> 0)) / 4294967296) >>> 0
                    : 0),
                ]),
                (v[(t + 72) >> 2] = W[0]),
                (v[(t + 76) >> 2] = W[1]),
                (S[(t + 80) >> 2] = (o % 1e3) * 1e3 * 1e3),
                (W = [
                  n.ino >>> 0,
                  ((B = n.ino),
                  +Math.abs(B) >= 1
                    ? B > 0
                      ? +Math.floor(B / 4294967296) >>> 0
                      : ~~+Math.ceil((B - +(~~B >>> 0)) / 4294967296) >>> 0
                    : 0),
                ]),
                (v[(t + 88) >> 2] = W[0]),
                (v[(t + 92) >> 2] = W[1]),
                0
              );
            },
            writeStatFs: function (t, n) {
              ((S[(t + 4) >> 2] = n.bsize),
                (S[(t + 60) >> 2] = n.bsize),
                (W = [
                  n.blocks >>> 0,
                  ((B = n.blocks),
                  +Math.abs(B) >= 1
                    ? B > 0
                      ? +Math.floor(B / 4294967296) >>> 0
                      : ~~+Math.ceil((B - +(~~B >>> 0)) / 4294967296) >>> 0
                    : 0),
                ]),
                (v[(t + 8) >> 2] = W[0]),
                (v[(t + 12) >> 2] = W[1]),
                (W = [
                  n.bfree >>> 0,
                  ((B = n.bfree),
                  +Math.abs(B) >= 1
                    ? B > 0
                      ? +Math.floor(B / 4294967296) >>> 0
                      : ~~+Math.ceil((B - +(~~B >>> 0)) / 4294967296) >>> 0
                    : 0),
                ]),
                (v[(t + 16) >> 2] = W[0]),
                (v[(t + 20) >> 2] = W[1]),
                (W = [
                  n.bavail >>> 0,
                  ((B = n.bavail),
                  +Math.abs(B) >= 1
                    ? B > 0
                      ? +Math.floor(B / 4294967296) >>> 0
                      : ~~+Math.ceil((B - +(~~B >>> 0)) / 4294967296) >>> 0
                    : 0),
                ]),
                (v[(t + 24) >> 2] = W[0]),
                (v[(t + 28) >> 2] = W[1]),
                (W = [
                  n.files >>> 0,
                  ((B = n.files),
                  +Math.abs(B) >= 1
                    ? B > 0
                      ? +Math.floor(B / 4294967296) >>> 0
                      : ~~+Math.ceil((B - +(~~B >>> 0)) / 4294967296) >>> 0
                    : 0),
                ]),
                (v[(t + 32) >> 2] = W[0]),
                (v[(t + 36) >> 2] = W[1]),
                (W = [
                  n.ffree >>> 0,
                  ((B = n.ffree),
                  +Math.abs(B) >= 1
                    ? B > 0
                      ? +Math.floor(B / 4294967296) >>> 0
                      : ~~+Math.ceil((B - +(~~B >>> 0)) / 4294967296) >>> 0
                    : 0),
                ]),
                (v[(t + 40) >> 2] = W[0]),
                (v[(t + 44) >> 2] = W[1]),
                (S[(t + 48) >> 2] = n.fsid),
                (S[(t + 64) >> 2] = n.flags),
                (S[(t + 56) >> 2] = n.namelen));
            },
            doMsync: function (t, n, r, o, a) {
              if (!Ee.isFile(n.node.mode)) throw new Ee.ErrnoError(43);
              if (o & 2) return 0;
              var e = y.slice(t, t + r);
              Ee.msync(n, e, a, r, o);
            },
            getStreamFromFD: function (t) {
              var e = Ee.getStreamChecked(t);
              return e;
            },
            varargs: void 0,
            getStr: function (t) {
              var e = Q(t);
              return e;
            },
          };
        function Ie(e, t, n) {
          ke.varargs = n;
          try {
            var r = ke.getStreamFromFD(e);
            switch (t) {
              case 0: {
                var o = J();
                if (o < 0) return -28;
                for (; Ee.streams[o]; ) o++;
                var a;
                return ((a = Ee.dupStream(r, o)), a.fd);
              }
              case 1:
              case 2:
                return 0;
              case 3:
                return r.flags;
              case 4: {
                var o = J();
                return ((r.flags |= o), 0);
              }
              case 12: {
                var o = Z(),
                  i = 0;
                return ((C[(o + i) >> 1] = 2), 0);
              }
              case 13:
              case 14:
                return 0;
            }
            return -28;
          } catch (e) {
            if (typeof Ee == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Te(e, t) {
          try {
            return ke.writeStat(t, Ee.fstat(e));
          } catch (e) {
            if (typeof Ee == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        var De = function (t, n, r) {
          return ie(t, y, n, r);
        };
        function xe(e, t) {
          try {
            if (t === 0) return -28;
            var n = Ee.cwd(),
              r = ae(n) + 1;
            return t < r ? -68 : (De(n, e, t), r);
          } catch (e) {
            if (typeof Ee == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function $e(e, t) {
          try {
            return ((e = ke.getStr(e)), ke.writeStat(t, Ee.lstat(e)));
          } catch (e) {
            if (typeof Ee == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Pe(e, t, n, r) {
          try {
            t = ke.getStr(t);
            var o = r & 256,
              a = r & 4096;
            return (
              (r = r & -6401),
              (t = ke.calculateAt(e, t, a)),
              ke.writeStat(n, o ? Ee.lstat(t) : Ee.stat(t))
            );
          } catch (e) {
            if (typeof Ee == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Ne(e, t, n, r) {
          ke.varargs = r;
          try {
            ((t = ke.getStr(t)), (t = ke.calculateAt(e, t)));
            var o = r ? J() : 0;
            return Ee.open(t, n, o).fd;
          } catch (e) {
            if (typeof Ee == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        function Me(e, t) {
          try {
            return ((e = ke.getStr(e)), ke.writeStat(t, Ee.stat(e)));
          } catch (e) {
            if (typeof Ee == "undefined" || e.name !== "ErrnoError") throw e;
            return -e.errno;
          }
        }
        var we = function () {
            return x("");
          },
          Ae = function () {
            return performance.now();
          },
          Fe = function () {
            return Date.now();
          },
          Oe = 1,
          Be = function (t) {
            return t >= 0 && t <= 3;
          },
          We = function (t, n) {
            return (n + 2097152) >>> 0 < 4194305 - !!t
              ? (t >>> 0) + n * 4294967296
              : NaN;
          };
        function qe(e, t, n, r) {
          var o = We(t, n);
          if (!Be(e)) return 28;
          var a;
          e === 0 ? (a = Fe()) : (a = Ae());
          var i = Math.round(a * 1e3 * 1e3);
          return (
            (W = [
              i >>> 0,
              ((B = i),
              +Math.abs(B) >= 1
                ? B > 0
                  ? +Math.floor(B / 4294967296) >>> 0
                  : ~~+Math.ceil((B - +(~~B >>> 0)) / 4294967296) >>> 0
                : 0),
            ]),
            (v[r >> 2] = W[0]),
            (v[(r + 4) >> 2] = W[1]),
            0
          );
        }
        var Ue = function (t) {
            x("OOM");
          },
          Ve = function (t) {
            var e = y.length;
            ((t >>>= 0), Ue(t));
          },
          He = {},
          Ge = function () {
            return i || "./this.program";
          },
          ze = function () {
            if (!ze.strings) {
              var e =
                  (
                    (typeof navigator == "object" && navigator.language) ||
                    "C"
                  ).replace("-", "_") + ".UTF-8",
                t = {
                  USER: "web_user",
                  LOGNAME: "web_user",
                  PATH: "/",
                  PWD: "/",
                  HOME: "/home/web_user",
                  LANG: e,
                  _: Ge(),
                };
              for (var n in He) He[n] === void 0 ? delete t[n] : (t[n] = He[n]);
              var r = [];
              for (var n in t) r.push(n + "=" + t[n]);
              ze.strings = r;
            }
            return ze.strings;
          },
          je = function (t, n) {
            var e = 0,
              r = 0;
            for (var o of ze()) {
              var a = n + e;
              ((S[(t + r) >> 2] = a), (e += De(o, a, 1 / 0) + 1), (r += 4));
            }
            return 0;
          },
          Ke = function (t, n) {
            var e = ze();
            S[t >> 2] = e.length;
            var r = 0;
            for (var o of e) r += ae(o) + 1;
            return ((S[n >> 2] = r), 0);
          };
        function Qe(e) {
          try {
            var t = ke.getStreamFromFD(e);
            return (Ee.close(t), 0);
          } catch (e) {
            if (typeof Ee == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        var Xe = function (t, n, r, o) {
          for (var e = 0, a = 0; a < r; a++) {
            var i = S[n >> 2],
              l = S[(n + 4) >> 2];
            n += 8;
            var s = Ee.read(t, h, i, l, o);
            if (s < 0) return -1;
            if (((e += s), s < l)) break;
            typeof o != "undefined" && (o += s);
          }
          return e;
        };
        function Ye(e, t, n, r) {
          try {
            var o = ke.getStreamFromFD(e),
              a = Xe(o, t, n);
            return ((S[r >> 2] = a), 0);
          } catch (e) {
            if (typeof Ee == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        var Je = function (t, n, r, o) {
          for (var e = 0, a = 0; a < r; a++) {
            var i = S[n >> 2],
              l = S[(n + 4) >> 2];
            n += 8;
            var s = Ee.write(t, h, i, l, o);
            if (s < 0) return -1;
            if (((e += s), s < l)) break;
            typeof o != "undefined" && (o += s);
          }
          return e;
        };
        function Ze(e, t, n, r) {
          try {
            var o = ke.getStreamFromFD(e),
              a = Je(o, t, n);
            return ((S[r >> 2] = a), 0);
          } catch (e) {
            if (typeof Ee == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        function et(e, t) {
          try {
            return (ne(y.subarray(e, e + t)), 0);
          } catch (e) {
            if (typeof Ee == "undefined" || e.name !== "ErrnoError") throw e;
            return e.errno;
          }
        }
        var tt = function (t) {
            return ur.get(t);
          },
          nt = function (t, n) {
            if (rt)
              for (var e = t; e < t + n; e++) {
                var r = tt(e);
                r && rt.set(r, e);
              }
          },
          rt,
          ot = function (t) {
            return (
              rt || ((rt = new WeakMap()), nt(0, ur.length)),
              rt.get(t) || 0
            );
          },
          at = [],
          it = function () {
            return at.length ? at.pop() : ur.grow(1);
          },
          lt = function (t, n) {
            return ur.set(t, n);
          },
          st = function (t) {
            var e = t.length;
            return [(e % 128) | 128, e >> 7].concat(t);
          },
          ut = { i: 127, p: 127, j: 126, f: 125, d: 124, e: 111 },
          ct = function (t) {
            return st(
              Array.from(t, function (e) {
                var t = ut[e];
                return t;
              }),
            );
          },
          dt = function (t, n) {
            var e = Uint8Array.of.apply(
                Uint8Array,
                [0, 97, 115, 109, 1, 0, 0, 0, 1].concat(
                  st(
                    [1, 96].concat(
                      ct(n.slice(1)),
                      ct(n[0] === "v" ? "" : n[0]),
                    ),
                  ),
                  [2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0],
                ),
              ),
              r = new WebAssembly.Module(e),
              o = new WebAssembly.Instance(r, { e: { f: t } }),
              a = o.exports.f;
            return a;
          },
          mt = function (t, n) {
            var e = ot(t);
            if (e) return e;
            var r = it();
            try {
              lt(r, t);
            } catch (e) {
              if (!(e instanceof TypeError)) throw e;
              var o = dt(t, n);
              lt(r, o);
            }
            return (rt.set(t, r), r);
          },
          pt = function (t) {
            var e = r["_" + t];
            return e;
          },
          _t = function (t, n) {
            h.set(t, n);
          },
          ft = function (t) {
            return Qn(t);
          },
          gt = function (t) {
            var e = ae(t) + 1,
              n = ft(e);
            return (De(t, n, e), n);
          },
          ht = function (t, n, r, o, a) {
            var e = {
              string: function (t) {
                var e = 0;
                return (t != null && t !== 0 && (e = gt(t)), e);
              },
              array: function (t) {
                var e = ft(t.length);
                return (_t(t, e), e);
              },
            };
            function i(e) {
              return n === "string" ? Q(e) : n === "boolean" ? !!e : e;
            }
            var l = pt(t),
              s = [],
              u = 0;
            if (o)
              for (var c = 0; c < o.length; c++) {
                var d = e[r[c]];
                d ? (u === 0 && (u = G()), (s[c] = d(o[c]))) : (s[c] = o[c]);
              }
            var m = l.apply(void 0, s);
            function p(e) {
              return (u !== 0 && H(u), i(e));
            }
            return ((m = p(m)), m);
          },
          yt = function (t) {
            (rt.delete(tt(t)), lt(t, null), at.push(t));
          };
        ((Ee.createPreloadedFile = Le),
          (Ee.preloadFile = Re),
          Ee.staticInit(),
          (r.ccall = ht),
          (r.addFunction = mt),
          (r.removeFunction = yt),
          (r.setValue = V),
          (r.getValue = U),
          (r.UTF8ToString = Q),
          (r.stringToUTF8 = De),
          (r.lengthBytesUTF8 = ae));
        var Ct,
          bt,
          vt,
          St,
          Rt,
          Lt,
          Et,
          kt,
          It,
          Tt,
          Dt,
          xt,
          $t,
          Pt,
          Nt,
          Mt,
          wt,
          At,
          Ft,
          Ot,
          Bt,
          Wt,
          qt,
          Ut,
          Vt,
          Ht,
          Gt,
          zt,
          jt,
          Kt,
          Qt,
          Xt,
          Yt,
          Jt,
          Zt,
          en,
          tn,
          nn,
          rn,
          on,
          an,
          ln,
          sn,
          un,
          cn,
          dn,
          mn,
          pn,
          _n,
          fn,
          gn,
          hn,
          yn,
          Cn,
          bn,
          vn,
          Sn,
          Rn,
          Ln,
          En,
          kn,
          In,
          Tn,
          Dn,
          xn,
          $n,
          Pn,
          Nn,
          Mn,
          wn,
          An,
          Fn,
          On,
          Bn,
          Wn,
          qn,
          Un,
          Vn,
          Hn,
          Gn,
          zn,
          jn,
          Kn,
          Qn,
          Xn,
          Yn,
          Jn,
          Zn,
          er,
          tr,
          nr,
          rr,
          or,
          ar,
          ir,
          lr,
          sr,
          ur;
        function cr(e) {
          ((Ct = r._SmaxEnableLogger = e.u),
            (bt = r._SmaxVisualizeStanza = e.v),
            (vt = r._SmaxRunnerErrorFree = e.w),
            (St = r._SmaxVisualizedStanzaFree = e.x),
            (Rt = r._SmaxManualRunnerBuilderCreate = e.z),
            (Lt = r._SmaxRunnerBuilderAddDefaultIdentityName = e.A),
            (Et = r._SmaxRunnerBuilderAddDeviceJid = e.B),
            (kt = r._SmaxRunnerBuilderAddFileRepo = e.C),
            (It = r._SmaxRunnerBuilderAddIdentityFolder = e.D),
            (Tt = r._SmaxRunnerBuilderAddLidUserJid = e.E),
            (Dt = r._SmaxRunnerBuilderAddMockFile = e.F),
            (xt = r._SmaxRunnerBuilderAddResponseMapping = e.G),
            ($t = r._SmaxRunnerBuilderAddRunnerMode = e.H),
            (Pt = r._SmaxRunnerBuilderAddStoredMutationsProvider = e.I),
            (Nt = r._SmaxRunnerBuilderAddVariable = e.J),
            (Mt = r._SmaxRunnerBuilderBuild = e.K),
            (wt = r._SmaxRunnerBuilderFree = e.L),
            (At = r._SmaxRunnerBuilderSetDictionaryVersion = e.M),
            (Ft = r._SmaxRunnerSequenceCollectionViewFree = e.N),
            (Ot = r._SmaxAutomaticMockRunnerMatchServerStanza = e.O),
            (Bt = r._SmaxAutomaticMockRunnerSend = e.P),
            (Wt = r._SmaxAutomaticMockRunnerStart = e.Q),
            (qt = r._SmaxRunnerPreKeyBundleFree = e.R),
            (Ut = r._SmaxRunnerEventsCount = e.S),
            (Vt = r._SmaxRunnerEventsFree = e.T),
            (Ht = r._SmaxRunnerEventsGetEventType = e.U),
            (Gt = r._SmaxRunnerEventsGetInjectionEvent = e.V),
            (zt = r._SmaxRunnerEventsGetInjectionToServerEvent = e.W),
            (jt = r._SmaxRunnerEventsGetMockCompletedEvent = e.X),
            (Kt = r._SmaxRunnerEventsGetMockRequestMatchedEvent = e.Y),
            (Qt = r._SmaxRunnerEventsGetSequenceCompletedEvent = e.Z),
            (Xt = r._SmaxFlipperPluginBackendCreate = e._),
            (Yt = r._SmaxFlipperPluginBackendFree = e.$),
            (Jt = r._SmaxFlipperPluginBackendFreeResponse = e.aa),
            (Zt = r._SmaxFlipperPluginBackendHandleRpc = e.ba),
            (en = r._SmaxManualMockRunnerNext = e.ca),
            (tn = r._SmaxManualMockRunnerStart = e.da),
            (nn = r._SmaxManualMockRunnerStartAndInject = e.ea),
            (rn = r._SmaxBinaryStanzaConnectionCreate = e.fa),
            (on = r._SmaxBinaryStanzaFree = e.ga),
            (an = r._SmaxBinaryStanzaReaderFree = e.ha),
            (ln = r._SmaxBinaryStanzaReaderNextStanzaBytes = e.ia),
            (sn = r._SmaxBinaryStanzaWriterFree = e.ja),
            (un = r._SmaxBinaryStanzaWriterWriteStanzaBytes = e.ka),
            (cn = r._SmaxDisableLocationReporting = e.la),
            (dn = r._SmaxEventReaderCreate = e.ma),
            (mn = r._SmaxEventReaderFree = e.na),
            (pn = r._SmaxEventReaderNextEvent = e.oa),
            (_n = r._SmaxFlipperConnectionConnect = e.pa),
            (fn = r._SmaxFlipperConnectionCreate = e.qa),
            (gn = r._SmaxFlipperConnectionFree = e.ra),
            (hn = r._SmaxVisualizeProto = e.sa),
            (yn = r._SmaxVisualizedProtoFree = e.ta),
            (Cn = r._SmaxAutomaticRunnerBuilderCreate = e.ua),
            (bn = r._SmaxMockRunnerAddMockFile = e.va),
            (vn = r._SmaxMockRunnerAddResponseMapping = e.wa),
            (Sn = r._SmaxMockRunnerAddSyncdKey = e.xa),
            (Rn = r._SmaxMockRunnerComplete = e.ya),
            (Ln = r._SmaxMockRunnerDeregisterListener = e.za),
            (En = r._SmaxMockRunnerFree = e.Aa),
            (kn = r._SmaxMockRunnerGetPaymentsMockNotificationsFeatures = e.Ba),
            (In = r._SmaxMockRunnerGetPreKeyBundleForIdentity = e.Ca),
            (Tn = r._SmaxMockRunnerGetRunnerMode = e.Da),
            (Dn = r._SmaxMockRunnerGetSequenceCollection = e.Ea),
            (xn = r._SmaxMockRunnerMatchStanza = e.Fa),
            ($n = r._SmaxMockRunnerOverrideFunction = e.Ga),
            (Pn = r._SmaxMockRunnerProcessPreKeyBundle = e.Ha),
            (Nn = r._SmaxMockRunnerProcessPreKeyBundleByAddress = e.Ia),
            (Mn = r._SmaxMockRunnerRegisterListener = e.Ja),
            (wn = r._SmaxMockRunnerSetAddressName = e.Ka),
            (An = r._SmaxMockRunnerSetDefaultIdentityName = e.La),
            (Fn = r._SmaxMockRunnerSetDeviceJID = e.Ma),
            (On = r._SmaxMockRunnerSetLidUserJID = e.Na),
            (Bn = r._SmaxMockRunnerSetRunnerMode = e.Oa),
            (Wn = r._SmaxMockRunnerSetVariable = e.Pa),
            (qn = r._SmaxPaymentsMockNotificationsAttributeCount = e.Qa),
            (Un = r._SmaxPaymentsMockNotificationsCount = e.Ra),
            (Vn = r._SmaxPaymentsMockNotificationsFree = e.Sa),
            (Hn = r._SmaxPaymentsMockNotificationsGetAttributes = e.Ta),
            (Gn = r._free = e.Ua),
            (zn = r._malloc = e.Va),
            (jn = e.Wa),
            (Kn = e.Xa),
            (Qn = e.Ya),
            (Xn = e.Za),
            (Yn = e._a),
            (Jn = e.$a),
            (Zn = e.ab),
            (er = e.dynCall_jii),
            (tr = e.dynCall_vij),
            (nr = e.dynCall_iij),
            (rr = e.dynCall_viij),
            (or = e.dynCall_viijj),
            (ar = e.dynCall_jiii),
            (ir = sr = e.s),
            (lr = ur = e.y));
        }
        var dr = {
          a: X,
          g: Ie,
          c: Te,
          n: xe,
          o: $e,
          p: Pe,
          f: Ne,
          q: Me,
          i: we,
          j: qe,
          b: Ae,
          l: Ve,
          k: je,
          r: Ke,
          h: Qe,
          d: Ye,
          e: Ze,
          m: et,
        };
        function mr() {
          if (he > 0) {
            ye = mr;
            return;
          }
          if (he > 0) {
            ye = mr;
            return;
          }
          function e() {
            ((r.calledRun = !0), !_ && (T(), f == null || f(r), void 0));
          }
          e();
        }
        var pr;
        return (
          (pr = await O()),
          mr(),
          E
            ? (n = r)
            : (n = new Promise(function (e, t) {
                ((f = e), (g = t));
              })),
          n
        );
      };
    })();
    typeof i == "object" && typeof a == "object"
      ? ((a.exports = e), (a.exports.default = e))
      : typeof define == "function" &&
        define.amd &&
        define([], function () {
          return e;
        });
  },
  null,
);
