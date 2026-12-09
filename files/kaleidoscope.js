__d(
  "kaleidoscope",
  ["WAWasmJcoRuntime"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e,
      l = (e = n("WAWasmJcoRuntime")).createNewCurrentImplicitThread,
      s = e.getCurrentTask,
      u = e.guardCannotLeave,
      c = e.initializeAsyncSubtaskClass,
      d = e.initializeAsyncTaskClass,
      m = e.initializeAsyncThreadClass,
      p = e.initializeCurrentComponentIdxs,
      _ = e.initializeCurrentTaskIds,
      f = e.initializeCurrentTaskMayBlock,
      g = e.initializeTasksByComponent,
      h = e.lowerImport,
      y = e.lowerImportBackwardsCompat,
      C = e.subtaskCancel,
      b = e.subtaskDrop,
      v = e.checkIdle,
      S = e.getOrCreateAsyncState,
      R = e.guardMayLeave,
      L = e.guardTrap,
      E = e.initializeComponentAsyncStateClass,
      k = e.initializeComponentAsyncStates,
      I = e.initializeCoreTrapMessages,
      T = e.initializeInstanceFlags,
      D = e.initializeStoreAsyncState,
      x = e.initializeStoreTrap,
      $ = e.postReturnTrap,
      P = e.reportTrap,
      N = e.stopInstance,
      M = e.trackHostOperation,
      w = e.whenIdle,
      A = e.requireValidNumericPrimitive,
      F = e.toInt64,
      O = e.toUint32,
      B = e.toUint64,
      W = e.clearCurrentTaskMeta,
      q = e.conditionalSuspending1I32ToI32,
      U = e.conditionalSuspending2I32ToI32,
      V = e.fetchCompile,
      H = e.finalizationRegistryCreate,
      G = e.getCurrentTaskMeta,
      z = e.getErrorPayload,
      j = e.initializeAsyncDeterminism,
      K = e.initializeAsyncEventCodes,
      Q = e.initializeBufferManager,
      X = e.initializeBufferManagerClass,
      Y = e.initializeComponentMemoryMap,
      J = e.initializeConditionalSuspendingWasm,
      Z = e.initializeEndianness,
      ee = e.initializeFileCompileCache,
      te = e.initializeHasOwnProperty,
      ne = e.initializeManagedBufferClass,
      re = e.initializeReadableStream,
      oe = e.initializeRepTableClass,
      ae = e.initializeRuntimeErrorConstructor,
      ie = e.initializeSymbolAsyncIterator,
      le = e.initializeSymbolCabiDispose,
      se = e.initializeSymbolDispose,
      ue = e.initializeSymbolIterator,
      ce = e.initializeSymbolResourceHandle,
      de = e.initializeSymbolResourceRep,
      me = e.initializeTaskRegisters,
      pe = e.registerMemory,
      _e = e.setCurrentTaskMeta,
      fe = e.suspendingImport,
      ge = e.withCurrentTaskMeta,
      he = e.withCurrentTaskMetaAsync,
      ye = e.createFuture,
      Ce = e.futureDropReadable,
      be = e.futureRead,
      ve = e.genFutureHostInjectFn,
      Se = e.initializeFutureEndClass,
      Re = e.initializeFutureReadableEndClass,
      Le = e.initializeFutureTables,
      Ee = e.initializeFutureValueClass,
      ke = e.initializeFutureWritableEndClass,
      Ie = e.initializeFutures,
      Te = e.initializeInternalFutureClass,
      De = e.initializeNestedFutureSymbol,
      xe = e.isFutureLowerableObject,
      $e = e.dataView,
      Pe = e.emptyFunc,
      Ne = e.initializeDataViewCache,
      Me = e.maybeSyncGenerator,
      we = e.decodeUtf8,
      Ae = e.initializeLiftVariant,
      Fe = e.liftFlatBorrow,
      Oe = e.liftFlatEnum,
      Be = e.liftFlatOption,
      We = e.liftFlatResult,
      qe = e.liftFlatStream,
      Ue = e.liftFlatStringAny,
      Ve = e.liftFlatU64,
      He = e.liftFlatU8,
      Ge = e.liftFlatVariant,
      ze = e.lowerFlatEnum,
      je = e.lowerFlatFlags,
      Ke = e.lowerFlatFuture,
      Qe = e.lowerFlatList,
      Xe = e.lowerFlatOption,
      Ye = e.lowerFlatOwn,
      Je = e.lowerFlatRecord,
      Ze = e.lowerFlatResult,
      et = e.lowerFlatS64,
      tt = e.lowerFlatStream,
      nt = e.lowerFlatStringAny,
      rt = e.lowerFlatTuple,
      ot = e.lowerFlatU32,
      at = e.lowerFlatU64,
      it = e.lowerFlatU8,
      lt = e.lowerFlatVariant,
      st = e.callDestructor,
      ut = e.initializeCurrentBorrows,
      ct = e.initializeHandleIndexSpaces,
      dt = e.initializeHandleTables,
      mt = e.initializeResourceScopeCounter,
      pt = e.initializeResourceScopeTasks,
      _t = e.tableCreateOwn,
      ft = e.tableFlag,
      gt = e.tableGet,
      ht = e.tableOwn,
      yt = e.tableRemove,
      Ct = e.createStream,
      bt = e.genReadFnFromLowerableStream,
      vt = e.genStreamHostInjectFn,
      St = e.initializeExternalStreamClass,
      Rt = e.initializeHostStreamClass,
      Lt = e.initializeInternalStreamClass,
      Et = e.initializePendingValueQueueClass,
      kt = e.initializeStreamEndClass,
      It = e.initializeStreamReadableEndClass,
      Tt = e.initializeStreamTables,
      Dt = e.initializeStreamWritableEndClass,
      xt = e.initializeStreams,
      $t = e.streamCancelRead,
      Pt = e.streamCancelWrite,
      Nt = e.streamDropReadable,
      Mt = e.streamDropWritable,
      wt = e.streamNew,
      At = e.streamNewFromLift,
      Ft = e.streamRead,
      Ot = e.streamWrite,
      Bt = e.initializeUtf16Decoder,
      Wt = e.initializeUtf16Encoding,
      qt = e.initializeUtf8Decoder,
      Ut = e.initializeUtf8Encoder,
      Vt = e.utf8Encode,
      Ht = e.utf8EncodeAsync,
      Gt = e.initializeWaitableClass,
      zt = e.initializeWaitableSetClass,
      jt = e.waitableJoin,
      Kt = e.waitableSetDrop,
      Qt = e.waitableSetNew,
      Xt = e.waitableSetPoll,
      Yt = e.waitableSetWait;
    function Jt(e, t, n, r) {
      var o,
        a,
        i,
        V =
          (o =
            r == null || (a = r.shim) == null || (a = a.globals) == null
              ? void 0
              : a.WebAssembly) != null
            ? o
            : globalThis.WebAssembly;
      if (n === void 0) {
        if (V === void 0)
          throw Error(
            "no WebAssembly implementation is available: pass instantiateCore or options.shim.globals.WebAssembly",
          );
        n = function (t, n) {
          return V.instantiate(t, n);
        };
      }
      var Jt = Ne(),
        Zt = { strict: !1 },
        en = qt(),
        tn = Ut(),
        nn = ct(),
        rn = { RuntimeError: V.RuntimeError },
        on = pt(),
        an = { RuntimeError: V.RuntimeError, indexSpaces: nn, scopeTasks: on },
        ln = ut(),
        sn = me(),
        un = k(),
        cn = Gt(),
        dn = oe(rn),
        mn = T(),
        pn = x((i = r == null ? void 0 : r.onTrap) != null ? i : null),
        _n = I({
          unreachable: "wasm trap: wasm `unreachable` instruction executed",
          "memory access out of bounds":
            "wasm trap: out of bounds memory access",
          "divide by zero": "wasm trap: integer divide by zero",
          "remainder by zero": "wasm trap: integer divide by zero",
          "divide result unrepresentable": "wasm trap: integer overflow",
          "float unrepresentable in integer range":
            "wasm trap: invalid conversion to integer",
          "table index is out of bounds":
            "wasm trap: undefined element: out of bounds table access",
          "function signature mismatch":
            "wasm trap: indirect call type mismatch",
          "call stack exhausted": "wasm trap: call stack exhausted",
        }),
        fn = { RuntimeError: V.RuntimeError, messages: _n },
        gn = D(),
        hn = {
          RuntimeError: V.RuntimeError,
          storeTrap: pn,
          storeAsyncState: gn,
          asyncState: un,
        },
        yn = {
          asyncState: un,
          ComponentAsyncState: E({
            RuntimeError: V.RuntimeError,
            RepTable: dn,
            indexSpaces: nn,
            instanceFlags: mn,
            storeTrap: pn,
            normalization: fn,
            cannotEnter: "wasm trap: cannot enter component instance",
            deadlock: hn,
            Waitable: cn,
            reportTrap: function (t) {
              return P(Kr, t);
            },
            checkIdle: function () {
              return v(jr);
            },
          }),
        },
        Cn = Y(),
        bn = se(),
        vn = c({
          RuntimeError: V.RuntimeError,
          lookup: yn,
          memories: Cn,
          disposeSymbol: bn,
        }),
        Sn = {
          RuntimeError: V.RuntimeError,
          lookup: yn,
          stackOverflow: "wasm trap: call stack exhausted",
          uncaughtException:
            "wasm trap: uncaught exception propagated out of component",
        },
        Rn = { RuntimeError: V.RuntimeError, registers: sn, lookup: yn },
        Ln = ae(V),
        En = K(),
        kn = j("random"),
        In = mt(),
        Tn = g(),
        Dn = _(),
        xn = p(),
        $n = {
          tasks: Tn,
          taskIds: Dn,
          componentIdxs: xn,
          checkIdle: function () {
            return v(jr);
          },
        },
        Pn = Ee(bn),
        Nn = d({
          RuntimeError: Ln,
          postReturn: Sn,
          traps: Rn,
          AsyncSubtask: vn,
          Waitable: cn,
          lookup: yn,
          events: En,
          determinism: kn,
          scopeCounter: In,
          scopeTasks: on,
          storeTrap: pn,
          clearing: $n,
          registers: sn,
          FutureValue: Pn,
        }),
        Mn = {
          AsyncTask: Nn,
          AsyncThread: m({ lookup: yn, registers: sn, traps: Rn }),
          tasks: Tn,
          taskIds: Dn,
          componentIdxs: xn,
        },
        wn = { storeTrap: pn, registers: sn, creation: Mn },
        An = { lookup: yn, registers: sn },
        Fn = { lookup: yn, AsyncSubtask: vn, RuntimeError: V.RuntimeError },
        On = { tasks: Tn, registers: sn },
        Bn = {
          tasks: Tn,
          registers: sn,
          lookup: yn,
          AsyncSubtask: vn,
          RuntimeError: V.RuntimeError,
        },
        Wn = zt(En),
        qn = { RuntimeError: V.RuntimeError, instanceFlags: mn },
        Un = {
          tasks: Tn,
          registers: sn,
          lookup: yn,
          AsyncTask: Nn,
          mayLeave: qn,
          events: En,
        },
        Vn = {
          tasks: Tn,
          registers: sn,
          lookup: yn,
          creation: Mn,
          mayLeave: qn,
          events: En,
        },
        Hn = f(V !== void 0 && { Global: V.Global }),
        Gn = { lookup: yn, WaitableSet: Wn },
        zn = {
          RuntimeError: V.RuntimeError,
          lookup: yn,
          WaitableSet: Wn,
          taskLookup: On,
        },
        jn = {
          RuntimeError: V.RuntimeError,
          lookup: yn,
          WaitableSet: Wn,
          taskLookup: On,
          events: En,
        },
        Kn = {
          RuntimeError: V.RuntimeError,
          lookup: yn,
          WaitableSet: Wn,
          taskLookup: On,
        },
        Qn = {
          RuntimeError: V.RuntimeError,
          lookup: yn,
          Waitable: cn,
          WaitableSet: Wn,
        },
        Xn = { RuntimeError: Ln, utf8: en, utf16: Bt() },
        Yn = Ae(),
        Jn = dt(),
        Zn = {
          RuntimeError: V.RuntimeError,
          indexSpaces: nn,
          scopeTasks: on,
          tables: Jn,
        },
        er = ne(Zn),
        tr = X(er),
        nr = Q(tr),
        rr = {
          RuntimeError: V.RuntimeError,
          storeTrap: pn,
          storeAsyncState: gn,
          asyncState: un,
          symbolDispose: bn,
        },
        or = kt({
          RuntimeError: Ln,
          ManagedBuffer: er,
          buffers: nr,
          events: En,
          taskLookup: On,
          tracking: rr,
        }),
        ar = Tt(),
        ir = { StreamEnd: or, RuntimeError: Ln, tables: ar, lookup: yn },
        lr = ie(),
        sr = de(),
        ur = St({
          disposeSymbol: bn,
          asyncIteratorSymbol: lr,
          resourceRep: sr,
        }),
        cr = {
          RuntimeError: Ln,
          lookup: yn,
          tables: ar,
          StreamEnd: or,
          Stream: ur,
        },
        dr = { utf8: tn, utf16: Wt() },
        mr = { numeric: Zt, littleEndian: Z() },
        pr = { asBigInt: !1 },
        _r = Ie(dn),
        fr = De(),
        gr = Se(En, rr),
        hr = Re({
          RuntimeError: Ln,
          FutureEnd: gr,
          FutureValue: Pn,
          buffers: nr,
          events: En,
          lookup: yn,
          storeTrap: pn,
        }),
        yr = ke({
          RuntimeError: Ln,
          FutureEnd: gr,
          FutureValue: Pn,
          buffers: nr,
          events: En,
        }),
        Cr = Te({ FutureReadableEnd: hr, FutureWritableEnd: yr }),
        br = Le(),
        vr = { InternalFuture: Cr, futures: _r, tables: br },
        Sr = te(),
        Rr = {
          nestedSymbol: fr,
          hasOwnProperty: Sr,
          disposeSymbol: bn,
          tracking: rr,
        },
        Lr = {
          numeric: Zt,
          lookup: yn,
          resourceRep: sr,
          nestedSymbol: fr,
          futures: _r,
          creation: vr,
          injection: Rr,
        },
        Er = xt(dn),
        kr = It({
          RuntimeError: Ln,
          StreamEnd: or,
          ManagedBuffer: er,
          buffers: nr,
          events: En,
          lookup: yn,
        }),
        Ir = Dt({
          RuntimeError: Ln,
          StreamEnd: or,
          ManagedBuffer: er,
          buffers: nr,
          events: En,
          lookup: yn,
        }),
        Tr = Lt({ StreamReadableEnd: kr, StreamWritableEnd: Ir }),
        Dr = ue(),
        xr = re(ReadableStream),
        $r = {
          Stream: ur,
          asyncIteratorSymbol: lr,
          iteratorSymbol: Dr,
          ReadableStream: xr,
        },
        Pr = { InternalStream: Tr, streams: Er, tables: ar },
        Nr = { lowerable: $r, disposeSymbol: bn },
        Mr = { PendingValueQueue: Et(rr) },
        wr = {
          numeric: Zt,
          lookup: yn,
          resourceRep: sr,
          streams: Er,
          InternalStream: Tr,
          lowerable: $r,
          creation: Pr,
          source: Nr,
          injection: Mr,
        },
        Ar = { taskLookup: On, lookup: yn, creation: Pr },
        Fr = {
          HostStream: Rt({ RuntimeError: Ln, ends: ir, Stream: ur }),
          streams: Er,
        },
        Or = {
          RuntimeError: Ln,
          lookup: yn,
          ends: ir,
          ManagedBuffer: er,
          events: En,
          StreamEnd: kr,
        },
        Br = {
          RuntimeError: Ln,
          lookup: yn,
          ends: ir,
          ManagedBuffer: er,
          events: En,
          StreamEnd: Ir,
        },
        Wr = {
          RuntimeError: Ln,
          lookup: yn,
          ends: ir,
          taskLookup: On,
          events: En,
          StreamEnd: kr,
        },
        qr = {
          RuntimeError: Ln,
          lookup: yn,
          ends: ir,
          taskLookup: On,
          events: En,
          StreamEnd: Ir,
        },
        Ur = { RuntimeError: Ln, ends: ir, taskLookup: On, StreamEnd: kr },
        Vr = { RuntimeError: Ln, ends: ir, taskLookup: On, StreamEnd: Ir },
        Hr = {
          RuntimeError: Ln,
          lookup: yn,
          taskLookup: On,
          ends: { FutureEnd: gr, RuntimeError: Ln, tables: br, lookup: yn },
          events: En,
          Base: gr,
          FutureEnd: hr,
        },
        Gr = {
          RuntimeError: Ln,
          tables: { FutureEnd: gr, RuntimeError: Ln, tables: br, lookup: yn },
          FutureEnd: hr,
        },
        zr = {
          RuntimeError: V.RuntimeError,
          storeTrap: pn,
          storeAsyncState: gn,
          asyncState: un,
          tasks: Tn,
          symbolDispose: bn,
          RepTable: dn,
          channels: [Er, _r],
        },
        jr = { storeTrap: pn, storeAsyncState: gn, tasks: Tn },
        Kr = { RuntimeError: V.RuntimeError, storeTrap: pn, normalization: fn },
        Qr = { WebAssembly: V, nodejsCompat: !0, fileCache: ee(!0) },
        Xr = le(),
        Yr = ce(),
        Jr = {
          registers: sn,
          RuntimeError: V.RuntimeError,
          mayLeave: qn,
          traps: Rn,
          states: yn,
          threadLookup: An,
          mayBlock: Hn,
        },
        Zr = J(),
        eo = { WebAssembly: V, modules: Zr };
      if (!e) throw new Error("getCoreModule callback is required");
      var to = e("kaleidoscope.core.wasm");
      Promise.resolve(to).catch(function () {});
      var no = e("kaleidoscope.core2.wasm");
      Promise.resolve(no).catch(function () {});
      var ro = e("kaleidoscope.core3.wasm");
      Promise.resolve(ro).catch(function () {});
      var oo = t["wasi:cli/environment"].getArguments;
      if (oo === void 0) {
        var ao = Error(
          "unexpectedly undefined instance import 'getArguments', was 'getArguments' available at instantiation?",
        );
        throw (ao.toString(), ao);
      }
      var io = t["wasi:cli/exit"].exitWithCode;
      if (io === void 0) {
        var lo = Error(
          "unexpectedly undefined instance import 'exitWithCode', was 'exitWithCode' available at instantiation?",
        );
        throw (lo.toString(), lo);
      }
      var so = t["wasi:cli/stderr"].writeViaStream;
      if (so === void 0) {
        var uo = Error(
          "unexpectedly undefined instance import 'writeViaStream$1', was 'writeViaStream' available at instantiation?",
        );
        throw (uo.toString(), uo);
      }
      var co = t["wasi:cli/stdin"].readViaStream;
      if (co === void 0) {
        var mo = Error(
          "unexpectedly undefined instance import 'readViaStream', was 'readViaStream' available at instantiation?",
        );
        throw (mo.toString(), mo);
      }
      var po = t["wasi:cli/stdout"].writeViaStream;
      if (po === void 0) {
        var _o = Error(
          "unexpectedly undefined instance import 'writeViaStream', was 'writeViaStream' available at instantiation?",
        );
        throw (_o.toString(), _o);
      }
      var fo = t["wasi:cli/terminal-input"].TerminalInput;
      if (fo === void 0) {
        var go = Error(
          "unexpectedly undefined instance import 'TerminalInput', was 'TerminalInput' available at instantiation?",
        );
        throw (go.toString(), go);
      }
      var ho = t["wasi:cli/terminal-output"].TerminalOutput;
      if (ho === void 0) {
        var yo = Error(
          "unexpectedly undefined instance import 'TerminalOutput', was 'TerminalOutput' available at instantiation?",
        );
        throw (yo.toString(), yo);
      }
      var Co = t["wasi:cli/terminal-stderr"].getTerminalStderr;
      if (Co === void 0) {
        var bo = Error(
          "unexpectedly undefined instance import 'getTerminalStderr', was 'getTerminalStderr' available at instantiation?",
        );
        throw (bo.toString(), bo);
      }
      var vo = t["wasi:cli/terminal-stdin"].getTerminalStdin;
      if (vo === void 0) {
        var So = Error(
          "unexpectedly undefined instance import 'getTerminalStdin', was 'getTerminalStdin' available at instantiation?",
        );
        throw (So.toString(), So);
      }
      var Ro = t["wasi:cli/terminal-stdout"].getTerminalStdout;
      if (Ro === void 0) {
        var Lo = Error(
          "unexpectedly undefined instance import 'getTerminalStdout', was 'getTerminalStdout' available at instantiation?",
        );
        throw (Lo.toString(), Lo);
      }
      var Eo = t["wasi:clocks/monotonic-clock"].waitFor;
      if (Eo === void 0) {
        var ko = Error(
          "unexpectedly undefined instance import 'waitFor', was 'waitFor' available at instantiation?",
        );
        throw (ko.toString(), ko);
      }
      var Io = t["wasi:filesystem/preopens"].getDirectories;
      if (Io === void 0) {
        var To = Error(
          "unexpectedly undefined instance import 'getDirectories', was 'getDirectories' available at instantiation?",
        );
        throw (To.toString(), To);
      }
      var Do = t["wasi:filesystem/types"].Descriptor;
      if (Do === void 0) {
        var xo = Error(
          "unexpectedly undefined instance import 'Descriptor', was 'Descriptor' available at instantiation?",
        );
        throw (xo.toString(), xo);
      }
      var $o = t["wasi:random/insecure-seed"].getInsecureSeed;
      if ($o === void 0) {
        var Po = Error(
          "unexpectedly undefined instance import 'getInsecureSeed', was 'getInsecureSeed' available at instantiation?",
        );
        throw (Po.toString(), Po);
      }
      var No = (function* () {
          var e, t, r, o, a;
          ((Zr._conditionalSuspending1I32ToI32 = new V.Module(
            new Uint8Array([
              0, 97, 115, 109, 1, 0, 0, 0, 1, 6, 1, 96, 1, 127, 1, 127, 2, 17,
              2, 0, 4, 102, 97, 115, 116, 0, 0, 0, 4, 115, 108, 111, 119, 0, 0,
              3, 2, 1, 0, 7, 7, 1, 3, 114, 117, 110, 0, 2, 10, 25, 1, 23, 1, 1,
              127, 32, 0, 16, 0, 34, 1, 65, 126, 71, 4, 127, 32, 1, 5, 32, 0,
              16, 1, 11, 11,
            ]),
          )),
            (Zr._conditionalSuspending2I32ToI32 = new V.Module(
              new Uint8Array([
                0, 97, 115, 109, 1, 0, 0, 0, 1, 7, 1, 96, 2, 127, 127, 1, 127,
                2, 17, 2, 0, 4, 102, 97, 115, 116, 0, 0, 0, 4, 115, 108, 111,
                119, 0, 0, 3, 2, 1, 0, 7, 7, 1, 3, 114, 117, 110, 0, 2, 10, 29,
                1, 27, 1, 1, 127, 32, 0, 32, 1, 16, 0, 34, 2, 65, 127, 71, 4,
                127, 32, 2, 5, 32, 0, 32, 1, 16, 1, 11, 11,
              ]),
            )));
          var i = new V.Global({ value: "i32", mutable: !0 }, 1);
          (mn.set(0, i),
            (ar[0] = { componentIdx: 0, table: new dn() }),
            (br[0] = { componentIdx: 0, table: new dn() }),
            (br[1] = { componentIdx: 0, table: new dn() }));
          var c,
            d = function (t) {
              var e,
                n,
                r,
                o,
                a = function () {
                  var e = l(Mn, {
                    componentIdx: -1,
                    isAsync: !1,
                    entryFnName: "exitWithCode",
                    callbackFnName: null,
                    errHandling: "none",
                    callingWasmExport: !1,
                  });
                  ((n = e.task), (r = e.threadID));
                };
              e: {
                var i, u;
                if (
                  ((e =
                    (i = s(
                      On,
                      0,
                      (u = G(sn, 0)) == null ? void 0 : u.taskID,
                    )) == null
                      ? void 0
                      : i.task),
                  !e)
                ) {
                  a();
                  break e;
                }
                if ((a(), (o = e.getLatestSubtask()), !o))
                  throw Error(
                    "Missing subtask (in parent task [" +
                      e.id() +
                      "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                  );
                n.setParentSubtask(o);
              }
              n.enterSync();
              var c;
              try {
                ge(sn, {
                  componentIdx: n.componentIdx(),
                  taskID: n.id(),
                  threadID: r,
                  fn: function () {
                    return M(
                      rr,
                      function () {
                        return io(t & 255);
                      },
                      0,
                    );
                  },
                });
              } catch (e) {
                throw (
                  S(yn, 0).markTrapped(e),
                  n.setErrored(e),
                  n.reject(e),
                  n.exit(),
                  e
                );
              }
              (S(yn, 0).throwIfInterrupted(), n.resolve([c]), n.exit());
            };
          d.fnName = "wasi:cli/exit@0.3.0#exitWithCode";
          var m = function (t) {
            var e = At(Fr, {
                componentIdx: 0,
                streamTableIdx: 0,
                streamEndWaitableIdx: t,
                payloadLiftFn: He,
                payloadLowerFn: it.bind(void 0, Zt),
                payloadTypeSize32: 1,
                payloadTypeAlign32: 1,
              }),
              n,
              r,
              o,
              a,
              i = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !1,
                  entryFnName: "writeViaStream",
                  callbackFnName: null,
                  errHandling: "none",
                  callingWasmExport: !1,
                });
                ((r = e.task), (o = e.threadID));
              };
            e: {
              var u, c;
              if (
                ((n =
                  (u = s(On, 0, (c = G(sn, 0)) == null ? void 0 : c.taskID)) ==
                  null
                    ? void 0
                    : u.task),
                !n)
              ) {
                i();
                break e;
              }
              if ((i(), (a = n.getLatestSubtask()), !a))
                throw Error(
                  "Missing subtask (in parent task [" +
                    n.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              r.setParentSubtask(a);
            }
            r.enterSync();
            var d;
            try {
              d = ge(sn, {
                componentIdx: r.componentIdx(),
                taskID: r.id(),
                threadID: o,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      return po(e);
                    },
                    0,
                  );
                },
              });
            } catch (e) {
              throw (
                S(yn, 0).markTrapped(e),
                r.setErrored(e),
                r.reject(e),
                r.exit(),
                e
              );
            }
            if ((S(yn, 0).throwIfInterrupted(), !xe(d)))
              throw Error("unrecognized future object (not Promise/Thenable)");
            var m = S(yn, 0);
            if (!m) throw Error("missing component state for component [0]");
            for (
              var p = "utf8",
                _,
                f = [],
                g = d,
                h = -1,
                y = 0,
                C = function () {
                  var e = ye(vr, m, {
                      tableIdx: 0,
                      elemMeta: {
                        liftFn: We(Yn, {
                          caseMetas: [
                            ["ok", null, 0, 0, 0, []],
                            [
                              "err",
                              Oe(Yn, {
                                caseMetas: [
                                  ["io", null, 1, 1, 1],
                                  ["illegal-byte-sequence", null, 1, 1, 1],
                                  ["pipe", null, 1, 1, 1],
                                ],
                                variantSize32: 1,
                                variantAlign32: 1,
                                variantPayloadOffset32: 1,
                                variantFlatCount: 1,
                              }),
                              1,
                              1,
                              1,
                              ["i32"],
                            ],
                          ],
                          variantSize32: 2,
                          variantAlign32: 1,
                          variantPayloadOffset32: 1,
                          variantFlatCount: 2,
                          variantPayloadFlatTypes: ["i32"],
                        }),
                        lowerFn: Ze(Zt, {
                          caseMetas: [
                            ["ok", null, 2, 1, 1],
                            [
                              "err",
                              ze(Zt, {
                                caseMetas: [
                                  ["io", null, 1, 1, 1],
                                  ["illegal-byte-sequence", null, 1, 1, 1],
                                  ["pipe", null, 1, 1, 1],
                                ],
                                variantSize32: 1,
                                variantAlign32: 1,
                                variantPayloadOffset32: 1,
                                variantFlatCount: 1,
                              }),
                              2,
                              1,
                              1,
                            ],
                          ],
                          variantSize32: 2,
                          variantAlign32: 1,
                          variantPayloadOffset32: 1,
                          variantFlatCount: 2,
                        }),
                        payloadTypeName: "Result(TypeResultIndex(0))",
                        isNone: !1,
                        isNumeric: !1,
                        isBorrowed: !1,
                        isAsyncValue: !1,
                        flatCount: 2,
                        align32: 1,
                        size32: 2,
                        stringEncoding: p,
                        getReallocFn: void 0,
                      },
                    }),
                    t = e.writeEnd,
                    n = e.writeEndWaitableIdx,
                    r = e.readEnd,
                    o = e.readEndWaitableIdx,
                    a = ve(Rr, {
                      promise: g,
                      stringEncoding: p,
                      hostWriteEnd: t,
                    });
                  r.setHostInjectFn(a);
                  var i = { isInnermost: y === 0, level: y },
                    l = g;
                  ((g = {}),
                    (g[fr] = i),
                    (g.readEndWaitableIdx = o),
                    (g.writeEndWaitableIdx = n),
                    (g.futureTableIdx = 0),
                    (g.componentIdx = 0),
                    (g.then = async function (e, t) {
                      var n;
                      h === 0 ? (n = l) : (h++, (n = f[f.length - (h + 1)]));
                      try {
                        e(await n);
                      } catch (e) {
                        t(e);
                      }
                    }),
                    (_ = r),
                    f.push(g),
                    y--);
                };
              y >= 0;
            )
              C();
            var b = _.waitableIdx();
            return (r.resolve([b]), r.exit(), b);
          };
          m.fnName = "wasi:cli/stdout@0.3.0#writeViaStream";
          var p = function (t) {
            var e = At(Fr, {
                componentIdx: 0,
                streamTableIdx: 0,
                streamEndWaitableIdx: t,
                payloadLiftFn: He,
                payloadLowerFn: it.bind(void 0, Zt),
                payloadTypeSize32: 1,
                payloadTypeAlign32: 1,
              }),
              n,
              r,
              o,
              a,
              i = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !1,
                  entryFnName: "writeViaStream$1",
                  callbackFnName: null,
                  errHandling: "none",
                  callingWasmExport: !1,
                });
                ((r = e.task), (o = e.threadID));
              };
            e: {
              var u, c;
              if (
                ((n =
                  (u = s(On, 0, (c = G(sn, 0)) == null ? void 0 : c.taskID)) ==
                  null
                    ? void 0
                    : u.task),
                !n)
              ) {
                i();
                break e;
              }
              if ((i(), (a = n.getLatestSubtask()), !a))
                throw Error(
                  "Missing subtask (in parent task [" +
                    n.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              r.setParentSubtask(a);
            }
            r.enterSync();
            var d;
            try {
              d = ge(sn, {
                componentIdx: r.componentIdx(),
                taskID: r.id(),
                threadID: o,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      return so(e);
                    },
                    0,
                  );
                },
              });
            } catch (e) {
              throw (
                S(yn, 0).markTrapped(e),
                r.setErrored(e),
                r.reject(e),
                r.exit(),
                e
              );
            }
            if ((S(yn, 0).throwIfInterrupted(), !xe(d)))
              throw Error("unrecognized future object (not Promise/Thenable)");
            var m = S(yn, 0);
            if (!m) throw Error("missing component state for component [0]");
            for (
              var p = "utf8",
                _,
                f = [],
                g = d,
                h = -1,
                y = 0,
                C = function () {
                  var e = ye(vr, m, {
                      tableIdx: 0,
                      elemMeta: {
                        liftFn: We(Yn, {
                          caseMetas: [
                            ["ok", null, 0, 0, 0, []],
                            [
                              "err",
                              Oe(Yn, {
                                caseMetas: [
                                  ["io", null, 1, 1, 1],
                                  ["illegal-byte-sequence", null, 1, 1, 1],
                                  ["pipe", null, 1, 1, 1],
                                ],
                                variantSize32: 1,
                                variantAlign32: 1,
                                variantPayloadOffset32: 1,
                                variantFlatCount: 1,
                              }),
                              1,
                              1,
                              1,
                              ["i32"],
                            ],
                          ],
                          variantSize32: 2,
                          variantAlign32: 1,
                          variantPayloadOffset32: 1,
                          variantFlatCount: 2,
                          variantPayloadFlatTypes: ["i32"],
                        }),
                        lowerFn: Ze(Zt, {
                          caseMetas: [
                            ["ok", null, 2, 1, 1],
                            [
                              "err",
                              ze(Zt, {
                                caseMetas: [
                                  ["io", null, 1, 1, 1],
                                  ["illegal-byte-sequence", null, 1, 1, 1],
                                  ["pipe", null, 1, 1, 1],
                                ],
                                variantSize32: 1,
                                variantAlign32: 1,
                                variantPayloadOffset32: 1,
                                variantFlatCount: 1,
                              }),
                              2,
                              1,
                              1,
                            ],
                          ],
                          variantSize32: 2,
                          variantAlign32: 1,
                          variantPayloadOffset32: 1,
                          variantFlatCount: 2,
                        }),
                        payloadTypeName: "Result(TypeResultIndex(0))",
                        isNone: !1,
                        isNumeric: !1,
                        isBorrowed: !1,
                        isAsyncValue: !1,
                        flatCount: 2,
                        align32: 1,
                        size32: 2,
                        stringEncoding: p,
                        getReallocFn: void 0,
                      },
                    }),
                    t = e.writeEnd,
                    n = e.writeEndWaitableIdx,
                    r = e.readEnd,
                    o = e.readEndWaitableIdx,
                    a = ve(Rr, {
                      promise: g,
                      stringEncoding: p,
                      hostWriteEnd: t,
                    });
                  r.setHostInjectFn(a);
                  var i = { isInnermost: y === 0, level: y },
                    l = g;
                  ((g = {}),
                    (g[fr] = i),
                    (g.readEndWaitableIdx = o),
                    (g.writeEndWaitableIdx = n),
                    (g.futureTableIdx = 0),
                    (g.componentIdx = 0),
                    (g.then = async function (e, t) {
                      var n;
                      h === 0 ? (n = l) : (h++, (n = f[f.length - (h + 1)]));
                      try {
                        e(await n);
                      } catch (e) {
                        t(e);
                      }
                    }),
                    (_ = r),
                    f.push(g),
                    y--);
                };
              y >= 0;
            )
              C();
            var b = _.waitableIdx();
            return (r.resolve([b]), r.exit(), b);
          };
          p.fnName = "wasi:cli/stderr@0.3.0#writeViaStream$1";
          var _ = Me(function* (e) {
            var t,
              n,
              r,
              o,
              a,
              i = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !0,
                  entryFnName: "waitFor",
                  callbackFnName: null,
                  errHandling: "none",
                  callingWasmExport: !1,
                });
                ((r = e.task), (o = e.threadID));
              };
            e: {
              var u, c;
              if (
                ((n =
                  (u = s(On, 0, (c = G(sn, 0)) == null ? void 0 : c.taskID)) ==
                  null
                    ? void 0
                    : u.task),
                !n)
              ) {
                i();
                break e;
              }
              if ((i(), (a = n.getLatestSubtask()), !a))
                throw Error(
                  "Missing subtask (in parent task [" +
                    n.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              r.setParentSubtask(a);
            }
            if (!r.enterHost())
              throw (t = r.isErrored()) != null
                ? t
                : Error("failed to enter task");
            var d;
            try {
              d = yield he(sn, {
                componentIdx: r.componentIdx(),
                taskID: r.id(),
                threadID: o,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      var t,
                        n = Eo(BigInt.asUintN(64, BigInt(e)));
                      return ((t = a) == null || t.setHostPendingResult(n), n);
                    },
                    0,
                  );
                },
              });
            } catch (e) {
              throw (
                S(yn, 0).markTrapped(e),
                r.setErrored(e),
                r.reject(e),
                r.exit(),
                e
              );
            }
            return (S(yn, 0).throwIfInterrupted(), r.resolve([d]), r.exit(), d);
          });
          _.fnName = "wasi:clocks/monotonic-clock@0.3.0#waitFor";
          var f = [ft, 0];
          ((f._createdReps = new Set()),
            (f._componentIdx = 0),
            (f._resourceKind = "host-defined resource"));
          var g = new Map(),
            v = 0;
          (pn.resourceTables.push({ handles: f, captures: g }), (Jn[2] = f));
          var E = function (t, n, r) {
            var e = t,
              o = gt(rn, f, e).rep,
              a = g.get(o);
            (a ||
              ((a = Object.create(Do.prototype)),
              Object.defineProperty(a, Yr, { writable: !0, value: e }),
              Object.defineProperty(a, sr, { writable: !0, value: o })),
              ln.borrows.push(a));
            var i = At(Fr, {
                componentIdx: 0,
                streamTableIdx: 0,
                streamEndWaitableIdx: n,
                payloadLiftFn: He,
                payloadLowerFn: it.bind(void 0, Zt),
                payloadTypeSize32: 1,
                payloadTypeAlign32: 1,
              }),
              u,
              c,
              d,
              m,
              p = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !1,
                  entryFnName: "writeViaStream",
                  callbackFnName: null,
                  errHandling: "none",
                  callingWasmExport: !1,
                });
                ((c = e.task), (d = e.threadID));
              };
            e: {
              var _, h;
              if (
                ((u =
                  (_ = s(On, 0, (h = G(sn, 0)) == null ? void 0 : h.taskID)) ==
                  null
                    ? void 0
                    : _.task),
                !u)
              ) {
                p();
                break e;
              }
              if ((p(), (m = u.getLatestSubtask()), !m))
                throw Error(
                  "Missing subtask (in parent task [" +
                    u.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              c.setParentSubtask(m);
            }
            c.enterSync();
            var y;
            try {
              y = ge(sn, {
                componentIdx: c.componentIdx(),
                taskID: c.id(),
                threadID: d,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      return a.writeViaStream(i, BigInt.asUintN(64, BigInt(r)));
                    },
                    0,
                  );
                },
              });
            } catch (e) {
              throw (
                S(yn, 0).markTrapped(e),
                c.setErrored(e),
                c.reject(e),
                c.exit(),
                e
              );
            }
            S(yn, 0).throwIfInterrupted();
            for (var C of ln.borrows) {
              var b,
                v = (b = C.rsc) != null ? b : C;
              (C.drop && v[Yr] && C.drop(v[Yr]), (v[Yr] = void 0));
            }
            if (((ln.borrows = []), !xe(y)))
              throw Error("unrecognized future object (not Promise/Thenable)");
            var R = S(yn, 0);
            if (!R) throw Error("missing component state for component [0]");
            for (
              var L = "utf8",
                E,
                k = [],
                I = y,
                T = -1,
                D = 0,
                x = function () {
                  var e = ye(vr, R, {
                      tableIdx: 1,
                      elemMeta: {
                        liftFn: We(Yn, {
                          caseMetas: [
                            ["ok", null, 0, 0, 0, []],
                            [
                              "err",
                              Ge(Yn, {
                                caseMetas: [
                                  ["access", null, 0, 0, 0, []],
                                  ["already", null, 0, 0, 0, []],
                                  ["bad-descriptor", null, 0, 0, 0, []],
                                  ["busy", null, 0, 0, 0, []],
                                  ["deadlock", null, 0, 0, 0, []],
                                  ["quota", null, 0, 0, 0, []],
                                  ["exist", null, 0, 0, 0, []],
                                  ["file-too-large", null, 0, 0, 0, []],
                                  ["illegal-byte-sequence", null, 0, 0, 0, []],
                                  ["in-progress", null, 0, 0, 0, []],
                                  ["interrupted", null, 0, 0, 0, []],
                                  ["invalid", null, 0, 0, 0, []],
                                  ["io", null, 0, 0, 0, []],
                                  ["is-directory", null, 0, 0, 0, []],
                                  ["loop", null, 0, 0, 0, []],
                                  ["too-many-links", null, 0, 0, 0, []],
                                  ["message-size", null, 0, 0, 0, []],
                                  ["name-too-long", null, 0, 0, 0, []],
                                  ["no-device", null, 0, 0, 0, []],
                                  ["no-entry", null, 0, 0, 0, []],
                                  ["no-lock", null, 0, 0, 0, []],
                                  ["insufficient-memory", null, 0, 0, 0, []],
                                  ["insufficient-space", null, 0, 0, 0, []],
                                  ["not-directory", null, 0, 0, 0, []],
                                  ["not-empty", null, 0, 0, 0, []],
                                  ["not-recoverable", null, 0, 0, 0, []],
                                  ["unsupported", null, 0, 0, 0, []],
                                  ["no-tty", null, 0, 0, 0, []],
                                  ["no-such-device", null, 0, 0, 0, []],
                                  ["overflow", null, 0, 0, 0, []],
                                  ["not-permitted", null, 0, 0, 0, []],
                                  ["pipe", null, 0, 0, 0, []],
                                  ["read-only", null, 0, 0, 0, []],
                                  ["invalid-seek", null, 0, 0, 0, []],
                                  ["text-file-busy", null, 0, 0, 0, []],
                                  ["cross-device", null, 0, 0, 0, []],
                                  [
                                    "other",
                                    Be(Yn, {
                                      caseMetas: [
                                        ["none", null, 0, 0, 0, []],
                                        [
                                          "some",
                                          Ue.bind(void 0, Xn),
                                          8,
                                          4,
                                          2,
                                          ["i32", "i32"],
                                        ],
                                      ],
                                      variantSize32: 12,
                                      variantAlign32: 4,
                                      variantPayloadOffset32: 4,
                                      variantFlatCount: 3,
                                      variantPayloadFlatTypes: ["i32", "i32"],
                                      payloadMaybeNull: !1,
                                    }),
                                    12,
                                    4,
                                    3,
                                    ["i32", "i32", "i32"],
                                  ],
                                ],
                                variantSize32: 16,
                                variantAlign32: 4,
                                variantPayloadOffset32: 4,
                                variantFlatCount: 4,
                                variantPayloadFlatTypes: ["i32", "i32", "i32"],
                              }),
                              16,
                              4,
                              4,
                              ["i32", "i32", "i32", "i32"],
                            ],
                          ],
                          variantSize32: 20,
                          variantAlign32: 4,
                          variantPayloadOffset32: 4,
                          variantFlatCount: 5,
                          variantPayloadFlatTypes: ["i32", "i32", "i32", "i32"],
                        }),
                        lowerFn: Ze(Zt, {
                          caseMetas: [
                            ["ok", null, 20, 4, 4],
                            [
                              "err",
                              lt(Zt, {
                                caseMetas: [
                                  ["access", null, 0, 0, 0],
                                  ["already", null, 0, 0, 0],
                                  ["bad-descriptor", null, 0, 0, 0],
                                  ["busy", null, 0, 0, 0],
                                  ["deadlock", null, 0, 0, 0],
                                  ["quota", null, 0, 0, 0],
                                  ["exist", null, 0, 0, 0],
                                  ["file-too-large", null, 0, 0, 0],
                                  ["illegal-byte-sequence", null, 0, 0, 0],
                                  ["in-progress", null, 0, 0, 0],
                                  ["interrupted", null, 0, 0, 0],
                                  ["invalid", null, 0, 0, 0],
                                  ["io", null, 0, 0, 0],
                                  ["is-directory", null, 0, 0, 0],
                                  ["loop", null, 0, 0, 0],
                                  ["too-many-links", null, 0, 0, 0],
                                  ["message-size", null, 0, 0, 0],
                                  ["name-too-long", null, 0, 0, 0],
                                  ["no-device", null, 0, 0, 0],
                                  ["no-entry", null, 0, 0, 0],
                                  ["no-lock", null, 0, 0, 0],
                                  ["insufficient-memory", null, 0, 0, 0],
                                  ["insufficient-space", null, 0, 0, 0],
                                  ["not-directory", null, 0, 0, 0],
                                  ["not-empty", null, 0, 0, 0],
                                  ["not-recoverable", null, 0, 0, 0],
                                  ["unsupported", null, 0, 0, 0],
                                  ["no-tty", null, 0, 0, 0],
                                  ["no-such-device", null, 0, 0, 0],
                                  ["overflow", null, 0, 0, 0],
                                  ["not-permitted", null, 0, 0, 0],
                                  ["pipe", null, 0, 0, 0],
                                  ["read-only", null, 0, 0, 0],
                                  ["invalid-seek", null, 0, 0, 0],
                                  ["text-file-busy", null, 0, 0, 0],
                                  ["cross-device", null, 0, 0, 0],
                                  [
                                    "other",
                                    Xe(Zt, {
                                      caseMetas: [
                                        ["none", null, 0, 0, 0],
                                        ["some", nt.bind(void 0, dr), 8, 4, 2],
                                      ],
                                      variantSize32: 12,
                                      variantAlign32: 4,
                                      variantPayloadOffset32: 4,
                                      variantFlatCount: 3,
                                      payloadMaybeNull: !1,
                                    }),
                                    12,
                                    4,
                                    3,
                                  ],
                                ],
                                variantSize32: 16,
                                variantAlign32: 4,
                                variantPayloadOffset32: 4,
                                variantFlatCount: 4,
                              }),
                              20,
                              4,
                              4,
                            ],
                          ],
                          variantSize32: 20,
                          variantAlign32: 4,
                          variantPayloadOffset32: 4,
                          variantFlatCount: 5,
                        }),
                        payloadTypeName: "Result(TypeResultIndex(1))",
                        isNone: !1,
                        isNumeric: !1,
                        isBorrowed: !1,
                        isAsyncValue: !1,
                        flatCount: 5,
                        align32: 4,
                        size32: 20,
                        stringEncoding: L,
                        getReallocFn: void 0,
                      },
                    }),
                    t = e.writeEnd,
                    n = e.writeEndWaitableIdx,
                    r = e.readEnd,
                    o = e.readEndWaitableIdx,
                    a = ve(Rr, {
                      promise: I,
                      stringEncoding: L,
                      hostWriteEnd: t,
                    });
                  r.setHostInjectFn(a);
                  var i = { isInnermost: D === 0, level: D },
                    l = I;
                  ((I = {}),
                    (I[fr] = i),
                    (I.readEndWaitableIdx = o),
                    (I.writeEndWaitableIdx = n),
                    (I.futureTableIdx = 1),
                    (I.componentIdx = 0),
                    (I.then = async function (e, t) {
                      var n;
                      T === 0 ? (n = l) : (T++, (n = k[k.length - (T + 1)]));
                      try {
                        e(await n);
                      } catch (e) {
                        t(e);
                      }
                    }),
                    (E = r),
                    k.push(I),
                    D--);
                };
              D >= 0;
            )
              x();
            var $ = E.waitableIdx();
            return (c.resolve([$]), c.exit(), $);
          };
          E.fnName = "wasi:filesystem/types@0.3.0#writeViaStream";
          var k = function (t, n) {
            var e = t,
              r = gt(rn, f, e).rep,
              o = g.get(r);
            (o ||
              ((o = Object.create(Do.prototype)),
              Object.defineProperty(o, Yr, { writable: !0, value: e }),
              Object.defineProperty(o, sr, { writable: !0, value: r })),
              ln.borrows.push(o));
            var a = At(Fr, {
                componentIdx: 0,
                streamTableIdx: 0,
                streamEndWaitableIdx: n,
                payloadLiftFn: He,
                payloadLowerFn: it.bind(void 0, Zt),
                payloadTypeSize32: 1,
                payloadTypeAlign32: 1,
              }),
              i,
              u,
              c,
              d,
              m = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !1,
                  entryFnName: "appendViaStream",
                  callbackFnName: null,
                  errHandling: "none",
                  callingWasmExport: !1,
                });
                ((u = e.task), (c = e.threadID));
              };
            e: {
              var p, _;
              if (
                ((i =
                  (p = s(On, 0, (_ = G(sn, 0)) == null ? void 0 : _.taskID)) ==
                  null
                    ? void 0
                    : p.task),
                !i)
              ) {
                m();
                break e;
              }
              if ((m(), (d = i.getLatestSubtask()), !d))
                throw Error(
                  "Missing subtask (in parent task [" +
                    i.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              u.setParentSubtask(d);
            }
            u.enterSync();
            var h;
            try {
              h = ge(sn, {
                componentIdx: u.componentIdx(),
                taskID: u.id(),
                threadID: c,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      return o.appendViaStream(a);
                    },
                    0,
                  );
                },
              });
            } catch (e) {
              throw (
                S(yn, 0).markTrapped(e),
                u.setErrored(e),
                u.reject(e),
                u.exit(),
                e
              );
            }
            S(yn, 0).throwIfInterrupted();
            for (var y of ln.borrows) {
              var C,
                b = (C = y.rsc) != null ? C : y;
              (y.drop && b[Yr] && y.drop(b[Yr]), (b[Yr] = void 0));
            }
            if (((ln.borrows = []), !xe(h)))
              throw Error("unrecognized future object (not Promise/Thenable)");
            var v = S(yn, 0);
            if (!v) throw Error("missing component state for component [0]");
            for (
              var R = "utf8",
                L,
                E = [],
                k = h,
                I = -1,
                T = 0,
                D = function () {
                  var e = ye(vr, v, {
                      tableIdx: 1,
                      elemMeta: {
                        liftFn: We(Yn, {
                          caseMetas: [
                            ["ok", null, 0, 0, 0, []],
                            [
                              "err",
                              Ge(Yn, {
                                caseMetas: [
                                  ["access", null, 0, 0, 0, []],
                                  ["already", null, 0, 0, 0, []],
                                  ["bad-descriptor", null, 0, 0, 0, []],
                                  ["busy", null, 0, 0, 0, []],
                                  ["deadlock", null, 0, 0, 0, []],
                                  ["quota", null, 0, 0, 0, []],
                                  ["exist", null, 0, 0, 0, []],
                                  ["file-too-large", null, 0, 0, 0, []],
                                  ["illegal-byte-sequence", null, 0, 0, 0, []],
                                  ["in-progress", null, 0, 0, 0, []],
                                  ["interrupted", null, 0, 0, 0, []],
                                  ["invalid", null, 0, 0, 0, []],
                                  ["io", null, 0, 0, 0, []],
                                  ["is-directory", null, 0, 0, 0, []],
                                  ["loop", null, 0, 0, 0, []],
                                  ["too-many-links", null, 0, 0, 0, []],
                                  ["message-size", null, 0, 0, 0, []],
                                  ["name-too-long", null, 0, 0, 0, []],
                                  ["no-device", null, 0, 0, 0, []],
                                  ["no-entry", null, 0, 0, 0, []],
                                  ["no-lock", null, 0, 0, 0, []],
                                  ["insufficient-memory", null, 0, 0, 0, []],
                                  ["insufficient-space", null, 0, 0, 0, []],
                                  ["not-directory", null, 0, 0, 0, []],
                                  ["not-empty", null, 0, 0, 0, []],
                                  ["not-recoverable", null, 0, 0, 0, []],
                                  ["unsupported", null, 0, 0, 0, []],
                                  ["no-tty", null, 0, 0, 0, []],
                                  ["no-such-device", null, 0, 0, 0, []],
                                  ["overflow", null, 0, 0, 0, []],
                                  ["not-permitted", null, 0, 0, 0, []],
                                  ["pipe", null, 0, 0, 0, []],
                                  ["read-only", null, 0, 0, 0, []],
                                  ["invalid-seek", null, 0, 0, 0, []],
                                  ["text-file-busy", null, 0, 0, 0, []],
                                  ["cross-device", null, 0, 0, 0, []],
                                  [
                                    "other",
                                    Be(Yn, {
                                      caseMetas: [
                                        ["none", null, 0, 0, 0, []],
                                        [
                                          "some",
                                          Ue.bind(void 0, Xn),
                                          8,
                                          4,
                                          2,
                                          ["i32", "i32"],
                                        ],
                                      ],
                                      variantSize32: 12,
                                      variantAlign32: 4,
                                      variantPayloadOffset32: 4,
                                      variantFlatCount: 3,
                                      variantPayloadFlatTypes: ["i32", "i32"],
                                      payloadMaybeNull: !1,
                                    }),
                                    12,
                                    4,
                                    3,
                                    ["i32", "i32", "i32"],
                                  ],
                                ],
                                variantSize32: 16,
                                variantAlign32: 4,
                                variantPayloadOffset32: 4,
                                variantFlatCount: 4,
                                variantPayloadFlatTypes: ["i32", "i32", "i32"],
                              }),
                              16,
                              4,
                              4,
                              ["i32", "i32", "i32", "i32"],
                            ],
                          ],
                          variantSize32: 20,
                          variantAlign32: 4,
                          variantPayloadOffset32: 4,
                          variantFlatCount: 5,
                          variantPayloadFlatTypes: ["i32", "i32", "i32", "i32"],
                        }),
                        lowerFn: Ze(Zt, {
                          caseMetas: [
                            ["ok", null, 20, 4, 4],
                            [
                              "err",
                              lt(Zt, {
                                caseMetas: [
                                  ["access", null, 0, 0, 0],
                                  ["already", null, 0, 0, 0],
                                  ["bad-descriptor", null, 0, 0, 0],
                                  ["busy", null, 0, 0, 0],
                                  ["deadlock", null, 0, 0, 0],
                                  ["quota", null, 0, 0, 0],
                                  ["exist", null, 0, 0, 0],
                                  ["file-too-large", null, 0, 0, 0],
                                  ["illegal-byte-sequence", null, 0, 0, 0],
                                  ["in-progress", null, 0, 0, 0],
                                  ["interrupted", null, 0, 0, 0],
                                  ["invalid", null, 0, 0, 0],
                                  ["io", null, 0, 0, 0],
                                  ["is-directory", null, 0, 0, 0],
                                  ["loop", null, 0, 0, 0],
                                  ["too-many-links", null, 0, 0, 0],
                                  ["message-size", null, 0, 0, 0],
                                  ["name-too-long", null, 0, 0, 0],
                                  ["no-device", null, 0, 0, 0],
                                  ["no-entry", null, 0, 0, 0],
                                  ["no-lock", null, 0, 0, 0],
                                  ["insufficient-memory", null, 0, 0, 0],
                                  ["insufficient-space", null, 0, 0, 0],
                                  ["not-directory", null, 0, 0, 0],
                                  ["not-empty", null, 0, 0, 0],
                                  ["not-recoverable", null, 0, 0, 0],
                                  ["unsupported", null, 0, 0, 0],
                                  ["no-tty", null, 0, 0, 0],
                                  ["no-such-device", null, 0, 0, 0],
                                  ["overflow", null, 0, 0, 0],
                                  ["not-permitted", null, 0, 0, 0],
                                  ["pipe", null, 0, 0, 0],
                                  ["read-only", null, 0, 0, 0],
                                  ["invalid-seek", null, 0, 0, 0],
                                  ["text-file-busy", null, 0, 0, 0],
                                  ["cross-device", null, 0, 0, 0],
                                  [
                                    "other",
                                    Xe(Zt, {
                                      caseMetas: [
                                        ["none", null, 0, 0, 0],
                                        ["some", nt.bind(void 0, dr), 8, 4, 2],
                                      ],
                                      variantSize32: 12,
                                      variantAlign32: 4,
                                      variantPayloadOffset32: 4,
                                      variantFlatCount: 3,
                                      payloadMaybeNull: !1,
                                    }),
                                    12,
                                    4,
                                    3,
                                  ],
                                ],
                                variantSize32: 16,
                                variantAlign32: 4,
                                variantPayloadOffset32: 4,
                                variantFlatCount: 4,
                              }),
                              20,
                              4,
                              4,
                            ],
                          ],
                          variantSize32: 20,
                          variantAlign32: 4,
                          variantPayloadOffset32: 4,
                          variantFlatCount: 5,
                        }),
                        payloadTypeName: "Result(TypeResultIndex(1))",
                        isNone: !1,
                        isNumeric: !1,
                        isBorrowed: !1,
                        isAsyncValue: !1,
                        flatCount: 5,
                        align32: 4,
                        size32: 20,
                        stringEncoding: R,
                        getReallocFn: void 0,
                      },
                    }),
                    t = e.writeEnd,
                    n = e.writeEndWaitableIdx,
                    r = e.readEnd,
                    o = e.readEndWaitableIdx,
                    a = ve(Rr, {
                      promise: k,
                      stringEncoding: R,
                      hostWriteEnd: t,
                    });
                  r.setHostInjectFn(a);
                  var i = { isInnermost: T === 0, level: T },
                    l = k;
                  ((k = {}),
                    (k[fr] = i),
                    (k.readEndWaitableIdx = o),
                    (k.writeEndWaitableIdx = n),
                    (k.futureTableIdx = 1),
                    (k.componentIdx = 0),
                    (k.then = async function (e, t) {
                      var n;
                      I === 0 ? (n = l) : (I++, (n = E[E.length - (I + 1)]));
                      try {
                        e(await n);
                      } catch (e) {
                        t(e);
                      }
                    }),
                    (L = r),
                    E.push(k),
                    T--);
                };
              T >= 0;
            )
              D();
            var x = L.waitableIdx();
            return (u.resolve([x]), u.exit(), x);
          };
          k.fnName = "wasi:filesystem/types@0.3.0#appendViaStream";
          var I,
            T,
            D,
            x,
            P = function (t) {
              var e,
                n,
                r,
                o,
                a = function () {
                  var e = l(Mn, {
                    componentIdx: -1,
                    isAsync: !1,
                    entryFnName: "readViaStream",
                    callbackFnName: null,
                    errHandling: "none",
                    callingWasmExport: !1,
                  });
                  ((n = e.task), (r = e.threadID));
                };
              e: {
                var i, u;
                if (
                  ((e =
                    (i = s(
                      On,
                      0,
                      (u = G(sn, 0)) == null ? void 0 : u.taskID,
                    )) == null
                      ? void 0
                      : i.task),
                  !e)
                ) {
                  a();
                  break e;
                }
                if ((a(), (o = e.getLatestSubtask()), !o))
                  throw Error(
                    "Missing subtask (in parent task [" +
                      e.id() +
                      "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                  );
                n.setParentSubtask(o);
              }
              n.enterSync();
              var c;
              try {
                c = ge(sn, {
                  componentIdx: n.componentIdx(),
                  taskID: n.id(),
                  threadID: r,
                  fn: function () {
                    return M(
                      rr,
                      function () {
                        return co();
                      },
                      0,
                    );
                  },
                });
              } catch (e) {
                throw (
                  S(yn, 0).markTrapped(e),
                  n.setErrored(e),
                  n.reject(e),
                  n.exit(),
                  e
                );
              }
              S(yn, 0).throwIfInterrupted();
              var d = c,
                m = d[0],
                p = d[1];
              if (!(lr in m) && !(Dr in m) && !(m instanceof xr))
                throw Error(
                  "unrecognized stream object (no supported stream protocol)",
                );
              var _ = S(yn, 0);
              if (!_) throw Error("missing component state for component [0]");
              var f = Ct(Pr, _, {
                  tableIdx: 0,
                  elemMeta: {
                    liftFn: He,
                    lowerFn: it.bind(void 0, Zt),
                    payloadTypeName: "U8",
                    isNone: !1,
                    isNumeric: !0,
                    isBorrowed: !1,
                    isAsyncValue: !1,
                    flatCount: 1,
                    align32: 1,
                    size32: 1,
                    stringEncoding: "utf8",
                    getReallocFn: void 0,
                  },
                }),
                g = f.writeEnd,
                h = f.readEnd,
                y = bt(Nr, m),
                C = vt(Mr, { readFn: y, hostWriteEnd: g, readEnd: h });
              (h.setHostInjectFn(C), h.setHostDropFn(y.drop));
              var b = h.waitableIdx();
              if (($e(Jt, T).setInt32((t >>> 0) + 0, b, !0), !xe(p)))
                throw Error(
                  "unrecognized future object (not Promise/Thenable)",
                );
              var v = S(yn, 0);
              if (!v) throw Error("missing component state for component [0]");
              for (
                var R = "utf8",
                  L,
                  E = [],
                  k = p,
                  I = -1,
                  D = 0,
                  x = function () {
                    var e = ye(vr, v, {
                        tableIdx: 0,
                        elemMeta: {
                          liftFn: We(Yn, {
                            caseMetas: [
                              ["ok", null, 0, 0, 0, []],
                              [
                                "err",
                                Oe(Yn, {
                                  caseMetas: [
                                    ["io", null, 1, 1, 1],
                                    ["illegal-byte-sequence", null, 1, 1, 1],
                                    ["pipe", null, 1, 1, 1],
                                  ],
                                  variantSize32: 1,
                                  variantAlign32: 1,
                                  variantPayloadOffset32: 1,
                                  variantFlatCount: 1,
                                }),
                                1,
                                1,
                                1,
                                ["i32"],
                              ],
                            ],
                            variantSize32: 2,
                            variantAlign32: 1,
                            variantPayloadOffset32: 1,
                            variantFlatCount: 2,
                            variantPayloadFlatTypes: ["i32"],
                          }),
                          lowerFn: Ze(Zt, {
                            caseMetas: [
                              ["ok", null, 2, 1, 1],
                              [
                                "err",
                                ze(Zt, {
                                  caseMetas: [
                                    ["io", null, 1, 1, 1],
                                    ["illegal-byte-sequence", null, 1, 1, 1],
                                    ["pipe", null, 1, 1, 1],
                                  ],
                                  variantSize32: 1,
                                  variantAlign32: 1,
                                  variantPayloadOffset32: 1,
                                  variantFlatCount: 1,
                                }),
                                2,
                                1,
                                1,
                              ],
                            ],
                            variantSize32: 2,
                            variantAlign32: 1,
                            variantPayloadOffset32: 1,
                            variantFlatCount: 2,
                          }),
                          payloadTypeName: "Result(TypeResultIndex(0))",
                          isNone: !1,
                          isNumeric: !1,
                          isBorrowed: !1,
                          isAsyncValue: !1,
                          flatCount: 2,
                          align32: 1,
                          size32: 2,
                          stringEncoding: R,
                          getReallocFn: void 0,
                        },
                      }),
                      t = e.writeEnd,
                      n = e.writeEndWaitableIdx,
                      r = e.readEnd,
                      o = e.readEndWaitableIdx,
                      a = ve(Rr, {
                        promise: k,
                        stringEncoding: R,
                        hostWriteEnd: t,
                      });
                    r.setHostInjectFn(a);
                    var i = { isInnermost: D === 0, level: D },
                      l = k;
                    ((k = {}),
                      (k[fr] = i),
                      (k.readEndWaitableIdx = o),
                      (k.writeEndWaitableIdx = n),
                      (k.futureTableIdx = 0),
                      (k.componentIdx = 0),
                      (k.then = async function (e, t) {
                        var n;
                        I === 0 ? (n = l) : (I++, (n = E[E.length - (I + 1)]));
                        try {
                          e(await n);
                        } catch (e) {
                          t(e);
                        }
                      }),
                      (L = r),
                      E.push(k),
                      D--);
                  };
                D >= 0;
              )
                x();
              var $ = L.waitableIdx();
              ($e(Jt, T).setInt32((t >>> 0) + 4, $, !0),
                n.resolve([c]),
                n.exit());
            };
          P.fnName = "wasi:cli/stdin@0.3.0#readViaStream";
          var j = function (t, n, r) {
            var e = t,
              o = gt(rn, f, e).rep,
              a = g.get(o);
            (a ||
              ((a = Object.create(Do.prototype)),
              Object.defineProperty(a, Yr, { writable: !0, value: e }),
              Object.defineProperty(a, sr, { writable: !0, value: o })),
              ln.borrows.push(a));
            var i,
              u,
              c,
              d,
              m = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !1,
                  entryFnName: "readViaStream",
                  callbackFnName: null,
                  errHandling: "none",
                  callingWasmExport: !1,
                });
                ((u = e.task), (c = e.threadID));
              };
            e: {
              var p, _;
              if (
                ((i =
                  (p = s(On, 0, (_ = G(sn, 0)) == null ? void 0 : _.taskID)) ==
                  null
                    ? void 0
                    : p.task),
                !i)
              ) {
                m();
                break e;
              }
              if ((m(), (d = i.getLatestSubtask()), !d))
                throw Error(
                  "Missing subtask (in parent task [" +
                    i.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              u.setParentSubtask(d);
            }
            u.enterSync();
            var h;
            try {
              h = ge(sn, {
                componentIdx: u.componentIdx(),
                taskID: u.id(),
                threadID: c,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      return a.readViaStream(BigInt.asUintN(64, BigInt(n)));
                    },
                    0,
                  );
                },
              });
            } catch (e) {
              throw (
                S(yn, 0).markTrapped(e),
                u.setErrored(e),
                u.reject(e),
                u.exit(),
                e
              );
            }
            S(yn, 0).throwIfInterrupted();
            for (var y of ln.borrows) {
              var C,
                b = (C = y.rsc) != null ? C : y;
              (y.drop && b[Yr] && y.drop(b[Yr]), (b[Yr] = void 0));
            }
            ln.borrows = [];
            var v = h,
              R = v[0],
              L = v[1];
            if (!(lr in R) && !(Dr in R) && !(R instanceof xr))
              throw Error(
                "unrecognized stream object (no supported stream protocol)",
              );
            var E = S(yn, 0);
            if (!E) throw Error("missing component state for component [0]");
            var k = Ct(Pr, E, {
                tableIdx: 0,
                elemMeta: {
                  liftFn: He,
                  lowerFn: it.bind(void 0, Zt),
                  payloadTypeName: "U8",
                  isNone: !1,
                  isNumeric: !0,
                  isBorrowed: !1,
                  isAsyncValue: !1,
                  flatCount: 1,
                  align32: 1,
                  size32: 1,
                  stringEncoding: "utf8",
                  getReallocFn: void 0,
                },
              }),
              I = k.writeEnd,
              D = k.readEnd,
              x = bt(Nr, R),
              $ = vt(Mr, { readFn: x, hostWriteEnd: I, readEnd: D });
            (D.setHostInjectFn($), D.setHostDropFn(x.drop));
            var P = D.waitableIdx();
            if (($e(Jt, T).setInt32((r >>> 0) + 0, P, !0), !xe(L)))
              throw Error("unrecognized future object (not Promise/Thenable)");
            var N = S(yn, 0);
            if (!N) throw Error("missing component state for component [0]");
            for (
              var w = "utf8",
                A,
                F = [],
                O = L,
                B = -1,
                W = 0,
                q = function () {
                  var e = ye(vr, N, {
                      tableIdx: 1,
                      elemMeta: {
                        liftFn: We(Yn, {
                          caseMetas: [
                            ["ok", null, 0, 0, 0, []],
                            [
                              "err",
                              Ge(Yn, {
                                caseMetas: [
                                  ["access", null, 0, 0, 0, []],
                                  ["already", null, 0, 0, 0, []],
                                  ["bad-descriptor", null, 0, 0, 0, []],
                                  ["busy", null, 0, 0, 0, []],
                                  ["deadlock", null, 0, 0, 0, []],
                                  ["quota", null, 0, 0, 0, []],
                                  ["exist", null, 0, 0, 0, []],
                                  ["file-too-large", null, 0, 0, 0, []],
                                  ["illegal-byte-sequence", null, 0, 0, 0, []],
                                  ["in-progress", null, 0, 0, 0, []],
                                  ["interrupted", null, 0, 0, 0, []],
                                  ["invalid", null, 0, 0, 0, []],
                                  ["io", null, 0, 0, 0, []],
                                  ["is-directory", null, 0, 0, 0, []],
                                  ["loop", null, 0, 0, 0, []],
                                  ["too-many-links", null, 0, 0, 0, []],
                                  ["message-size", null, 0, 0, 0, []],
                                  ["name-too-long", null, 0, 0, 0, []],
                                  ["no-device", null, 0, 0, 0, []],
                                  ["no-entry", null, 0, 0, 0, []],
                                  ["no-lock", null, 0, 0, 0, []],
                                  ["insufficient-memory", null, 0, 0, 0, []],
                                  ["insufficient-space", null, 0, 0, 0, []],
                                  ["not-directory", null, 0, 0, 0, []],
                                  ["not-empty", null, 0, 0, 0, []],
                                  ["not-recoverable", null, 0, 0, 0, []],
                                  ["unsupported", null, 0, 0, 0, []],
                                  ["no-tty", null, 0, 0, 0, []],
                                  ["no-such-device", null, 0, 0, 0, []],
                                  ["overflow", null, 0, 0, 0, []],
                                  ["not-permitted", null, 0, 0, 0, []],
                                  ["pipe", null, 0, 0, 0, []],
                                  ["read-only", null, 0, 0, 0, []],
                                  ["invalid-seek", null, 0, 0, 0, []],
                                  ["text-file-busy", null, 0, 0, 0, []],
                                  ["cross-device", null, 0, 0, 0, []],
                                  [
                                    "other",
                                    Be(Yn, {
                                      caseMetas: [
                                        ["none", null, 0, 0, 0, []],
                                        [
                                          "some",
                                          Ue.bind(void 0, Xn),
                                          8,
                                          4,
                                          2,
                                          ["i32", "i32"],
                                        ],
                                      ],
                                      variantSize32: 12,
                                      variantAlign32: 4,
                                      variantPayloadOffset32: 4,
                                      variantFlatCount: 3,
                                      variantPayloadFlatTypes: ["i32", "i32"],
                                      payloadMaybeNull: !1,
                                    }),
                                    12,
                                    4,
                                    3,
                                    ["i32", "i32", "i32"],
                                  ],
                                ],
                                variantSize32: 16,
                                variantAlign32: 4,
                                variantPayloadOffset32: 4,
                                variantFlatCount: 4,
                                variantPayloadFlatTypes: ["i32", "i32", "i32"],
                              }),
                              16,
                              4,
                              4,
                              ["i32", "i32", "i32", "i32"],
                            ],
                          ],
                          variantSize32: 20,
                          variantAlign32: 4,
                          variantPayloadOffset32: 4,
                          variantFlatCount: 5,
                          variantPayloadFlatTypes: ["i32", "i32", "i32", "i32"],
                        }),
                        lowerFn: Ze(Zt, {
                          caseMetas: [
                            ["ok", null, 20, 4, 4],
                            [
                              "err",
                              lt(Zt, {
                                caseMetas: [
                                  ["access", null, 0, 0, 0],
                                  ["already", null, 0, 0, 0],
                                  ["bad-descriptor", null, 0, 0, 0],
                                  ["busy", null, 0, 0, 0],
                                  ["deadlock", null, 0, 0, 0],
                                  ["quota", null, 0, 0, 0],
                                  ["exist", null, 0, 0, 0],
                                  ["file-too-large", null, 0, 0, 0],
                                  ["illegal-byte-sequence", null, 0, 0, 0],
                                  ["in-progress", null, 0, 0, 0],
                                  ["interrupted", null, 0, 0, 0],
                                  ["invalid", null, 0, 0, 0],
                                  ["io", null, 0, 0, 0],
                                  ["is-directory", null, 0, 0, 0],
                                  ["loop", null, 0, 0, 0],
                                  ["too-many-links", null, 0, 0, 0],
                                  ["message-size", null, 0, 0, 0],
                                  ["name-too-long", null, 0, 0, 0],
                                  ["no-device", null, 0, 0, 0],
                                  ["no-entry", null, 0, 0, 0],
                                  ["no-lock", null, 0, 0, 0],
                                  ["insufficient-memory", null, 0, 0, 0],
                                  ["insufficient-space", null, 0, 0, 0],
                                  ["not-directory", null, 0, 0, 0],
                                  ["not-empty", null, 0, 0, 0],
                                  ["not-recoverable", null, 0, 0, 0],
                                  ["unsupported", null, 0, 0, 0],
                                  ["no-tty", null, 0, 0, 0],
                                  ["no-such-device", null, 0, 0, 0],
                                  ["overflow", null, 0, 0, 0],
                                  ["not-permitted", null, 0, 0, 0],
                                  ["pipe", null, 0, 0, 0],
                                  ["read-only", null, 0, 0, 0],
                                  ["invalid-seek", null, 0, 0, 0],
                                  ["text-file-busy", null, 0, 0, 0],
                                  ["cross-device", null, 0, 0, 0],
                                  [
                                    "other",
                                    Xe(Zt, {
                                      caseMetas: [
                                        ["none", null, 0, 0, 0],
                                        ["some", nt.bind(void 0, dr), 8, 4, 2],
                                      ],
                                      variantSize32: 12,
                                      variantAlign32: 4,
                                      variantPayloadOffset32: 4,
                                      variantFlatCount: 3,
                                      payloadMaybeNull: !1,
                                    }),
                                    12,
                                    4,
                                    3,
                                  ],
                                ],
                                variantSize32: 16,
                                variantAlign32: 4,
                                variantPayloadOffset32: 4,
                                variantFlatCount: 4,
                              }),
                              20,
                              4,
                              4,
                            ],
                          ],
                          variantSize32: 20,
                          variantAlign32: 4,
                          variantPayloadOffset32: 4,
                          variantFlatCount: 5,
                        }),
                        payloadTypeName: "Result(TypeResultIndex(1))",
                        isNone: !1,
                        isNumeric: !1,
                        isBorrowed: !1,
                        isAsyncValue: !1,
                        flatCount: 5,
                        align32: 4,
                        size32: 20,
                        stringEncoding: w,
                        getReallocFn: void 0,
                      },
                    }),
                    t = e.writeEnd,
                    n = e.writeEndWaitableIdx,
                    r = e.readEnd,
                    o = e.readEndWaitableIdx,
                    a = ve(Rr, {
                      promise: O,
                      stringEncoding: w,
                      hostWriteEnd: t,
                    });
                  r.setHostInjectFn(a);
                  var i = { isInnermost: W === 0, level: W },
                    l = O;
                  ((O = {}),
                    (O[fr] = i),
                    (O.readEndWaitableIdx = o),
                    (O.writeEndWaitableIdx = n),
                    (O.futureTableIdx = 1),
                    (O.componentIdx = 0),
                    (O.then = async function (e, t) {
                      var n;
                      B === 0 ? (n = l) : (B++, (n = F[F.length - (B + 1)]));
                      try {
                        e(await n);
                      } catch (e) {
                        t(e);
                      }
                    }),
                    (A = r),
                    F.push(O),
                    W--);
                };
              W >= 0;
            )
              q();
            var U = A.waitableIdx();
            ($e(Jt, T).setInt32((r >>> 0) + 4, U, !0),
              u.resolve([h]),
              u.exit());
          };
          j.fnName = "wasi:filesystem/types@0.3.0#readViaStream";
          var K = async function (t, n) {
            var e,
              r = t,
              o = gt(rn, f, r).rep,
              a = g.get(o);
            (a ||
              ((a = Object.create(Do.prototype)),
              Object.defineProperty(a, Yr, { writable: !0, value: r }),
              Object.defineProperty(a, sr, { writable: !0, value: o })),
              ln.borrows.push(a));
            var i,
              u,
              c,
              d,
              m = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !0,
                  entryFnName: "getFlags",
                  callbackFnName: null,
                  errHandling: "result-catch-handler",
                  callingWasmExport: !1,
                });
                ((u = e.task), (c = e.threadID));
              };
            e: {
              var p, _;
              if (
                ((i =
                  (p = s(On, 0, (_ = G(sn, 0)) == null ? void 0 : _.taskID)) ==
                  null
                    ? void 0
                    : p.task),
                !i)
              ) {
                m();
                break e;
              }
              if ((m(), (d = i.getLatestSubtask()), !d))
                throw Error(
                  "Missing subtask (in parent task [" +
                    i.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              u.setParentSubtask(d);
            }
            if (!(await u.enter({ isHost: !0 })))
              throw (e = u.isErrored()) != null
                ? e
                : Error("failed to enter task");
            var h;
            try {
              var y = await he(sn, {
                componentIdx: u.componentIdx(),
                taskID: u.id(),
                threadID: c,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      var e,
                        t = a.getFlags();
                      return ((e = d) == null || e.setHostPendingResult(t), t);
                    },
                    0,
                  );
                },
              });
              h =
                typeof y == "object" && y && (y.tag === "ok" || y.tag === "err")
                  ? y
                  : { tag: "ok", val: y };
            } catch (e) {
              if (S(yn, 0).markTrapped(e)) throw e;
              h = { tag: "err", val: z(Sr, e) };
            }
            S(yn, 0).throwIfInterrupted();
            for (var C of ln.borrows) {
              var b,
                v = (b = C.rsc) != null ? b : C;
              (C.drop && v[Yr] && C.drop(v[Yr]), (v[Yr] = void 0));
            }
            ln.borrows = [];
            var R = h;
            switch (R.tag) {
              case "ok": {
                var L = R.val;
                if (typeof L == "object" && L)
                  !!L.read |
                    0 |
                    (!!L.write << 1) |
                    (!!L.fileIntegritySync << 2) |
                    (!!L.dataIntegritySync << 3) |
                    (!!L.requestedWriteSync << 4) |
                    (!!L.mutateDirectory << 5);
                else if (L != null)
                  throw TypeError(
                    "only an object, undefined or null can be converted to flags",
                  );
                break;
              }
              case "err":
                var E = R.val;
                switch (E.tag) {
                  case "access":
                    break;
                  case "already":
                    break;
                  case "bad-descriptor":
                    break;
                  case "busy":
                    break;
                  case "deadlock":
                    break;
                  case "quota":
                    break;
                  case "exist":
                    break;
                  case "file-too-large":
                    break;
                  case "illegal-byte-sequence":
                    break;
                  case "in-progress":
                    break;
                  case "interrupted":
                    break;
                  case "invalid":
                    break;
                  case "io":
                    break;
                  case "is-directory":
                    break;
                  case "loop":
                    break;
                  case "too-many-links":
                    break;
                  case "message-size":
                    break;
                  case "name-too-long":
                    break;
                  case "no-device":
                    break;
                  case "no-entry":
                    break;
                  case "no-lock":
                    break;
                  case "insufficient-memory":
                    break;
                  case "insufficient-space":
                    break;
                  case "not-directory":
                    break;
                  case "not-empty":
                    break;
                  case "not-recoverable":
                    break;
                  case "unsupported":
                    break;
                  case "no-tty":
                    break;
                  case "no-such-device":
                    break;
                  case "overflow":
                    break;
                  case "not-permitted":
                    break;
                  case "pipe":
                    break;
                  case "read-only":
                    break;
                  case "invalid-seek":
                    break;
                  case "text-file-busy":
                    break;
                  case "cross-device":
                    break;
                  case "other":
                    var k = E.val;
                    if (k != null) {
                      var I = await Ht(tn, k, x, T);
                      (I.ptr, I.len);
                    }
                    break;
                  default:
                    throw TypeError(
                      "invalid variant tag value `" +
                        JSON.stringify(E.tag) +
                        "` (received `" +
                        E +
                        "`) specified for `ErrorCode`",
                    );
                }
                break;
              default:
                throw TypeError("invalid variant specified for result");
            }
            return (u.resolve([h]), u.exit(), h);
          };
          K.fnName = "wasi:filesystem/types@0.3.0#getFlags";
          var Q = async function (t, n) {
            var e,
              r = t,
              o = gt(rn, f, r).rep,
              a = g.get(o);
            (a ||
              ((a = Object.create(Do.prototype)),
              Object.defineProperty(a, Yr, { writable: !0, value: r }),
              Object.defineProperty(a, sr, { writable: !0, value: o })),
              ln.borrows.push(a));
            var i,
              u,
              c,
              d,
              m = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !0,
                  entryFnName: "stat",
                  callbackFnName: null,
                  errHandling: "result-catch-handler",
                  callingWasmExport: !1,
                });
                ((u = e.task), (c = e.threadID));
              };
            e: {
              var p, _;
              if (
                ((i =
                  (p = s(On, 0, (_ = G(sn, 0)) == null ? void 0 : _.taskID)) ==
                  null
                    ? void 0
                    : p.task),
                !i)
              ) {
                m();
                break e;
              }
              if ((m(), (d = i.getLatestSubtask()), !d))
                throw Error(
                  "Missing subtask (in parent task [" +
                    i.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              u.setParentSubtask(d);
            }
            if (!(await u.enter({ isHost: !0 })))
              throw (e = u.isErrored()) != null
                ? e
                : Error("failed to enter task");
            var h;
            try {
              var y = await he(sn, {
                componentIdx: u.componentIdx(),
                taskID: u.id(),
                threadID: c,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      var e,
                        t = a.stat();
                      return ((e = d) == null || e.setHostPendingResult(t), t);
                    },
                    0,
                  );
                },
              });
              h =
                typeof y == "object" && y && (y.tag === "ok" || y.tag === "err")
                  ? y
                  : { tag: "ok", val: y };
            } catch (e) {
              if (S(yn, 0).markTrapped(e)) throw e;
              h = { tag: "err", val: z(Sr, e) };
            }
            S(yn, 0).throwIfInterrupted();
            for (var C of ln.borrows) {
              var b,
                v = (b = C.rsc) != null ? b : C;
              (C.drop && v[Yr] && C.drop(v[Yr]), (v[Yr] = void 0));
            }
            ln.borrows = [];
            var R = h;
            switch (R.tag) {
              case "ok":
                var L = R.val,
                  E = L.type,
                  k = L.linkCount,
                  I = L.size,
                  D = L.dataAccessTimestamp,
                  $ = L.dataModificationTimestamp,
                  P = L.statusChangeTimestamp,
                  N = E;
                switch (N.tag) {
                  case "block-device":
                    break;
                  case "character-device":
                    break;
                  case "directory":
                    break;
                  case "fifo":
                    break;
                  case "symbolic-link":
                    break;
                  case "regular-file":
                    break;
                  case "socket":
                    break;
                  case "other":
                    var w = N.val;
                    if (w != null) {
                      var A = await Ht(tn, w, x, T);
                      (A.ptr, A.len);
                    }
                    break;
                  default:
                    throw TypeError(
                      "invalid variant tag value `" +
                        JSON.stringify(N.tag) +
                        "` (received `" +
                        N +
                        "`) specified for `DescriptorType`",
                    );
                }
                var W = D;
                if (W != null) {
                  var q = W.seconds,
                    U = W.nanoseconds;
                  (F(Zt, q), O(Zt, U));
                }
                var V = $;
                if (V != null) {
                  var H = V.seconds,
                    j = V.nanoseconds;
                  (F(Zt, H), O(Zt, j));
                }
                var K = P;
                if (K != null) {
                  var Q = K.seconds,
                    X = K.nanoseconds;
                  (F(Zt, Q), O(Zt, X));
                }
                (B(Zt, k), B(Zt, I));
                break;
              case "err":
                var Y = R.val;
                switch (Y.tag) {
                  case "access":
                    break;
                  case "already":
                    break;
                  case "bad-descriptor":
                    break;
                  case "busy":
                    break;
                  case "deadlock":
                    break;
                  case "quota":
                    break;
                  case "exist":
                    break;
                  case "file-too-large":
                    break;
                  case "illegal-byte-sequence":
                    break;
                  case "in-progress":
                    break;
                  case "interrupted":
                    break;
                  case "invalid":
                    break;
                  case "io":
                    break;
                  case "is-directory":
                    break;
                  case "loop":
                    break;
                  case "too-many-links":
                    break;
                  case "message-size":
                    break;
                  case "name-too-long":
                    break;
                  case "no-device":
                    break;
                  case "no-entry":
                    break;
                  case "no-lock":
                    break;
                  case "insufficient-memory":
                    break;
                  case "insufficient-space":
                    break;
                  case "not-directory":
                    break;
                  case "not-empty":
                    break;
                  case "not-recoverable":
                    break;
                  case "unsupported":
                    break;
                  case "no-tty":
                    break;
                  case "no-such-device":
                    break;
                  case "overflow":
                    break;
                  case "not-permitted":
                    break;
                  case "pipe":
                    break;
                  case "read-only":
                    break;
                  case "invalid-seek":
                    break;
                  case "text-file-busy":
                    break;
                  case "cross-device":
                    break;
                  case "other":
                    var J = Y.val;
                    if (J != null) {
                      var A = await Ht(tn, J, x, T);
                      (A.ptr, A.len);
                    }
                    break;
                  default:
                    throw TypeError(
                      "invalid variant tag value `" +
                        JSON.stringify(Y.tag) +
                        "` (received `" +
                        Y +
                        "`) specified for `ErrorCode`",
                    );
                }
                break;
              default:
                throw TypeError("invalid variant specified for result");
            }
            return (u.resolve([h]), u.exit(), h);
          };
          Q.fnName = "wasi:filesystem/types@0.3.0#stat";
          var X = async function (t, n) {
            var e,
              r = t,
              o = gt(rn, f, r).rep,
              a = g.get(o);
            (a ||
              ((a = Object.create(Do.prototype)),
              Object.defineProperty(a, Yr, { writable: !0, value: r }),
              Object.defineProperty(a, sr, { writable: !0, value: o })),
              ln.borrows.push(a));
            var i,
              u,
              c,
              d,
              m = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !0,
                  entryFnName: "metadataHash",
                  callbackFnName: null,
                  errHandling: "result-catch-handler",
                  callingWasmExport: !1,
                });
                ((u = e.task), (c = e.threadID));
              };
            e: {
              var p, _;
              if (
                ((i =
                  (p = s(On, 0, (_ = G(sn, 0)) == null ? void 0 : _.taskID)) ==
                  null
                    ? void 0
                    : p.task),
                !i)
              ) {
                m();
                break e;
              }
              if ((m(), (d = i.getLatestSubtask()), !d))
                throw Error(
                  "Missing subtask (in parent task [" +
                    i.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              u.setParentSubtask(d);
            }
            if (!(await u.enter({ isHost: !0 })))
              throw (e = u.isErrored()) != null
                ? e
                : Error("failed to enter task");
            var h;
            try {
              var y = await he(sn, {
                componentIdx: u.componentIdx(),
                taskID: u.id(),
                threadID: c,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      var e,
                        t = a.metadataHash();
                      return ((e = d) == null || e.setHostPendingResult(t), t);
                    },
                    0,
                  );
                },
              });
              h =
                typeof y == "object" && y && (y.tag === "ok" || y.tag === "err")
                  ? y
                  : { tag: "ok", val: y };
            } catch (e) {
              if (S(yn, 0).markTrapped(e)) throw e;
              h = { tag: "err", val: z(Sr, e) };
            }
            S(yn, 0).throwIfInterrupted();
            for (var C of ln.borrows) {
              var b,
                v = (b = C.rsc) != null ? b : C;
              (C.drop && v[Yr] && C.drop(v[Yr]), (v[Yr] = void 0));
            }
            ln.borrows = [];
            var R = h;
            switch (R.tag) {
              case "ok":
                var L = R.val,
                  E = L.lower,
                  k = L.upper;
                (B(Zt, E), B(Zt, k));
                break;
              case "err": {
                var I = R.val,
                  D,
                  $;
                switch (I.tag) {
                  case "access":
                    ((D = 0), ($ = 0));
                    break;
                  case "already":
                    ((D = 1), ($ = 0));
                    break;
                  case "bad-descriptor":
                    ((D = 2), ($ = 0));
                    break;
                  case "busy":
                    ((D = 3), ($ = 0));
                    break;
                  case "deadlock":
                    ((D = 4), ($ = 0));
                    break;
                  case "quota":
                    ((D = 5), ($ = 0));
                    break;
                  case "exist":
                    ((D = 6), ($ = 0));
                    break;
                  case "file-too-large":
                    ((D = 7), ($ = 0));
                    break;
                  case "illegal-byte-sequence":
                    ((D = 8), ($ = 0));
                    break;
                  case "in-progress":
                    ((D = 9), ($ = 0));
                    break;
                  case "interrupted":
                    ((D = 10), ($ = 0));
                    break;
                  case "invalid":
                    ((D = 11), ($ = 0));
                    break;
                  case "io":
                    ((D = 12), ($ = 0));
                    break;
                  case "is-directory":
                    ((D = 13), ($ = 0));
                    break;
                  case "loop":
                    ((D = 14), ($ = 0));
                    break;
                  case "too-many-links":
                    ((D = 15), ($ = 0));
                    break;
                  case "message-size":
                    ((D = 16), ($ = 0));
                    break;
                  case "name-too-long":
                    ((D = 17), ($ = 0));
                    break;
                  case "no-device":
                    ((D = 18), ($ = 0));
                    break;
                  case "no-entry":
                    ((D = 19), ($ = 0));
                    break;
                  case "no-lock":
                    ((D = 20), ($ = 0));
                    break;
                  case "insufficient-memory":
                    ((D = 21), ($ = 0));
                    break;
                  case "insufficient-space":
                    ((D = 22), ($ = 0));
                    break;
                  case "not-directory":
                    ((D = 23), ($ = 0));
                    break;
                  case "not-empty":
                    ((D = 24), ($ = 0));
                    break;
                  case "not-recoverable":
                    ((D = 25), ($ = 0));
                    break;
                  case "unsupported":
                    ((D = 26), ($ = 0));
                    break;
                  case "no-tty":
                    ((D = 27), ($ = 0));
                    break;
                  case "no-such-device":
                    ((D = 28), ($ = 0));
                    break;
                  case "overflow":
                    ((D = 29), ($ = 0));
                    break;
                  case "not-permitted":
                    ((D = 30), ($ = 0));
                    break;
                  case "pipe":
                    ((D = 31), ($ = 0));
                    break;
                  case "read-only":
                    ((D = 32), ($ = 0));
                    break;
                  case "invalid-seek":
                    ((D = 33), ($ = 0));
                    break;
                  case "text-file-busy":
                    ((D = 34), ($ = 0));
                    break;
                  case "cross-device":
                    ((D = 35), ($ = 0));
                    break;
                  case "other": {
                    var P = I.val,
                      N;
                    if (P == null) N = 0;
                    else {
                      var w = await Ht(tn, P, x, T);
                      (w.ptr, w.len, (N = 1));
                    }
                    ((D = 36), ($ = N));
                    break;
                  }
                  default:
                    throw TypeError(
                      "invalid variant tag value `" +
                        JSON.stringify(I.tag) +
                        "` (received `" +
                        I +
                        "`) specified for `ErrorCode`",
                    );
                }
                (BigInt(D), BigInt($));
                break;
              }
              default:
                throw TypeError("invalid variant specified for result");
            }
            return (u.resolve([h]), u.exit(), h);
          };
          X.fnName = "wasi:filesystem/types@0.3.0#metadataHash";
          var Y = function (t) {
            var e,
              n,
              r,
              o,
              a = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !1,
                  entryFnName: "getArguments",
                  callbackFnName: null,
                  errHandling: "none",
                  callingWasmExport: !1,
                });
                ((n = e.task), (r = e.threadID));
              };
            e: {
              var i, u;
              if (
                ((e =
                  (i = s(On, 0, (u = G(sn, 0)) == null ? void 0 : u.taskID)) ==
                  null
                    ? void 0
                    : i.task),
                !e)
              ) {
                a();
                break e;
              }
              if ((a(), (o = e.getLatestSubtask()), !o))
                throw Error(
                  "Missing subtask (in parent task [" +
                    e.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              n.setParentSubtask(o);
            }
            n.enterSync();
            var c;
            try {
              c = ge(sn, {
                componentIdx: n.componentIdx(),
                taskID: n.id(),
                threadID: r,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      return oo();
                    },
                    0,
                  );
                },
              });
            } catch (e) {
              throw (
                S(yn, 0).markTrapped(e),
                n.setErrored(e),
                n.reject(e),
                n.exit(),
                e
              );
            }
            S(yn, 0).throwIfInterrupted();
            var d = c,
              m = d.length,
              p = D(0, 0, 4, m * 8);
            if (((p >>>= 0), p % 4 != 0))
              throw new Ln("realloc return: result not aligned");
            {
              var _ = T.buffer.byteLength - p;
              if (_ < 0 || m > Math.floor(_ / 8))
                throw new Ln("realloc return: beyond end of memory");
            }
            if (
              p < 0 ||
              m < 0 ||
              m > 33554431 ||
              p > T.buffer.byteLength ||
              m > Math.floor((T.buffer.byteLength - p) / 8)
            )
              throw new Ln("wasm trap: out of bounds memory access");
            for (var f = 0; f < m; f++) {
              var g = d[f],
                h = p + f * 8,
                y = Vt(tn, g, D, T),
                C = y.ptr,
                b = y.len;
              ($e(Jt, T).setUint32(h + 4, b, !0),
                $e(Jt, T).setUint32(h + 0, C, !0));
            }
            ($e(Jt, T).setUint32((t >>> 0) + 4, m, !0),
              $e(Jt, T).setUint32((t >>> 0) + 0, p, !0),
              n.resolve([c]),
              n.exit());
          };
          Y.fnName = "wasi:cli/environment@0.3.0#getArguments";
          var J = [ft, 0];
          ((J._createdReps = new Set()),
            (J._componentIdx = 0),
            (J._resourceKind = "host-defined resource"),
            (J._resourcePeers =
              (e = f._resourcePeers) != null ? e : (f._resourcePeers = [f])),
            J._resourcePeers.push(J));
          var Z = new Map(),
            ee = 0;
          (pn.resourceTables.push({ handles: J, captures: Z }), (Jn[0] = J));
          var te = function (t) {
            var e,
              n,
              r,
              o,
              a = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !1,
                  entryFnName: "getTerminalStdin",
                  callbackFnName: null,
                  errHandling: "none",
                  callingWasmExport: !1,
                });
                ((n = e.task), (r = e.threadID));
              };
            e: {
              var i, u;
              if (
                ((e =
                  (i = s(On, 0, (u = G(sn, 0)) == null ? void 0 : u.taskID)) ==
                  null
                    ? void 0
                    : i.task),
                !e)
              ) {
                a();
                break e;
              }
              if ((a(), (o = e.getLatestSubtask()), !o))
                throw Error(
                  "Missing subtask (in parent task [" +
                    e.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              n.setParentSubtask(o);
            }
            n.enterSync();
            var c;
            try {
              c = ge(sn, {
                componentIdx: n.componentIdx(),
                taskID: n.id(),
                threadID: r,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      return vo();
                    },
                    0,
                  );
                },
              });
            } catch (e) {
              throw (
                S(yn, 0).markTrapped(e),
                n.setErrored(e),
                n.reject(e),
                n.exit(),
                e
              );
            }
            S(yn, 0).throwIfInterrupted();
            var d = c;
            if (d == null) $e(Jt, T).setInt8((t >>> 0) + 0, 0, !0);
            else {
              var m = d;
              if (($e(Jt, T).setInt8((t >>> 0) + 0, 1, !0), !(m instanceof fo)))
                throw TypeError(
                  'Resource error: Not a valid "TerminalInput" resource.',
                );
              var p = m[Yr];
              if (!p) {
                var _,
                  f = ((_ = m[sr]) != null ? _ : ++ee) >>> 0;
                (Z.set(f, m), (p = _t(nn, J, f)));
              }
              $e(Jt, T).setInt32((t >>> 0) + 4, p, !0);
            }
            (n.resolve([c]), n.exit());
          };
          te.fnName = "wasi:cli/terminal-stdin@0.3.0#getTerminalStdin";
          var ne = [ft, 0];
          ((ne._createdReps = new Set()),
            (ne._componentIdx = 0),
            (ne._resourceKind = "host-defined resource"),
            (ne._resourcePeers =
              (t = J._resourcePeers) != null ? t : (J._resourcePeers = [J])),
            ne._resourcePeers.push(ne));
          var re = new Map(),
            oe = 0;
          (pn.resourceTables.push({ handles: ne, captures: re }), (Jn[1] = ne));
          var ae = function (t) {
            var e,
              n,
              r,
              o,
              a = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !1,
                  entryFnName: "getTerminalStdout",
                  callbackFnName: null,
                  errHandling: "none",
                  callingWasmExport: !1,
                });
                ((n = e.task), (r = e.threadID));
              };
            e: {
              var i, u;
              if (
                ((e =
                  (i = s(On, 0, (u = G(sn, 0)) == null ? void 0 : u.taskID)) ==
                  null
                    ? void 0
                    : i.task),
                !e)
              ) {
                a();
                break e;
              }
              if ((a(), (o = e.getLatestSubtask()), !o))
                throw Error(
                  "Missing subtask (in parent task [" +
                    e.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              n.setParentSubtask(o);
            }
            n.enterSync();
            var c;
            try {
              c = ge(sn, {
                componentIdx: n.componentIdx(),
                taskID: n.id(),
                threadID: r,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      return Ro();
                    },
                    0,
                  );
                },
              });
            } catch (e) {
              throw (
                S(yn, 0).markTrapped(e),
                n.setErrored(e),
                n.reject(e),
                n.exit(),
                e
              );
            }
            S(yn, 0).throwIfInterrupted();
            var d = c;
            if (d == null) $e(Jt, T).setInt8((t >>> 0) + 0, 0, !0);
            else {
              var m = d;
              if (($e(Jt, T).setInt8((t >>> 0) + 0, 1, !0), !(m instanceof ho)))
                throw TypeError(
                  'Resource error: Not a valid "TerminalOutput" resource.',
                );
              var p = m[Yr];
              if (!p) {
                var _,
                  f = ((_ = m[sr]) != null ? _ : ++oe) >>> 0;
                (re.set(f, m), (p = _t(nn, ne, f)));
              }
              $e(Jt, T).setInt32((t >>> 0) + 4, p, !0);
            }
            (n.resolve([c]), n.exit());
          };
          ae.fnName = "wasi:cli/terminal-stdout@0.3.0#getTerminalStdout";
          var ie = function (t) {
            var e,
              n,
              r,
              o,
              a = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !1,
                  entryFnName: "getTerminalStderr",
                  callbackFnName: null,
                  errHandling: "none",
                  callingWasmExport: !1,
                });
                ((n = e.task), (r = e.threadID));
              };
            e: {
              var i, u;
              if (
                ((e =
                  (i = s(On, 0, (u = G(sn, 0)) == null ? void 0 : u.taskID)) ==
                  null
                    ? void 0
                    : i.task),
                !e)
              ) {
                a();
                break e;
              }
              if ((a(), (o = e.getLatestSubtask()), !o))
                throw Error(
                  "Missing subtask (in parent task [" +
                    e.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              n.setParentSubtask(o);
            }
            n.enterSync();
            var c;
            try {
              c = ge(sn, {
                componentIdx: n.componentIdx(),
                taskID: n.id(),
                threadID: r,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      return Co();
                    },
                    0,
                  );
                },
              });
            } catch (e) {
              throw (
                S(yn, 0).markTrapped(e),
                n.setErrored(e),
                n.reject(e),
                n.exit(),
                e
              );
            }
            S(yn, 0).throwIfInterrupted();
            var d = c;
            if (d == null) $e(Jt, T).setInt8((t >>> 0) + 0, 0, !0);
            else {
              var m = d;
              if (($e(Jt, T).setInt8((t >>> 0) + 0, 1, !0), !(m instanceof ho)))
                throw TypeError(
                  'Resource error: Not a valid "TerminalOutput" resource.',
                );
              var p = m[Yr];
              if (!p) {
                var _,
                  f = ((_ = m[sr]) != null ? _ : ++oe) >>> 0;
                (re.set(f, m), (p = _t(nn, ne, f)));
              }
              $e(Jt, T).setInt32((t >>> 0) + 4, p, !0);
            }
            (n.resolve([c]), n.exit());
          };
          ie.fnName = "wasi:cli/terminal-stderr@0.3.0#getTerminalStderr";
          var le = function (t) {
            var e,
              n,
              r,
              o,
              a = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !1,
                  entryFnName: "getDirectories",
                  callbackFnName: null,
                  errHandling: "none",
                  callingWasmExport: !1,
                });
                ((n = e.task), (r = e.threadID));
              };
            e: {
              var i, u;
              if (
                ((e =
                  (i = s(On, 0, (u = G(sn, 0)) == null ? void 0 : u.taskID)) ==
                  null
                    ? void 0
                    : i.task),
                !e)
              ) {
                a();
                break e;
              }
              if ((a(), (o = e.getLatestSubtask()), !o))
                throw Error(
                  "Missing subtask (in parent task [" +
                    e.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              n.setParentSubtask(o);
            }
            n.enterSync();
            var c;
            try {
              c = ge(sn, {
                componentIdx: n.componentIdx(),
                taskID: n.id(),
                threadID: r,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      return Io();
                    },
                    0,
                  );
                },
              });
            } catch (e) {
              throw (
                S(yn, 0).markTrapped(e),
                n.setErrored(e),
                n.reject(e),
                n.exit(),
                e
              );
            }
            S(yn, 0).throwIfInterrupted();
            var d = c,
              m = d.length,
              p = D(0, 0, 4, m * 12);
            if (((p >>>= 0), p % 4 != 0))
              throw new Ln("realloc return: result not aligned");
            {
              var _ = T.buffer.byteLength - p;
              if (_ < 0 || m > Math.floor(_ / 12))
                throw new Ln("realloc return: beyond end of memory");
            }
            if (
              p < 0 ||
              m < 0 ||
              m > 22369621 ||
              p > T.buffer.byteLength ||
              m > Math.floor((T.buffer.byteLength - p) / 12)
            )
              throw new Ln("wasm trap: out of bounds memory access");
            for (var h = 0; h < m; h++) {
              var y = d[h],
                C = p + h * 12,
                b = y[0],
                R = y[1];
              if (!(b instanceof Do))
                throw TypeError(
                  'Resource error: Not a valid "Descriptor" resource.',
                );
              var L = b[Yr];
              if (!L) {
                var E,
                  k = ((E = b[sr]) != null ? E : ++v) >>> 0;
                (g.set(k, b), (L = _t(nn, f, k)));
              }
              $e(Jt, T).setInt32(C + 0, L, !0);
              var I = Vt(tn, R, D, T),
                x = I.ptr,
                $ = I.len;
              ($e(Jt, T).setUint32(C + 8, $, !0),
                $e(Jt, T).setUint32(C + 4, x, !0));
            }
            ($e(Jt, T).setUint32((t >>> 0) + 4, m, !0),
              $e(Jt, T).setUint32((t >>> 0) + 0, p, !0),
              n.resolve([c]),
              n.exit());
          };
          le.fnName = "wasi:filesystem/preopens@0.3.0#getDirectories";
          var se = function (t) {
            var e,
              n,
              r,
              o,
              a = function () {
                var e = l(Mn, {
                  componentIdx: -1,
                  isAsync: !1,
                  entryFnName: "getInsecureSeed",
                  callbackFnName: null,
                  errHandling: "none",
                  callingWasmExport: !1,
                });
                ((n = e.task), (r = e.threadID));
              };
            e: {
              var i, u;
              if (
                ((e =
                  (i = s(On, 0, (u = G(sn, 0)) == null ? void 0 : u.taskID)) ==
                  null
                    ? void 0
                    : i.task),
                !e)
              ) {
                a();
                break e;
              }
              if ((a(), (o = e.getLatestSubtask()), !o))
                throw Error(
                  "Missing subtask (in parent task [" +
                    e.id() +
                    "]) for host import, has the import been lowered? (ensure asyncImports are set properly)",
                );
              n.setParentSubtask(o);
            }
            n.enterSync();
            var c;
            try {
              c = ge(sn, {
                componentIdx: n.componentIdx(),
                taskID: n.id(),
                threadID: r,
                fn: function () {
                  return M(
                    rr,
                    function () {
                      return $o();
                    },
                    0,
                  );
                },
              });
            } catch (e) {
              throw (
                S(yn, 0).markTrapped(e),
                n.setErrored(e),
                n.reject(e),
                n.exit(),
                e
              );
            }
            S(yn, 0).throwIfInterrupted();
            var d = c,
              m = d[0],
              p = d[1];
            ($e(Jt, T).setBigInt64((t >>> 0) + 0, B(Zt, m), !0),
              $e(Jt, T).setBigInt64((t >>> 0) + 8, B(Zt, p), !0),
              n.resolve([c]),
              n.exit());
          };
          se.fnName = "wasi:random/insecure-seed@0.3.0#getInsecureSeed";
          var ue,
            ce,
            de,
            me,
            Se,
            Re,
            Le,
            Ee,
            ke,
            Ie = [ft, 0];
          ((Ie._createdReps = new Set()),
            (Ie._componentIdx = 0),
            (Ie._resourceKind = "guest-defined resource"),
            (Ie._resourcePeers =
              (r = J._resourcePeers) != null ? r : (J._resourcePeers = [J])),
            Ie._resourcePeers.push(Ie));
          var Te = H(function (e) {
            var t = yt(an, Ie, e),
              n = t.rep;
            pn.stopped || st(wn, { componentIdx: 0, dtor: c[19], rep: n });
          });
          Jn[3] = Ie;
          var De = [ft, 0];
          ((De._createdReps = new Set()),
            (De._componentIdx = 0),
            (De._resourceKind = "guest-defined resource"),
            (De._resourcePeers =
              (o = J._resourcePeers) != null ? o : (J._resourcePeers = [J])),
            De._resourcePeers.push(De));
          var Ne = H(function (e) {
            var t = yt(an, De, e),
              n = t.rep;
            pn.stopped || st(wn, { componentIdx: 0, dtor: c[20], rep: n });
          });
          Jn[4] = De;
          var Ae = [ft, 0];
          ((Ae._createdReps = new Set()),
            (Ae._componentIdx = 2),
            (Ae._resourceKind = "guest-defined resource"),
            H(function (e) {
              var t = yt(an, Ae, e),
                n = t.rep;
              pn.stopped || c[20](n);
            }),
            (Jn[5] = Ae));
          var ut = [ft, 0];
          ((ut._createdReps = new Set()),
            (ut._componentIdx = 2),
            (ut._resourceKind = "guest-defined resource"),
            (ut._resourcePeers =
              (a = Ae._resourcePeers) != null ? a : (Ae._resourcePeers = [Ae])),
            ut._resourcePeers.push(ut),
            H(function (e) {
              var t = yt(an, ut, e),
                n = t.rep;
              pn.stopped || c[19](n);
            }),
            (Jn[6] = ut));
          var ct;
          async function dt() {
            var e;
            S(yn, 0).throwIfTrapped();
            var t = l(Mn, {
                componentIdx: 0,
                isAsync: !0,
                isManualAsync: !0,
                preserveFutureResult: !1,
                entryFnName: "exports2Hook0",
                callbackFnName: null,
                errHandling: "throw-result-err",
                callingWasmExport: !0,
                stringEncoding: "utf8",
                indexOnEntry: !0,
              }),
              n = t.task;
            if (
              (n.setCalleeIsAsync(!1),
              n.setFuncTypeIsAsync(!0),
              n.setReturnResultTypeIdx(24),
              !(await n.enter()))
            )
              throw (e = n.isErrored()) != null
                ? e
                : Error("failed to enter task");
            try {
              S(yn, 0).throwIfInterrupted();
            } catch (e) {
              throw (
                n.setErrored(e),
                n.reject(e),
                n.exit({ skipExclusiveLockCheck: !0 }),
                e
              );
            }
            var r = n.defaultThread().id();
            ((Hn.value = +!!n.mayBlock()), n.setLiftMemory(null));
            var o = async function () {
                var e = await n.completionPromise();
                if (n.getErrHandling() === "throw-result-err") {
                  if (typeof e != "object") return e;
                  if (e.tag === "err") throw e.val;
                  e.tag === "ok" && (e = e.val);
                }
                return e;
              },
              a = he(sn, {
                taskID: n.id(),
                threadID: r,
                componentIdx: n.componentIdx(),
                fn: async function () {
                  try {
                    var e;
                    try {
                      e = await ge(sn, {
                        taskID: n.id(),
                        threadID: r,
                        componentIdx: n.componentIdx(),
                        fn: function () {
                          return ct();
                        },
                      });
                    } catch (e) {
                      return (
                        typeof V.Exception == "function" &&
                          e instanceof V.Exception &&
                          (e = new Ln(
                            "wasm trap: uncaught exception propagated out of component",
                            { cause: e },
                          )),
                        S(yn, 0).markTrapped(e),
                        n.setErrored(e),
                        n.reject(e),
                        n.exit(),
                        n.completionPromise()
                      );
                    }
                    n.endInitialInvocation();
                    var t;
                    t = e
                      ? { tag: "err", val: void 0 }
                      : { tag: "ok", val: void 0 };
                    var o = t;
                    if (
                      (n.resolve([o]),
                      n.exit(),
                      typeof o == "object" && o.tag === "err")
                    )
                      throw o.val;
                    return o.val;
                  } catch (e) {
                    throw (
                      n.isResolvedState() || (n.setErrored(e), n.reject(e)),
                      n.isExited() || n.exit({ skipExclusiveLockCheck: !0 }),
                      e
                    );
                  }
                },
              });
            return (a.catch(function () {}), await Promise.race([a, o()]));
          }
          var mt,
            pt = function e() {
              var t = this;
              return (async function (n) {
                S(yn, 0).throwIfTrapped();
                var r = l(Mn, {
                    componentIdx: 0,
                    isAsync: !1,
                    isManualAsync: !0,
                    preserveFutureResult: !1,
                    entryFnName: "exports2Hook1",
                    callbackFnName: null,
                    errHandling: "none",
                    callingWasmExport: !0,
                    stringEncoding: "utf8",
                    indexOnEntry: !0,
                  }),
                  o = r.task;
                if (
                  (o.setCalleeIsAsync(!1),
                  o.setFuncTypeIsAsync(!1),
                  o.setReturnResultTypeIdx(25),
                  !(await o.enter()))
                )
                  throw (n = o.isErrored()) != null
                    ? n
                    : Error("failed to enter task");
                try {
                  S(yn, 0).throwIfInterrupted();
                } catch (e) {
                  throw (
                    o.setErrored(e),
                    o.reject(e),
                    o.exit({ skipExclusiveLockCheck: !0 }),
                    e
                  );
                }
                var a = o.defaultThread().id();
                return (
                  (Hn.value = +!!o.mayBlock()),
                  o.setLiftMemory(null),
                  await he(sn, {
                    taskID: o.id(),
                    threadID: a,
                    componentIdx: o.componentIdx(),
                    fn: async function () {
                      try {
                        var n;
                        try {
                          n = await ge(sn, {
                            taskID: o.id(),
                            threadID: a,
                            componentIdx: o.componentIdx(),
                            fn: function () {
                              return mt();
                            },
                          });
                        } catch (e) {
                          return (
                            typeof V.Exception == "function" &&
                              e instanceof V.Exception &&
                              (e = new Ln(
                                "wasm trap: uncaught exception propagated out of component",
                                { cause: e },
                              )),
                            S(yn, 0).markTrapped(e),
                            o.setErrored(e),
                            o.reject(e),
                            o.exit(),
                            o.completionPromise()
                          );
                        }
                        o.endInitialInvocation();
                        var r = n,
                          i = gt(rn, De, r);
                        if (!i.own)
                          throw new Ln("cannot lift a borrow handle as own");
                        if (i.scope !== 0)
                          throw new Ln(
                            "cannot remove owned resource while borrowed",
                          );
                        var l = t instanceof e ? t : Object.create(e.prototype);
                        return (
                          Object.defineProperty(l, Yr, {
                            writable: !0,
                            value: r,
                          }),
                          Ne.register(l, r, l),
                          Object.defineProperty(l, bn, {
                            writable: !0,
                            value: function () {
                              Ne.unregister(l);
                              var e = yt(an, De, r);
                              ((l[bn] = Pe),
                                (l[Yr] = void 0),
                                pn.stopped ||
                                  st(wn, {
                                    componentIdx: 0,
                                    dtor: c[20],
                                    rep: e.rep,
                                  }));
                            },
                          }),
                          o.resolve([l]),
                          o.exit(),
                          l
                        );
                      } catch (e) {
                        throw (
                          o.isResolvedState() || (o.setErrored(e), o.reject(e)),
                          o.isExited() ||
                            o.exit({ skipExclusiveLockCheck: !0 }),
                          e
                        );
                      }
                    },
                  })
                );
              })();
            };
          (function () {
            (Object.setPrototypeOf(this.prototype, null),
              Object.setPrototypeOf(this, null));
          }).call(pt);
          var St;
          pt.prototype.addExtension = async function (t) {
            var e,
              n = this;
            S(yn, 0).throwIfTrapped();
            var r = l(Mn, {
                componentIdx: 0,
                isAsync: !1,
                isManualAsync: !0,
                preserveFutureResult: !1,
                entryFnName: "exports2Hook6",
                callbackFnName: null,
                errHandling: "none",
                callingWasmExport: !0,
                stringEncoding: "utf8",
                indexOnEntry: !0,
              }),
              o = r.task;
            if (
              (o.setCalleeIsAsync(!1),
              o.setFuncTypeIsAsync(!1),
              o.setReturnResultTypeIdx(0),
              !(await o.enter()))
            )
              throw (e = o.isErrored()) != null
                ? e
                : Error("failed to enter task");
            try {
              S(yn, 0).throwIfInterrupted();
            } catch (e) {
              throw (
                o.setErrored(e),
                o.reject(e),
                o.exit({ skipExclusiveLockCheck: !0 }),
                e
              );
            }
            var a = o.defaultThread().id();
            return (
              (Hn.value = +!!o.mayBlock()),
              o.setReturnMemoryIdx(0),
              o.setReturnMemory(T),
              o.setLiftMemory(T != null ? T : null),
              await he(sn, {
                taskID: o.id(),
                threadID: a,
                componentIdx: o.componentIdx(),
                fn: async function () {
                  try {
                    if (!(n instanceof pt))
                      throw TypeError(
                        'Resource error: Not a valid "Matcher" resource.',
                      );
                    var e = n[Yr];
                    if (!e || !(De[e * 2 + 1] >= ht))
                      throw TypeError(
                        'Resource error: Not a valid "Matcher" resource.',
                      );
                    var r = De[e * 2 + 1] - ht,
                      i = Vt(tn, t, ce, T),
                      l = i.ptr,
                      s = i.len,
                      u;
                    try {
                      await ge(sn, {
                        taskID: o.id(),
                        threadID: a,
                        componentIdx: o.componentIdx(),
                        fn: function () {
                          return St(r, l, s);
                        },
                      });
                    } catch (e) {
                      return (
                        typeof V.Exception == "function" &&
                          e instanceof V.Exception &&
                          (e = new Ln(
                            "wasm trap: uncaught exception propagated out of component",
                            { cause: e },
                          )),
                        S(yn, 0).markTrapped(e),
                        o.setErrored(e),
                        o.reject(e),
                        o.exit(),
                        o.completionPromise()
                      );
                    }
                    (o.endInitialInvocation(), o.resolve([u]), o.exit());
                  } catch (e) {
                    throw (
                      o.isResolvedState() || (o.setErrored(e), o.reject(e)),
                      o.isExited() || o.exit({ skipExclusiveLockCheck: !0 }),
                      e
                    );
                  }
                },
              })
            );
          };
          var Rt;
          pt.prototype.addMimetype = async function (t) {
            var e,
              n = this;
            S(yn, 0).throwIfTrapped();
            var r = l(Mn, {
                componentIdx: 0,
                isAsync: !1,
                isManualAsync: !0,
                preserveFutureResult: !1,
                entryFnName: "exports2Hook7",
                callbackFnName: null,
                errHandling: "none",
                callingWasmExport: !0,
                stringEncoding: "utf8",
                indexOnEntry: !0,
              }),
              o = r.task;
            if (
              (o.setCalleeIsAsync(!1),
              o.setFuncTypeIsAsync(!1),
              o.setReturnResultTypeIdx(0),
              !(await o.enter()))
            )
              throw (e = o.isErrored()) != null
                ? e
                : Error("failed to enter task");
            try {
              S(yn, 0).throwIfInterrupted();
            } catch (e) {
              throw (
                o.setErrored(e),
                o.reject(e),
                o.exit({ skipExclusiveLockCheck: !0 }),
                e
              );
            }
            var a = o.defaultThread().id();
            return (
              (Hn.value = +!!o.mayBlock()),
              o.setReturnMemoryIdx(0),
              o.setReturnMemory(T),
              o.setLiftMemory(T != null ? T : null),
              await he(sn, {
                taskID: o.id(),
                threadID: a,
                componentIdx: o.componentIdx(),
                fn: async function () {
                  try {
                    if (!(n instanceof pt))
                      throw TypeError(
                        'Resource error: Not a valid "Matcher" resource.',
                      );
                    var e = n[Yr];
                    if (!e || !(De[e * 2 + 1] >= ht))
                      throw TypeError(
                        'Resource error: Not a valid "Matcher" resource.',
                      );
                    var r = De[e * 2 + 1] - ht,
                      i = Vt(tn, t, ce, T),
                      l = i.ptr,
                      s = i.len,
                      u;
                    try {
                      await ge(sn, {
                        taskID: o.id(),
                        threadID: a,
                        componentIdx: o.componentIdx(),
                        fn: function () {
                          return Rt(r, l, s);
                        },
                      });
                    } catch (e) {
                      return (
                        typeof V.Exception == "function" &&
                          e instanceof V.Exception &&
                          (e = new Ln(
                            "wasm trap: uncaught exception propagated out of component",
                            { cause: e },
                          )),
                        S(yn, 0).markTrapped(e),
                        o.setErrored(e),
                        o.reject(e),
                        o.exit(),
                        o.completionPromise()
                      );
                    }
                    (o.endInitialInvocation(), o.resolve([u]), o.exit());
                  } catch (e) {
                    throw (
                      o.isResolvedState() || (o.setErrored(e), o.reject(e)),
                      o.isExited() || o.exit({ skipExclusiveLockCheck: !0 }),
                      e
                    );
                  }
                },
              })
            );
          };
          var Lt;
          pt.prototype.setFlags = async function (t) {
            var e,
              n = this;
            S(yn, 0).throwIfTrapped();
            var r = l(Mn, {
                componentIdx: 0,
                isAsync: !1,
                isManualAsync: !0,
                preserveFutureResult: !1,
                entryFnName: "exports2Hook8",
                callbackFnName: null,
                errHandling: "none",
                callingWasmExport: !0,
                stringEncoding: "utf8",
                indexOnEntry: !0,
              }),
              o = r.task;
            if (
              (o.setCalleeIsAsync(!1),
              o.setFuncTypeIsAsync(!1),
              o.setReturnResultTypeIdx(0),
              !(await o.enter()))
            )
              throw (e = o.isErrored()) != null
                ? e
                : Error("failed to enter task");
            try {
              S(yn, 0).throwIfInterrupted();
            } catch (e) {
              throw (
                o.setErrored(e),
                o.reject(e),
                o.exit({ skipExclusiveLockCheck: !0 }),
                e
              );
            }
            var a = o.defaultThread().id();
            return (
              (Hn.value = +!!o.mayBlock()),
              o.setLiftMemory(null),
              await he(sn, {
                taskID: o.id(),
                threadID: a,
                componentIdx: o.componentIdx(),
                fn: async function () {
                  try {
                    if (!(n instanceof pt))
                      throw TypeError(
                        'Resource error: Not a valid "Matcher" resource.',
                      );
                    var e = n[Yr];
                    if (!e || !(De[e * 2 + 1] >= ht))
                      throw TypeError(
                        'Resource error: Not a valid "Matcher" resource.',
                      );
                    var r = De[e * 2 + 1] - ht,
                      i;
                    try {
                      await ge(sn, {
                        taskID: o.id(),
                        threadID: a,
                        componentIdx: o.componentIdx(),
                        fn: function () {
                          return Lt(r, O(Zt, t));
                        },
                      });
                    } catch (e) {
                      return (
                        typeof V.Exception == "function" &&
                          e instanceof V.Exception &&
                          (e = new Ln(
                            "wasm trap: uncaught exception propagated out of component",
                            { cause: e },
                          )),
                        S(yn, 0).markTrapped(e),
                        o.setErrored(e),
                        o.reject(e),
                        o.exit(),
                        o.completionPromise()
                      );
                    }
                    (o.endInitialInvocation(), o.resolve([i]), o.exit());
                  } catch (e) {
                    throw (
                      o.isResolvedState() || (o.setErrored(e), o.reject(e)),
                      o.isExited() || o.exit({ skipExclusiveLockCheck: !0 }),
                      e
                    );
                  }
                },
              })
            );
          };
          var Et,
            kt = function () {
              throw Error('"Handle" resource does not define a constructor');
            };
          ((function () {
            (Object.setPrototypeOf(this.prototype, null),
              Object.setPrototypeOf(this, null));
          }).call(kt),
            (kt.prototype.classifyBuf = async function (t, n, r) {
              var e,
                o = this;
              S(yn, 0).throwIfTrapped();
              var a = l(Mn, {
                  componentIdx: 0,
                  isAsync: !1,
                  isManualAsync: !0,
                  preserveFutureResult: !1,
                  entryFnName: "exports2Hook2",
                  callbackFnName: null,
                  errHandling: "throw-result-err",
                  callingWasmExport: !0,
                  stringEncoding: "utf8",
                  indexOnEntry: !0,
                }),
                i = a.task;
              if (
                (i.setCalleeIsAsync(!1),
                i.setFuncTypeIsAsync(!1),
                i.setReturnResultTypeIdx(29),
                !(await i.enter()))
              )
                throw (e = i.isErrored()) != null
                  ? e
                  : Error("failed to enter task");
              try {
                S(yn, 0).throwIfInterrupted();
              } catch (e) {
                throw (
                  i.setErrored(e),
                  i.reject(e),
                  i.exit({ skipExclusiveLockCheck: !0 }),
                  e
                );
              }
              var s = i.defaultThread().id();
              return (
                (Hn.value = +!!i.mayBlock()),
                i.setReturnMemoryIdx(0),
                i.setReturnMemory(T),
                i.setLiftMemory(T != null ? T : null),
                await he(sn, {
                  taskID: i.id(),
                  threadID: s,
                  componentIdx: i.componentIdx(),
                  fn: async function () {
                    try {
                      if (!(o instanceof kt))
                        throw TypeError(
                          'Resource error: Not a valid "Handle" resource.',
                        );
                      var e = o[Yr];
                      if (!e || !(Ie[e * 2 + 1] >= ht))
                        throw TypeError(
                          'Resource error: Not a valid "Handle" resource.',
                        );
                      var a = Ie[e * 2 + 1] - ht,
                        l = t,
                        u = Array.isArray(l) ? l.length : l.byteLength,
                        c = ce(0, 0, 1, u * 1);
                      c >>>= 0;
                      {
                        var d = T.buffer.byteLength - c;
                        if (d < 0 || u > d)
                          throw new Ln("realloc return: beyond end of memory");
                      }
                      var m,
                        p = u * 1;
                      if (Array.isArray(l)) {
                        var _ = 0,
                          f = new DataView(T.buffer);
                        for (var g of l)
                          (A("u8", g), f.setUint8(c + _, g, !0), (_ += 1));
                      } else
                        ((m = new Uint8Array(l.buffer || l, l.byteOffset, p)),
                          new Uint8Array(T.buffer, c, p).set(m));
                      var h = n,
                        y,
                        C,
                        b;
                      if (h == null) ((y = 0), (C = 0), (b = 0));
                      else {
                        var v = Vt(tn, h, ce, T),
                          R = v.ptr,
                          L = v.len;
                        ((y = 1), (C = R), (b = L));
                      }
                      var E;
                      try {
                        E = await ge(sn, {
                          taskID: i.id(),
                          threadID: s,
                          componentIdx: i.componentIdx(),
                          fn: function () {
                            return Et(a, c, u, y, C, b, O(Zt, r));
                          },
                        });
                      } catch (e) {
                        return (
                          typeof V.Exception == "function" &&
                            e instanceof V.Exception &&
                            (e = new Ln(
                              "wasm trap: uncaught exception propagated out of component",
                              { cause: e },
                            )),
                          S(yn, 0).markTrapped(e),
                          i.setErrored(e),
                          i.reject(e),
                          i.exit(),
                          i.completionPromise()
                        );
                      }
                      i.endInitialInvocation();
                      var k;
                      if ($e(Jt, T).getUint8((E >>> 0) + 0, !0)) {
                        var I;
                        switch ($e(Jt, T).getUint8((E >>> 0) + 8, !0)) {
                          case 0:
                            var D =
                                $e(Jt, T).getUint32((E >>> 0) + 12, !0) >>> 0,
                              x = $e(Jt, T).getUint32((E >>> 0) + 16, !0) >>> 0,
                              P = T.buffer;
                            if (D + x * 1 > P.byteLength)
                              throw new Ln(
                                "string pointer/length out of bounds of memory",
                              );
                            I = {
                              tag: "invalid-input",
                              val: we(Ln, en, new Uint8Array(P, D, x)),
                            };
                            break;
                          case 1:
                            var N =
                                $e(Jt, T).getUint32((E >>> 0) + 12, !0) >>> 0,
                              M = $e(Jt, T).getUint32((E >>> 0) + 16, !0) >>> 0,
                              w = T.buffer;
                            if (N + M * 1 > w.byteLength)
                              throw new Ln(
                                "string pointer/length out of bounds of memory",
                              );
                            I = {
                              tag: "file-not-found",
                              val: we(Ln, en, new Uint8Array(w, N, M)),
                            };
                            break;
                          case 2:
                            var F =
                                $e(Jt, T).getUint32((E >>> 0) + 12, !0) >>> 0,
                              B = $e(Jt, T).getUint32((E >>> 0) + 16, !0) >>> 0,
                              W = T.buffer;
                            if (F + B * 1 > W.byteLength)
                              throw new Ln(
                                "string pointer/length out of bounds of memory",
                              );
                            I = {
                              tag: "io-error",
                              val: we(Ln, en, new Uint8Array(W, F, B)),
                            };
                            break;
                          case 3:
                            var q =
                                $e(Jt, T).getUint32((E >>> 0) + 12, !0) >>> 0,
                              U = $e(Jt, T).getUint32((E >>> 0) + 16, !0) >>> 0,
                              H = T.buffer;
                            if (q + U * 1 > H.byteLength)
                              throw new Ln(
                                "string pointer/length out of bounds of memory",
                              );
                            I = {
                              tag: "internal-error",
                              val: we(Ln, en, new Uint8Array(H, q, U)),
                            };
                        }
                        k = { tag: "err", val: I };
                      } else {
                        var G;
                        if ($e(Jt, T).getUint8((E >>> 0) + 24, !0)) {
                          var z = $e(Jt, T).getUint32((E >>> 0) + 28, !0) >>> 0,
                            j = $e(Jt, T).getUint32((E >>> 0) + 32, !0) >>> 0,
                            K = T.buffer;
                          if (z + j * 1 > K.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          G = we(Ln, en, new Uint8Array(K, z, j));
                        } else G = void 0;
                        var Q;
                        if ($e(Jt, T).getUint8((E >>> 0) + 36, !0)) {
                          var X = $e(Jt, T).getUint32((E >>> 0) + 40, !0) >>> 0,
                            Y = $e(Jt, T).getUint32((E >>> 0) + 44, !0) >>> 0,
                            J = T.buffer;
                          if (X + Y * 1 > J.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          Q = we(Ln, en, new Uint8Array(J, X, Y));
                        } else Q = void 0;
                        k = {
                          tag: "ok",
                          val: {
                            score: $e(Jt, T).getInt32((E >>> 0) + 8, !0) >>> 0,
                            reason: $e(Jt, T).getBigInt64((E >>> 0) + 16, !0),
                            extension: G,
                            mimetype: Q,
                          },
                        };
                      }
                      var Z = k;
                      i.resolve([Z]);
                      try {
                        de(E);
                      } catch (e) {
                        throw ((e = $(Sn, 0, e)), i.reject(e), e);
                      }
                      if ((i.exit(), typeof Z == "object" && Z.tag === "err"))
                        throw Z.val;
                      return Z.val;
                    } catch (e) {
                      throw (
                        i.isResolvedState() || (i.setErrored(e), i.reject(e)),
                        i.isExited() || i.exit({ skipExclusiveLockCheck: !0 }),
                        e
                      );
                    }
                  },
                })
              );
            }));
          var It;
          kt.prototype.classifyBufWith = async function (t, n) {
            var e,
              r = this;
            S(yn, 0).throwIfTrapped();
            var o = l(Mn, {
                componentIdx: 0,
                isAsync: !1,
                isManualAsync: !0,
                preserveFutureResult: !1,
                entryFnName: "exports2Hook4",
                callbackFnName: null,
                errHandling: "throw-result-err",
                callingWasmExport: !0,
                stringEncoding: "utf8",
                indexOnEntry: !0,
              }),
              a = o.task;
            if (
              (a.setCalleeIsAsync(!1),
              a.setFuncTypeIsAsync(!1),
              a.setReturnResultTypeIdx(29),
              !(await a.enter()))
            )
              throw (e = a.isErrored()) != null
                ? e
                : Error("failed to enter task");
            try {
              S(yn, 0).throwIfInterrupted();
            } catch (e) {
              throw (
                a.setErrored(e),
                a.reject(e),
                a.exit({ skipExclusiveLockCheck: !0 }),
                e
              );
            }
            var i = a.defaultThread().id();
            return (
              (Hn.value = +!!a.mayBlock()),
              a.setReturnMemoryIdx(0),
              a.setReturnMemory(T),
              a.setLiftMemory(T != null ? T : null),
              await he(sn, {
                taskID: a.id(),
                threadID: i,
                componentIdx: a.componentIdx(),
                fn: async function () {
                  try {
                    if (!(r instanceof kt))
                      throw TypeError(
                        'Resource error: Not a valid "Handle" resource.',
                      );
                    var e = r[Yr];
                    if (!e || !(Ie[e * 2 + 1] >= ht))
                      throw TypeError(
                        'Resource error: Not a valid "Handle" resource.',
                      );
                    var o = Ie[e * 2 + 1] - ht,
                      l = t,
                      s = Array.isArray(l) ? l.length : l.byteLength,
                      u = ce(0, 0, 1, s * 1);
                    u >>>= 0;
                    {
                      var c = T.buffer.byteLength - u;
                      if (c < 0 || s > c)
                        throw new Ln("realloc return: beyond end of memory");
                    }
                    var d,
                      m = s * 1;
                    if (Array.isArray(l)) {
                      var p = 0,
                        _ = new DataView(T.buffer);
                      for (var f of l)
                        (A("u8", f), _.setUint8(u + p, f, !0), (p += 1));
                    } else
                      ((d = new Uint8Array(l.buffer || l, l.byteOffset, m)),
                        new Uint8Array(T.buffer, u, m).set(d));
                    if (!(n instanceof pt))
                      throw TypeError(
                        'Resource error: Not a valid "Matcher" resource.',
                      );
                    var g = n[Yr];
                    if (!g || !(De[g * 2 + 1] >= ht))
                      throw TypeError(
                        'Resource error: Not a valid "Matcher" resource.',
                      );
                    var h = De[g * 2 + 1] - ht,
                      y;
                    try {
                      y = await ge(sn, {
                        taskID: a.id(),
                        threadID: i,
                        componentIdx: a.componentIdx(),
                        fn: function () {
                          return It(o, u, s, h);
                        },
                      });
                    } catch (e) {
                      return (
                        typeof V.Exception == "function" &&
                          e instanceof V.Exception &&
                          (e = new Ln(
                            "wasm trap: uncaught exception propagated out of component",
                            { cause: e },
                          )),
                        S(yn, 0).markTrapped(e),
                        a.setErrored(e),
                        a.reject(e),
                        a.exit(),
                        a.completionPromise()
                      );
                    }
                    a.endInitialInvocation();
                    var C;
                    if ($e(Jt, T).getUint8((y >>> 0) + 0, !0)) {
                      var b;
                      switch ($e(Jt, T).getUint8((y >>> 0) + 8, !0)) {
                        case 0:
                          var v = $e(Jt, T).getUint32((y >>> 0) + 12, !0) >>> 0,
                            R = $e(Jt, T).getUint32((y >>> 0) + 16, !0) >>> 0,
                            L = T.buffer;
                          if (v + R * 1 > L.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          b = {
                            tag: "invalid-input",
                            val: we(Ln, en, new Uint8Array(L, v, R)),
                          };
                          break;
                        case 1:
                          var E = $e(Jt, T).getUint32((y >>> 0) + 12, !0) >>> 0,
                            k = $e(Jt, T).getUint32((y >>> 0) + 16, !0) >>> 0,
                            I = T.buffer;
                          if (E + k * 1 > I.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          b = {
                            tag: "file-not-found",
                            val: we(Ln, en, new Uint8Array(I, E, k)),
                          };
                          break;
                        case 2:
                          var D = $e(Jt, T).getUint32((y >>> 0) + 12, !0) >>> 0,
                            x = $e(Jt, T).getUint32((y >>> 0) + 16, !0) >>> 0,
                            P = T.buffer;
                          if (D + x * 1 > P.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          b = {
                            tag: "io-error",
                            val: we(Ln, en, new Uint8Array(P, D, x)),
                          };
                          break;
                        case 3:
                          var N = $e(Jt, T).getUint32((y >>> 0) + 12, !0) >>> 0,
                            M = $e(Jt, T).getUint32((y >>> 0) + 16, !0) >>> 0,
                            w = T.buffer;
                          if (N + M * 1 > w.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          b = {
                            tag: "internal-error",
                            val: we(Ln, en, new Uint8Array(w, N, M)),
                          };
                      }
                      C = { tag: "err", val: b };
                    } else {
                      var F;
                      if ($e(Jt, T).getUint8((y >>> 0) + 24, !0)) {
                        var O = $e(Jt, T).getUint32((y >>> 0) + 28, !0) >>> 0,
                          B = $e(Jt, T).getUint32((y >>> 0) + 32, !0) >>> 0,
                          W = T.buffer;
                        if (O + B * 1 > W.byteLength)
                          throw new Ln(
                            "string pointer/length out of bounds of memory",
                          );
                        F = we(Ln, en, new Uint8Array(W, O, B));
                      } else F = void 0;
                      var q;
                      if ($e(Jt, T).getUint8((y >>> 0) + 36, !0)) {
                        var U = $e(Jt, T).getUint32((y >>> 0) + 40, !0) >>> 0,
                          H = $e(Jt, T).getUint32((y >>> 0) + 44, !0) >>> 0,
                          G = T.buffer;
                        if (U + H * 1 > G.byteLength)
                          throw new Ln(
                            "string pointer/length out of bounds of memory",
                          );
                        q = we(Ln, en, new Uint8Array(G, U, H));
                      } else q = void 0;
                      C = {
                        tag: "ok",
                        val: {
                          score: $e(Jt, T).getInt32((y >>> 0) + 8, !0) >>> 0,
                          reason: $e(Jt, T).getBigInt64((y >>> 0) + 16, !0),
                          extension: F,
                          mimetype: q,
                        },
                      };
                    }
                    var z = C;
                    a.resolve([z]);
                    try {
                      me(y);
                    } catch (e) {
                      throw ((e = $(Sn, 0, e)), a.reject(e), e);
                    }
                    if ((a.exit(), typeof z == "object" && z.tag === "err"))
                      throw z.val;
                    return z.val;
                  } catch (e) {
                    throw (
                      a.isResolvedState() || (a.setErrored(e), a.reject(e)),
                      a.isExited() || a.exit({ skipExclusiveLockCheck: !0 }),
                      e
                    );
                  }
                },
              })
            );
          };
          var Tt;
          async function Dt(e) {
            var t,
              n = this;
            S(yn, 0).throwIfTrapped();
            var r = l(Mn, {
                componentIdx: 0,
                isAsync: !1,
                isManualAsync: !0,
                preserveFutureResult: !1,
                entryFnName: "exports2Hook9",
                callbackFnName: null,
                errHandling: "throw-result-err",
                callingWasmExport: !0,
                stringEncoding: "utf8",
                indexOnEntry: !0,
              }),
              o = r.task;
            if (
              (o.setCalleeIsAsync(!1),
              o.setFuncTypeIsAsync(!1),
              o.setReturnResultTypeIdx(32),
              !(await o.enter()))
            )
              throw (t = o.isErrored()) != null
                ? t
                : Error("failed to enter task");
            try {
              S(yn, 0).throwIfInterrupted();
            } catch (e) {
              throw (
                o.setErrored(e),
                o.reject(e),
                o.exit({ skipExclusiveLockCheck: !0 }),
                e
              );
            }
            var a = o.defaultThread().id();
            return (
              (Hn.value = +!!o.mayBlock()),
              o.setReturnMemoryIdx(0),
              o.setReturnMemory(T),
              o.setLiftMemory(T != null ? T : null),
              await he(sn, {
                taskID: o.id(),
                threadID: a,
                componentIdx: o.componentIdx(),
                fn: async function () {
                  try {
                    var t;
                    try {
                      t = await ge(sn, {
                        taskID: o.id(),
                        threadID: a,
                        componentIdx: o.componentIdx(),
                        fn: function () {
                          return Tt(O(Zt, e));
                        },
                      });
                    } catch (e) {
                      return (
                        typeof V.Exception == "function" &&
                          e instanceof V.Exception &&
                          (e = new Ln(
                            "wasm trap: uncaught exception propagated out of component",
                            { cause: e },
                          )),
                        S(yn, 0).markTrapped(e),
                        o.setErrored(e),
                        o.reject(e),
                        o.exit(),
                        o.completionPromise()
                      );
                    }
                    o.endInitialInvocation();
                    var r;
                    if ($e(Jt, T).getUint8((t >>> 0) + 0, !0)) {
                      var i;
                      switch ($e(Jt, T).getUint8((t >>> 0) + 4, !0)) {
                        case 0:
                          var l = $e(Jt, T).getUint32((t >>> 0) + 8, !0) >>> 0,
                            s = $e(Jt, T).getUint32((t >>> 0) + 12, !0) >>> 0,
                            u = T.buffer;
                          if (l + s * 1 > u.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          i = {
                            tag: "invalid-input",
                            val: we(Ln, en, new Uint8Array(u, l, s)),
                          };
                          break;
                        case 1:
                          var d = $e(Jt, T).getUint32((t >>> 0) + 8, !0) >>> 0,
                            m = $e(Jt, T).getUint32((t >>> 0) + 12, !0) >>> 0,
                            p = T.buffer;
                          if (d + m * 1 > p.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          i = {
                            tag: "file-not-found",
                            val: we(Ln, en, new Uint8Array(p, d, m)),
                          };
                          break;
                        case 2:
                          var _ = $e(Jt, T).getUint32((t >>> 0) + 8, !0) >>> 0,
                            f = $e(Jt, T).getUint32((t >>> 0) + 12, !0) >>> 0,
                            g = T.buffer;
                          if (_ + f * 1 > g.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          i = {
                            tag: "io-error",
                            val: we(Ln, en, new Uint8Array(g, _, f)),
                          };
                          break;
                        case 3:
                          var h = $e(Jt, T).getUint32((t >>> 0) + 8, !0) >>> 0,
                            y = $e(Jt, T).getUint32((t >>> 0) + 12, !0) >>> 0,
                            C = T.buffer;
                          if (h + y * 1 > C.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          i = {
                            tag: "internal-error",
                            val: we(Ln, en, new Uint8Array(C, h, y)),
                          };
                      }
                      r = { tag: "err", val: i };
                    } else {
                      var b = $e(Jt, T).getInt32((t >>> 0) + 4, !0),
                        v = gt(rn, Ie, b);
                      if (!v.own)
                        throw new Ln("cannot lift a borrow handle as own");
                      if (v.scope !== 0)
                        throw new Ln(
                          "cannot remove owned resource while borrowed",
                        );
                      var R = n instanceof kt ? n : Object.create(kt.prototype);
                      (Object.defineProperty(R, Yr, { writable: !0, value: b }),
                        Te.register(R, b, R),
                        Object.defineProperty(R, bn, {
                          writable: !0,
                          value: function () {
                            Te.unregister(R);
                            var e = yt(an, Ie, b);
                            ((R[bn] = Pe),
                              (R[Yr] = void 0),
                              pn.stopped ||
                                st(wn, {
                                  componentIdx: 0,
                                  dtor: c[19],
                                  rep: e.rep,
                                }));
                          },
                        }),
                        (r = { tag: "ok", val: R }));
                    }
                    var L = r;
                    o.resolve([L]);
                    try {
                      Se(t);
                    } catch (e) {
                      throw ((e = $(Sn, 0, e)), o.reject(e), e);
                    }
                    if ((o.exit(), typeof L == "object" && L.tag === "err"))
                      throw L.val;
                    return L.val;
                  } catch (e) {
                    throw (
                      o.isResolvedState() || (o.setErrored(e), o.reject(e)),
                      o.isExited() || o.exit({ skipExclusiveLockCheck: !0 }),
                      e
                    );
                  }
                },
              })
            );
          }
          var xt;
          async function Bt(e, t) {
            var n;
            S(yn, 0).throwIfTrapped();
            var r = l(Mn, {
                componentIdx: 0,
                isAsync: !1,
                isManualAsync: !0,
                preserveFutureResult: !1,
                entryFnName: "exports2Hook11",
                callbackFnName: null,
                errHandling: "throw-result-err",
                callingWasmExport: !0,
                stringEncoding: "utf8",
                indexOnEntry: !0,
              }),
              o = r.task;
            if (
              (o.setCalleeIsAsync(!1),
              o.setFuncTypeIsAsync(!1),
              o.setReturnResultTypeIdx(29),
              !(await o.enter()))
            )
              throw (n = o.isErrored()) != null
                ? n
                : Error("failed to enter task");
            try {
              S(yn, 0).throwIfInterrupted();
            } catch (e) {
              throw (
                o.setErrored(e),
                o.reject(e),
                o.exit({ skipExclusiveLockCheck: !0 }),
                e
              );
            }
            var a = o.defaultThread().id();
            return (
              (Hn.value = +!!o.mayBlock()),
              o.setReturnMemoryIdx(0),
              o.setReturnMemory(T),
              o.setLiftMemory(T != null ? T : null),
              await he(sn, {
                taskID: o.id(),
                threadID: a,
                componentIdx: o.componentIdx(),
                fn: async function () {
                  try {
                    var n = e,
                      r = Array.isArray(n) ? n.length : n.byteLength,
                      i = ce(0, 0, 1, r * 1);
                    i >>>= 0;
                    {
                      var l = T.buffer.byteLength - i;
                      if (l < 0 || r > l)
                        throw new Ln("realloc return: beyond end of memory");
                    }
                    var s,
                      u = r * 1;
                    if (Array.isArray(n)) {
                      var c = 0,
                        d = new DataView(T.buffer);
                      for (var m of n)
                        (A("u8", m), d.setUint8(i + c, m, !0), (c += 1));
                    } else
                      ((s = new Uint8Array(n.buffer || n, n.byteOffset, u)),
                        new Uint8Array(T.buffer, i, u).set(s));
                    var p = t,
                      _ = p.length,
                      f = ce(0, 0, 4, _ * 8);
                    if (((f >>>= 0), f % 4 != 0))
                      throw new Ln("realloc return: result not aligned");
                    {
                      var g = T.buffer.byteLength - f;
                      if (g < 0 || _ > Math.floor(g / 8))
                        throw new Ln("realloc return: beyond end of memory");
                    }
                    if (
                      f < 0 ||
                      _ < 0 ||
                      _ > 33554431 ||
                      f > T.buffer.byteLength ||
                      _ > Math.floor((T.buffer.byteLength - f) / 8)
                    )
                      throw new Ln("wasm trap: out of bounds memory access");
                    for (var h = 0; h < _; h++) {
                      var y = p[h],
                        C = f + h * 8,
                        b = Vt(tn, y, ce, T),
                        v = b.ptr,
                        R = b.len;
                      ($e(Jt, T).setUint32(C + 4, R, !0),
                        $e(Jt, T).setUint32(C + 0, v, !0));
                    }
                    var L;
                    try {
                      L = await ge(sn, {
                        taskID: o.id(),
                        threadID: a,
                        componentIdx: o.componentIdx(),
                        fn: function () {
                          return xt(i, r, f, _);
                        },
                      });
                    } catch (e) {
                      return (
                        typeof V.Exception == "function" &&
                          e instanceof V.Exception &&
                          (e = new Ln(
                            "wasm trap: uncaught exception propagated out of component",
                            { cause: e },
                          )),
                        S(yn, 0).markTrapped(e),
                        o.setErrored(e),
                        o.reject(e),
                        o.exit(),
                        o.completionPromise()
                      );
                    }
                    o.endInitialInvocation();
                    var E;
                    if ($e(Jt, T).getUint8((L >>> 0) + 0, !0)) {
                      var k;
                      switch ($e(Jt, T).getUint8((L >>> 0) + 8, !0)) {
                        case 0:
                          var I = $e(Jt, T).getUint32((L >>> 0) + 12, !0) >>> 0,
                            D = $e(Jt, T).getUint32((L >>> 0) + 16, !0) >>> 0,
                            x = T.buffer;
                          if (I + D * 1 > x.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          k = {
                            tag: "invalid-input",
                            val: we(Ln, en, new Uint8Array(x, I, D)),
                          };
                          break;
                        case 1:
                          var P = $e(Jt, T).getUint32((L >>> 0) + 12, !0) >>> 0,
                            N = $e(Jt, T).getUint32((L >>> 0) + 16, !0) >>> 0,
                            M = T.buffer;
                          if (P + N * 1 > M.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          k = {
                            tag: "file-not-found",
                            val: we(Ln, en, new Uint8Array(M, P, N)),
                          };
                          break;
                        case 2:
                          var w = $e(Jt, T).getUint32((L >>> 0) + 12, !0) >>> 0,
                            F = $e(Jt, T).getUint32((L >>> 0) + 16, !0) >>> 0,
                            O = T.buffer;
                          if (w + F * 1 > O.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          k = {
                            tag: "io-error",
                            val: we(Ln, en, new Uint8Array(O, w, F)),
                          };
                          break;
                        case 3:
                          var B = $e(Jt, T).getUint32((L >>> 0) + 12, !0) >>> 0,
                            W = $e(Jt, T).getUint32((L >>> 0) + 16, !0) >>> 0,
                            q = T.buffer;
                          if (B + W * 1 > q.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          k = {
                            tag: "internal-error",
                            val: we(Ln, en, new Uint8Array(q, B, W)),
                          };
                      }
                      E = { tag: "err", val: k };
                    } else {
                      var U;
                      if ($e(Jt, T).getUint8((L >>> 0) + 24, !0)) {
                        var H = $e(Jt, T).getUint32((L >>> 0) + 28, !0) >>> 0,
                          G = $e(Jt, T).getUint32((L >>> 0) + 32, !0) >>> 0,
                          z = T.buffer;
                        if (H + G * 1 > z.byteLength)
                          throw new Ln(
                            "string pointer/length out of bounds of memory",
                          );
                        U = we(Ln, en, new Uint8Array(z, H, G));
                      } else U = void 0;
                      var j;
                      if ($e(Jt, T).getUint8((L >>> 0) + 36, !0)) {
                        var K = $e(Jt, T).getUint32((L >>> 0) + 40, !0) >>> 0,
                          Q = $e(Jt, T).getUint32((L >>> 0) + 44, !0) >>> 0,
                          X = T.buffer;
                        if (K + Q * 1 > X.byteLength)
                          throw new Ln(
                            "string pointer/length out of bounds of memory",
                          );
                        j = we(Ln, en, new Uint8Array(X, K, Q));
                      } else j = void 0;
                      E = {
                        tag: "ok",
                        val: {
                          score: $e(Jt, T).getInt32((L >>> 0) + 8, !0) >>> 0,
                          reason: $e(Jt, T).getBigInt64((L >>> 0) + 16, !0),
                          extension: U,
                          mimetype: j,
                        },
                      };
                    }
                    var Y = E;
                    o.resolve([Y]);
                    try {
                      Re(L);
                    } catch (e) {
                      throw ((e = $(Sn, 0, e)), o.reject(e), e);
                    }
                    if ((o.exit(), typeof Y == "object" && Y.tag === "err"))
                      throw Y.val;
                    return Y.val;
                  } catch (e) {
                    throw (
                      o.isResolvedState() || (o.setErrored(e), o.reject(e)),
                      o.isExited() || o.exit({ skipExclusiveLockCheck: !0 }),
                      e
                    );
                  }
                },
              })
            );
          }
          var Wt;
          async function qt(e, t) {
            var n;
            S(yn, 0).throwIfTrapped();
            var r = l(Mn, {
                componentIdx: 0,
                isAsync: !1,
                isManualAsync: !0,
                preserveFutureResult: !1,
                entryFnName: "exports2Hook13",
                callbackFnName: null,
                errHandling: "throw-result-err",
                callingWasmExport: !0,
                stringEncoding: "utf8",
                indexOnEntry: !0,
              }),
              o = r.task;
            if (
              (o.setCalleeIsAsync(!1),
              o.setFuncTypeIsAsync(!1),
              o.setReturnResultTypeIdx(35),
              !(await o.enter()))
            )
              throw (n = o.isErrored()) != null
                ? n
                : Error("failed to enter task");
            try {
              S(yn, 0).throwIfInterrupted();
            } catch (e) {
              throw (
                o.setErrored(e),
                o.reject(e),
                o.exit({ skipExclusiveLockCheck: !0 }),
                e
              );
            }
            var a = o.defaultThread().id();
            return (
              (Hn.value = +!!o.mayBlock()),
              o.setReturnMemoryIdx(0),
              o.setReturnMemory(T),
              o.setLiftMemory(T != null ? T : null),
              await he(sn, {
                taskID: o.id(),
                threadID: a,
                componentIdx: o.componentIdx(),
                fn: async function () {
                  try {
                    var n = e,
                      r = Array.isArray(n) ? n.length : n.byteLength,
                      i = ce(0, 0, 1, r * 1);
                    i >>>= 0;
                    {
                      var l = T.buffer.byteLength - i;
                      if (l < 0 || r > l)
                        throw new Ln("realloc return: beyond end of memory");
                    }
                    var s,
                      u = r * 1;
                    if (Array.isArray(n)) {
                      var c = 0,
                        d = new DataView(T.buffer);
                      for (var m of n)
                        (A("u8", m), d.setUint8(i + c, m, !0), (c += 1));
                    } else
                      ((s = new Uint8Array(n.buffer || n, n.byteOffset, u)),
                        new Uint8Array(T.buffer, i, u).set(s));
                    var p;
                    try {
                      p = await ge(sn, {
                        taskID: o.id(),
                        threadID: a,
                        componentIdx: o.componentIdx(),
                        fn: function () {
                          return Wt(i, r, +!!t);
                        },
                      });
                    } catch (e) {
                      return (
                        typeof V.Exception == "function" &&
                          e instanceof V.Exception &&
                          (e = new Ln(
                            "wasm trap: uncaught exception propagated out of component",
                            { cause: e },
                          )),
                        S(yn, 0).markTrapped(e),
                        o.setErrored(e),
                        o.reject(e),
                        o.exit(),
                        o.completionPromise()
                      );
                    }
                    o.endInitialInvocation();
                    var _;
                    if ($e(Jt, T).getUint8((p >>> 0) + 0, !0)) {
                      var f;
                      switch ($e(Jt, T).getUint8((p >>> 0) + 4, !0)) {
                        case 0:
                          var g = $e(Jt, T).getUint32((p >>> 0) + 8, !0) >>> 0,
                            h = $e(Jt, T).getUint32((p >>> 0) + 12, !0) >>> 0,
                            y = T.buffer;
                          if (g + h * 1 > y.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          f = {
                            tag: "invalid-media",
                            val: we(Ln, en, new Uint8Array(y, g, h)),
                          };
                          break;
                        case 1:
                          var C = $e(Jt, T).getUint32((p >>> 0) + 8, !0) >>> 0,
                            b = $e(Jt, T).getUint32((p >>> 0) + 12, !0) >>> 0,
                            v = T.buffer;
                          if (C + b * 1 > v.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          f = {
                            tag: "internal-error",
                            val: we(Ln, en, new Uint8Array(v, C, b)),
                          };
                      }
                      _ = { tag: "err", val: f };
                    } else {
                      var R = $e(Jt, T).getUint32((p >>> 0) + 4, !0) >>> 0,
                        L = $e(Jt, T).getUint32((p >>> 0) + 8, !0);
                      if (
                        R < 0 ||
                        L < 0 ||
                        L > 268435455 ||
                        R > T.buffer.byteLength ||
                        L > Math.floor((T.buffer.byteLength - R) / 1)
                      )
                        throw new Ln("wasm trap: out of bounds memory access");
                      if (R % 1 != 0)
                        throw TypeError(
                          "list pointer [" + R + "] is not aligned to 1",
                        );
                      _ = {
                        tag: "ok",
                        val: new Uint8Array(T.buffer, R, L).slice(),
                      };
                    }
                    var E = _;
                    o.resolve([E]);
                    try {
                      Le(p);
                    } catch (e) {
                      throw ((e = $(Sn, 0, e)), o.reject(e), e);
                    }
                    if ((o.exit(), typeof E == "object" && E.tag === "err"))
                      throw E.val;
                    return E.val;
                  } catch (e) {
                    throw (
                      o.isResolvedState() || (o.setErrored(e), o.reject(e)),
                      o.isExited() || o.exit({ skipExclusiveLockCheck: !0 }),
                      e
                    );
                  }
                },
              })
            );
          }
          var Ut;
          async function Gt(e, t, n) {
            var r;
            S(yn, 0).throwIfTrapped();
            var o = l(Mn, {
                componentIdx: 0,
                isAsync: !1,
                isManualAsync: !0,
                preserveFutureResult: !1,
                entryFnName: "exports2Hook15",
                callbackFnName: null,
                errHandling: "throw-result-err",
                callingWasmExport: !0,
                stringEncoding: "utf8",
                indexOnEntry: !0,
              }),
              a = o.task;
            if (
              (a.setCalleeIsAsync(!1),
              a.setFuncTypeIsAsync(!1),
              a.setReturnResultTypeIdx(37),
              !(await a.enter()))
            )
              throw (r = a.isErrored()) != null
                ? r
                : Error("failed to enter task");
            try {
              S(yn, 0).throwIfInterrupted();
            } catch (e) {
              throw (
                a.setErrored(e),
                a.reject(e),
                a.exit({ skipExclusiveLockCheck: !0 }),
                e
              );
            }
            var i = a.defaultThread().id();
            return (
              (Hn.value = +!!a.mayBlock()),
              a.setReturnMemoryIdx(0),
              a.setReturnMemory(T),
              a.setLiftMemory(T != null ? T : null),
              await he(sn, {
                taskID: a.id(),
                threadID: i,
                componentIdx: a.componentIdx(),
                fn: async function () {
                  try {
                    var r = e,
                      o = Array.isArray(r) ? r.length : r.byteLength,
                      l = ce(0, 0, 1, o * 1);
                    l >>>= 0;
                    {
                      var s = T.buffer.byteLength - l;
                      if (s < 0 || o > s)
                        throw new Ln("realloc return: beyond end of memory");
                    }
                    var u,
                      c = o * 1;
                    if (Array.isArray(r)) {
                      var d = 0,
                        m = new DataView(T.buffer);
                      for (var p of r)
                        (A("u8", p), m.setUint8(l + d, p, !0), (d += 1));
                    } else
                      ((u = new Uint8Array(r.buffer || r, r.byteOffset, c)),
                        new Uint8Array(T.buffer, l, c).set(u));
                    var _ = t,
                      f = _.length,
                      g = ce(0, 0, 4, f * 8);
                    if (((g >>>= 0), g % 4 != 0))
                      throw new Ln("realloc return: result not aligned");
                    {
                      var h = T.buffer.byteLength - g;
                      if (h < 0 || f > Math.floor(h / 8))
                        throw new Ln("realloc return: beyond end of memory");
                    }
                    if (
                      g < 0 ||
                      f < 0 ||
                      f > 33554431 ||
                      g > T.buffer.byteLength ||
                      f > Math.floor((T.buffer.byteLength - g) / 8)
                    )
                      throw new Ln("wasm trap: out of bounds memory access");
                    for (var y = 0; y < f; y++) {
                      var C = _[y],
                        b = g + y * 8,
                        v = Vt(tn, C, ce, T),
                        R = v.ptr,
                        L = v.len;
                      ($e(Jt, T).setUint32(b + 4, L, !0),
                        $e(Jt, T).setUint32(b + 0, R, !0));
                    }
                    var E = n,
                      k,
                      I,
                      D;
                    if (E == null) ((k = 0), (I = 0), (D = 0));
                    else {
                      var v = Vt(tn, E, ce, T),
                        x = v.ptr,
                        P = v.len;
                      ((k = 1), (I = x), (D = P));
                    }
                    var N;
                    try {
                      N = await ge(sn, {
                        taskID: a.id(),
                        threadID: i,
                        componentIdx: a.componentIdx(),
                        fn: function () {
                          return Ut(l, o, g, f, k, I, D);
                        },
                      });
                    } catch (e) {
                      return (
                        typeof V.Exception == "function" &&
                          e instanceof V.Exception &&
                          (e = new Ln(
                            "wasm trap: uncaught exception propagated out of component",
                            { cause: e },
                          )),
                        S(yn, 0).markTrapped(e),
                        a.setErrored(e),
                        a.reject(e),
                        a.exit(),
                        a.completionPromise()
                      );
                    }
                    a.endInitialInvocation();
                    var M;
                    if ($e(Jt, T).getUint8((N >>> 0) + 0, !0)) {
                      var w;
                      switch ($e(Jt, T).getUint8((N >>> 0) + 4, !0)) {
                        case 0:
                          var F = $e(Jt, T).getUint32((N >>> 0) + 8, !0) >>> 0,
                            O = $e(Jt, T).getUint32((N >>> 0) + 12, !0) >>> 0,
                            B = T.buffer;
                          if (F + O * 1 > B.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          w = {
                            tag: "invalid-allowlists",
                            val: we(Ln, en, new Uint8Array(B, F, O)),
                          };
                          break;
                        case 1:
                          w = {
                            tag: "engine-error",
                            val: $e(Jt, T).getInt32((N >>> 0) + 8, !0) >>> 0,
                          };
                      }
                      M = { tag: "err", val: w };
                    } else {
                      var W;
                      if ($e(Jt, T).getUint8((N >>> 0) + 8, !0)) {
                        var q;
                        if ($e(Jt, T).getUint8((N >>> 0) + 12, !0)) {
                          var U = $e(Jt, T).getUint32((N >>> 0) + 16, !0) >>> 0,
                            H = $e(Jt, T).getUint32((N >>> 0) + 20, !0) >>> 0,
                            G = T.buffer;
                          if (U + H * 1 > G.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          q = we(Ln, en, new Uint8Array(G, U, H));
                        } else q = void 0;
                        var z = $e(Jt, T).getUint32((N >>> 0) + 28, !0),
                          j = $e(Jt, T).getUint32((N >>> 0) + 24, !0) >>> 0;
                        if (
                          j < 0 ||
                          z < 0 ||
                          z > 33554431 ||
                          j > T.buffer.byteLength ||
                          z > Math.floor((T.buffer.byteLength - j) / 8)
                        )
                          throw new Ln(
                            "wasm trap: out of bounds memory access",
                          );
                        if (j % 4 != 0)
                          throw TypeError(
                            "list pointer [" + j + "] is not aligned to 4",
                          );
                        for (var K = [], Q = 0; Q < z; Q++) {
                          var X = j + Q * 8,
                            Y = $e(Jt, T).getUint32(X + 0, !0) >>> 0,
                            J = $e(Jt, T).getUint32(X + 4, !0) >>> 0,
                            Z = T.buffer;
                          if (Y + J * 1 > Z.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          var ee = we(Ln, en, new Uint8Array(Z, Y, J));
                          K.push(ee);
                        }
                        var te = $e(Jt, T).getUint32((N >>> 0) + 36, !0),
                          ne = $e(Jt, T).getUint32((N >>> 0) + 32, !0) >>> 0;
                        if (
                          ne < 0 ||
                          te < 0 ||
                          te > 33554431 ||
                          ne > T.buffer.byteLength ||
                          te > Math.floor((T.buffer.byteLength - ne) / 8)
                        )
                          throw new Ln(
                            "wasm trap: out of bounds memory access",
                          );
                        if (ne % 4 != 0)
                          throw TypeError(
                            "list pointer [" + ne + "] is not aligned to 4",
                          );
                        for (var re = [], oe = 0; oe < te; oe++) {
                          var ae = ne + oe * 8,
                            ie = $e(Jt, T).getUint32(ae + 0, !0) >>> 0,
                            le = $e(Jt, T).getUint32(ae + 4, !0) >>> 0,
                            se = T.buffer;
                          if (ie + le * 1 > se.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          var ue = we(Ln, en, new Uint8Array(se, ie, le));
                          re.push(ue);
                        }
                        var de = $e(Jt, T).getUint32((N >>> 0) + 44, !0),
                          me = $e(Jt, T).getUint32((N >>> 0) + 40, !0) >>> 0;
                        if (
                          me < 0 ||
                          de < 0 ||
                          de > 33554431 ||
                          me > T.buffer.byteLength ||
                          de > Math.floor((T.buffer.byteLength - me) / 8)
                        )
                          throw new Ln(
                            "wasm trap: out of bounds memory access",
                          );
                        if (me % 4 != 0)
                          throw TypeError(
                            "list pointer [" + me + "] is not aligned to 4",
                          );
                        for (var pe = [], _e = 0; _e < de; _e++) {
                          var fe = me + _e * 8,
                            he = $e(Jt, T).getUint32(fe + 0, !0) >>> 0,
                            ye = $e(Jt, T).getUint32(fe + 4, !0) >>> 0,
                            Ce = T.buffer;
                          if (he + ye * 1 > Ce.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          var be = we(Ln, en, new Uint8Array(Ce, he, ye));
                          pe.push(be);
                        }
                        var ve = $e(Jt, T).getUint32((N >>> 0) + 52, !0),
                          Se = $e(Jt, T).getUint32((N >>> 0) + 48, !0) >>> 0;
                        if (
                          Se < 0 ||
                          ve < 0 ||
                          ve > 33554431 ||
                          Se > T.buffer.byteLength ||
                          ve > Math.floor((T.buffer.byteLength - Se) / 8)
                        )
                          throw new Ln(
                            "wasm trap: out of bounds memory access",
                          );
                        if (Se % 4 != 0)
                          throw TypeError(
                            "list pointer [" + Se + "] is not aligned to 4",
                          );
                        for (var Re = [], Le = 0; Le < ve; Le++) {
                          var ke = Se + Le * 8,
                            Ie = $e(Jt, T).getUint32(ke + 0, !0) >>> 0,
                            Te = $e(Jt, T).getUint32(ke + 4, !0) >>> 0,
                            De = T.buffer;
                          if (Ie + Te * 1 > De.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          var xe = we(Ln, en, new Uint8Array(De, Ie, Te));
                          Re.push(xe);
                        }
                        var Pe = $e(Jt, T).getUint32((N >>> 0) + 60, !0),
                          Ne = $e(Jt, T).getUint32((N >>> 0) + 56, !0) >>> 0;
                        if (
                          Ne < 0 ||
                          Pe < 0 ||
                          Pe > 16777215 ||
                          Ne > T.buffer.byteLength ||
                          Pe > Math.floor((T.buffer.byteLength - Ne) / 16)
                        )
                          throw new Ln(
                            "wasm trap: out of bounds memory access",
                          );
                        if (Ne % 4 != 0)
                          throw TypeError(
                            "list pointer [" + Ne + "] is not aligned to 4",
                          );
                        for (var Me = [], Ae = 0; Ae < Pe; Ae++) {
                          var Fe = Ne + Ae * 16,
                            Oe = $e(Jt, T).getUint32(Fe + 0, !0) >>> 0,
                            Be = $e(Jt, T).getUint32(Fe + 4, !0) >>> 0,
                            We = T.buffer;
                          if (Oe + Be * 1 > We.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          var qe = we(Ln, en, new Uint8Array(We, Oe, Be)),
                            Ue = $e(Jt, T).getUint32(Fe + 8, !0) >>> 0,
                            Ve = $e(Jt, T).getUint32(Fe + 12, !0) >>> 0,
                            He = T.buffer;
                          if (Ue + Ve * 1 > He.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          var Ge = we(Ln, en, new Uint8Array(He, Ue, Ve));
                          Me.push({ action: qe, parameters: Ge });
                        }
                        W = {
                          digitalSourceType: q,
                          make: K,
                          model: re,
                          aiSystemUsed: pe,
                          publisher: Re,
                          history: Me,
                        };
                      } else W = void 0;
                      M = {
                        tag: "ok",
                        val: {
                          iptc: {
                            createdWithGenai:
                              $e(Jt, T).getUint8((N >>> 0) + 4, !0) !== 0,
                            editedWithGenai:
                              $e(Jt, T).getUint8((N >>> 0) + 5, !0) !== 0,
                          },
                          c2pa: {
                            createdWithGenai:
                              $e(Jt, T).getUint8((N >>> 0) + 6, !0) !== 0,
                            editedWithGenai:
                              $e(Jt, T).getUint8((N >>> 0) + 7, !0) !== 0,
                          },
                          mapped: W,
                        },
                      };
                    }
                    var ze = M;
                    a.resolve([ze]);
                    try {
                      Ee(N);
                    } catch (e) {
                      throw ((e = $(Sn, 0, e)), a.reject(e), e);
                    }
                    if ((a.exit(), typeof ze == "object" && ze.tag === "err"))
                      throw ze.val;
                    return ze.val;
                  } catch (e) {
                    throw (
                      a.isResolvedState() || (a.setErrored(e), a.reject(e)),
                      a.isExited() || a.exit({ skipExclusiveLockCheck: !0 }),
                      e
                    );
                  }
                },
              })
            );
          }
          var zt;
          async function on(e, t, n) {
            var r;
            S(yn, 0).throwIfTrapped();
            var o = l(Mn, {
                componentIdx: 0,
                isAsync: !1,
                isManualAsync: !0,
                preserveFutureResult: !1,
                entryFnName: "exports2Hook17",
                callbackFnName: null,
                errHandling: "throw-result-err",
                callingWasmExport: !0,
                stringEncoding: "utf8",
                indexOnEntry: !0,
              }),
              a = o.task;
            if (
              (a.setCalleeIsAsync(!1),
              a.setFuncTypeIsAsync(!1),
              a.setReturnResultTypeIdx(39),
              !(await a.enter()))
            )
              throw (r = a.isErrored()) != null
                ? r
                : Error("failed to enter task");
            try {
              S(yn, 0).throwIfInterrupted();
            } catch (e) {
              throw (
                a.setErrored(e),
                a.reject(e),
                a.exit({ skipExclusiveLockCheck: !0 }),
                e
              );
            }
            var i = a.defaultThread().id();
            return (
              (Hn.value = +!!a.mayBlock()),
              a.setReturnMemoryIdx(0),
              a.setReturnMemory(T),
              a.setLiftMemory(T != null ? T : null),
              await he(sn, {
                taskID: a.id(),
                threadID: i,
                componentIdx: a.componentIdx(),
                fn: async function () {
                  try {
                    var r = ce(0, 0, 4, 68),
                      o = e,
                      l = Array.isArray(o) ? o.length : o.byteLength,
                      s = ce(0, 0, 1, l * 1);
                    s >>>= 0;
                    {
                      var u = T.buffer.byteLength - s;
                      if (u < 0 || l > u)
                        throw new Ln("realloc return: beyond end of memory");
                    }
                    var c,
                      d = l * 1;
                    if (Array.isArray(o)) {
                      var m = 0,
                        p = new DataView(T.buffer);
                      for (var _ of o)
                        (A("u8", _), p.setUint8(s + m, _, !0), (m += 1));
                    } else
                      ((c = new Uint8Array(o.buffer || o, o.byteOffset, d)),
                        new Uint8Array(T.buffer, s, d).set(c));
                    ($e(Jt, T).setUint32(r + 4, l, !0),
                      $e(Jt, T).setUint32(r + 0, s, !0));
                    var f = t.digitalSourceType,
                      g = t.make,
                      h = t.model,
                      y = t.aiSystemUsed,
                      C = t.publisher,
                      b = t.history,
                      v = f;
                    if (v == null) $e(Jt, T).setInt8(r + 8, 0, !0);
                    else {
                      var R = v;
                      $e(Jt, T).setInt8(r + 8, 1, !0);
                      var L = Vt(tn, R, ce, T),
                        E = L.ptr,
                        k = L.len;
                      ($e(Jt, T).setUint32(r + 16, k, !0),
                        $e(Jt, T).setUint32(r + 12, E, !0));
                    }
                    var I = g,
                      D = I.length,
                      x = ce(0, 0, 4, D * 8);
                    if (((x >>>= 0), x % 4 != 0))
                      throw new Ln("realloc return: result not aligned");
                    {
                      var P = T.buffer.byteLength - x;
                      if (P < 0 || D > Math.floor(P / 8))
                        throw new Ln("realloc return: beyond end of memory");
                    }
                    if (
                      x < 0 ||
                      D < 0 ||
                      D > 33554431 ||
                      x > T.buffer.byteLength ||
                      D > Math.floor((T.buffer.byteLength - x) / 8)
                    )
                      throw new Ln("wasm trap: out of bounds memory access");
                    for (var N = 0; N < D; N++) {
                      var M = I[N],
                        w = x + N * 8,
                        L = Vt(tn, M, ce, T),
                        F = L.ptr,
                        O = L.len;
                      ($e(Jt, T).setUint32(w + 4, O, !0),
                        $e(Jt, T).setUint32(w + 0, F, !0));
                    }
                    ($e(Jt, T).setUint32(r + 24, D, !0),
                      $e(Jt, T).setUint32(r + 20, x, !0));
                    var B = h,
                      W = B.length,
                      q = ce(0, 0, 4, W * 8);
                    if (((q >>>= 0), q % 4 != 0))
                      throw new Ln("realloc return: result not aligned");
                    {
                      var U = T.buffer.byteLength - q;
                      if (U < 0 || W > Math.floor(U / 8))
                        throw new Ln("realloc return: beyond end of memory");
                    }
                    if (
                      q < 0 ||
                      W < 0 ||
                      W > 33554431 ||
                      q > T.buffer.byteLength ||
                      W > Math.floor((T.buffer.byteLength - q) / 8)
                    )
                      throw new Ln("wasm trap: out of bounds memory access");
                    for (var H = 0; H < W; H++) {
                      var G = B[H],
                        z = q + H * 8,
                        L = Vt(tn, G, ce, T),
                        j = L.ptr,
                        K = L.len;
                      ($e(Jt, T).setUint32(z + 4, K, !0),
                        $e(Jt, T).setUint32(z + 0, j, !0));
                    }
                    ($e(Jt, T).setUint32(r + 32, W, !0),
                      $e(Jt, T).setUint32(r + 28, q, !0));
                    var Q = y,
                      X = Q.length,
                      Y = ce(0, 0, 4, X * 8);
                    if (((Y >>>= 0), Y % 4 != 0))
                      throw new Ln("realloc return: result not aligned");
                    {
                      var J = T.buffer.byteLength - Y;
                      if (J < 0 || X > Math.floor(J / 8))
                        throw new Ln("realloc return: beyond end of memory");
                    }
                    if (
                      Y < 0 ||
                      X < 0 ||
                      X > 33554431 ||
                      Y > T.buffer.byteLength ||
                      X > Math.floor((T.buffer.byteLength - Y) / 8)
                    )
                      throw new Ln("wasm trap: out of bounds memory access");
                    for (var Z = 0; Z < X; Z++) {
                      var ee = Q[Z],
                        te = Y + Z * 8,
                        L = Vt(tn, ee, ce, T),
                        ne = L.ptr,
                        re = L.len;
                      ($e(Jt, T).setUint32(te + 4, re, !0),
                        $e(Jt, T).setUint32(te + 0, ne, !0));
                    }
                    ($e(Jt, T).setUint32(r + 40, X, !0),
                      $e(Jt, T).setUint32(r + 36, Y, !0));
                    var oe = C,
                      ae = oe.length,
                      ie = ce(0, 0, 4, ae * 8);
                    if (((ie >>>= 0), ie % 4 != 0))
                      throw new Ln("realloc return: result not aligned");
                    {
                      var le = T.buffer.byteLength - ie;
                      if (le < 0 || ae > Math.floor(le / 8))
                        throw new Ln("realloc return: beyond end of memory");
                    }
                    if (
                      ie < 0 ||
                      ae < 0 ||
                      ae > 33554431 ||
                      ie > T.buffer.byteLength ||
                      ae > Math.floor((T.buffer.byteLength - ie) / 8)
                    )
                      throw new Ln("wasm trap: out of bounds memory access");
                    for (var se = 0; se < ae; se++) {
                      var ue = oe[se],
                        de = ie + se * 8,
                        L = Vt(tn, ue, ce, T),
                        me = L.ptr,
                        pe = L.len;
                      ($e(Jt, T).setUint32(de + 4, pe, !0),
                        $e(Jt, T).setUint32(de + 0, me, !0));
                    }
                    ($e(Jt, T).setUint32(r + 48, ae, !0),
                      $e(Jt, T).setUint32(r + 44, ie, !0));
                    var _e = b,
                      fe = _e.length,
                      he = ce(0, 0, 4, fe * 16);
                    if (((he >>>= 0), he % 4 != 0))
                      throw new Ln("realloc return: result not aligned");
                    {
                      var ye = T.buffer.byteLength - he;
                      if (ye < 0 || fe > Math.floor(ye / 16))
                        throw new Ln("realloc return: beyond end of memory");
                    }
                    if (
                      he < 0 ||
                      fe < 0 ||
                      fe > 16777215 ||
                      he > T.buffer.byteLength ||
                      fe > Math.floor((T.buffer.byteLength - he) / 16)
                    )
                      throw new Ln("wasm trap: out of bounds memory access");
                    for (var Ce = 0; Ce < fe; Ce++) {
                      var be = _e[Ce],
                        ve = he + Ce * 16,
                        Se = be.action,
                        Re = be.parameters,
                        L = Vt(tn, Se, ce, T),
                        Le = L.ptr,
                        Ee = L.len;
                      ($e(Jt, T).setUint32(ve + 4, Ee, !0),
                        $e(Jt, T).setUint32(ve + 0, Le, !0));
                      var L = Vt(tn, Re, ce, T),
                        Ie = L.ptr,
                        Te = L.len;
                      ($e(Jt, T).setUint32(ve + 12, Te, !0),
                        $e(Jt, T).setUint32(ve + 8, Ie, !0));
                    }
                    ($e(Jt, T).setUint32(r + 56, fe, !0),
                      $e(Jt, T).setUint32(r + 52, he, !0));
                    var De = n,
                      xe = De.length,
                      Pe = ce(0, 0, 4, xe * 8);
                    if (((Pe >>>= 0), Pe % 4 != 0))
                      throw new Ln("realloc return: result not aligned");
                    {
                      var Ne = T.buffer.byteLength - Pe;
                      if (Ne < 0 || xe > Math.floor(Ne / 8))
                        throw new Ln("realloc return: beyond end of memory");
                    }
                    if (
                      Pe < 0 ||
                      xe < 0 ||
                      xe > 33554431 ||
                      Pe > T.buffer.byteLength ||
                      xe > Math.floor((T.buffer.byteLength - Pe) / 8)
                    )
                      throw new Ln("wasm trap: out of bounds memory access");
                    for (var Me = 0; Me < xe; Me++) {
                      var Ae = De[Me],
                        Fe = Pe + Me * 8,
                        L = Vt(tn, Ae, ce, T),
                        Oe = L.ptr,
                        Be = L.len;
                      ($e(Jt, T).setUint32(Fe + 4, Be, !0),
                        $e(Jt, T).setUint32(Fe + 0, Oe, !0));
                    }
                    ($e(Jt, T).setUint32(r + 64, xe, !0),
                      $e(Jt, T).setUint32(r + 60, Pe, !0));
                    var We;
                    try {
                      We = await ge(sn, {
                        taskID: a.id(),
                        threadID: i,
                        componentIdx: a.componentIdx(),
                        fn: function () {
                          return zt(r);
                        },
                      });
                    } catch (e) {
                      return (
                        typeof V.Exception == "function" &&
                          e instanceof V.Exception &&
                          (e = new Ln(
                            "wasm trap: uncaught exception propagated out of component",
                            { cause: e },
                          )),
                        S(yn, 0).markTrapped(e),
                        a.setErrored(e),
                        a.reject(e),
                        a.exit(),
                        a.completionPromise()
                      );
                    }
                    a.endInitialInvocation();
                    var qe;
                    if ($e(Jt, T).getUint8((We >>> 0) + 0, !0)) {
                      var Ue;
                      switch ($e(Jt, T).getUint8((We >>> 0) + 4, !0)) {
                        case 0:
                          var Ve =
                              $e(Jt, T).getUint32((We >>> 0) + 8, !0) >>> 0,
                            He = $e(Jt, T).getUint32((We >>> 0) + 12, !0) >>> 0,
                            Ge = T.buffer;
                          if (Ve + He * 1 > Ge.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          Ue = {
                            tag: "invalid-fields",
                            val: we(Ln, en, new Uint8Array(Ge, Ve, He)),
                          };
                          break;
                        case 1:
                          Ue = { tag: "unsupported" };
                          break;
                        case 2:
                          var ze =
                              $e(Jt, T).getUint32((We >>> 0) + 8, !0) >>> 0,
                            je = $e(Jt, T).getUint32((We >>> 0) + 12, !0) >>> 0,
                            Ke = T.buffer;
                          if (ze + je * 1 > Ke.byteLength)
                            throw new Ln(
                              "string pointer/length out of bounds of memory",
                            );
                          Ue = {
                            tag: "refused",
                            val: we(Ln, en, new Uint8Array(Ke, ze, je)),
                          };
                      }
                      qe = { tag: "err", val: Ue };
                    } else {
                      var Qe = $e(Jt, T).getUint32((We >>> 0) + 4, !0) >>> 0,
                        Xe = $e(Jt, T).getUint32((We >>> 0) + 8, !0);
                      if (
                        Qe < 0 ||
                        Xe < 0 ||
                        Xe > 268435455 ||
                        Qe > T.buffer.byteLength ||
                        Xe > Math.floor((T.buffer.byteLength - Qe) / 1)
                      )
                        throw new Ln("wasm trap: out of bounds memory access");
                      if (Qe % 1 != 0)
                        throw TypeError(
                          "list pointer [" + Qe + "] is not aligned to 1",
                        );
                      qe = {
                        tag: "ok",
                        val: new Uint8Array(T.buffer, Qe, Xe).slice(),
                      };
                    }
                    var Ye = qe;
                    a.resolve([Ye]);
                    try {
                      ke(We);
                    } catch (e) {
                      throw ((e = $(Sn, 0, e)), a.reject(e), e);
                    }
                    if ((a.exit(), typeof Ye == "object" && Ye.tag === "err"))
                      throw Ye.val;
                    return Ye.val;
                  } catch (e) {
                    throw (
                      a.isResolvedState() || (a.setErrored(e), a.reject(e)),
                      a.isExited() || a.exit({ skipExclusiveLockCheck: !0 }),
                      e
                    );
                  }
                },
              })
            );
          }
          var un = wt.bind(null, Ar, {
              streamTableIdx: 0,
              callerComponentIdx: 0,
              elemMeta: {
                liftFn: He,
                lowerFn: it.bind(void 0, Zt),
                payloadTypeName: "U8",
                isNone: !1,
                isNumeric: !0,
                isBorrowed: !1,
                isAsyncValue: !1,
                typedArray: Uint8Array,
                flatCount: 1,
                align32: 1,
                size32: 1,
              },
            }),
            cn = Nt.bind(null, Ur, { streamTableIdx: 0, componentIdx: 0 }),
            _n = Ce.bind(null, Gr, { futureTableIdx: 0, componentIdx: 0 });
          function fn(e) {
            var t = yt(an, J, e);
            if (t.own) {
              var n = Z.get(t.rep);
              n
                ? (Z.delete(t.rep), pn.disposed.add(n), n[bn] && n[bn]())
                : fo[Xr] && fo[Xr](t.rep);
            }
          }
          function gn(e) {
            var t = yt(an, ne, e);
            if (t.own) {
              var n = re.get(t.rep);
              n
                ? (re.delete(t.rep), pn.disposed.add(n), n[bn] && n[bn]())
                : ho[Xr] && ho[Xr](t.rep);
            }
          }
          function hn(e) {
            var t = yt(an, f, e);
            if (t.own) {
              var n = g.get(t.rep);
              n
                ? (g.delete(t.rep), pn.disposed.add(n), n[bn] && n[bn]())
                : Do[Xr] && Do[Xr](t.rep);
            }
          }
          var vn = new V.Suspending(
              fe(
                Jr,
                0,
                $t.bind(null, Wr, {
                  streamTableIdx: 0,
                  isAsync: !1,
                  componentIdx: 0,
                }),
              ),
            ),
            En = new V.Suspending(
              fe(
                Jr,
                0,
                Pt.bind(null, qr, {
                  streamTableIdx: 0,
                  isAsync: !1,
                  componentIdx: 0,
                }),
              ),
            ),
            kn = Mt.bind(null, Vr, { streamTableIdx: 0, componentIdx: 0 }),
            In = Ce.bind(null, Gr, { futureTableIdx: 1, componentIdx: 0 }),
            Tn = C.bind(null, Bn, 0, !1),
            Dn = q(
              eo,
              L(Rn, 0, Tn, !0),
              fe(Jr, 0, function (e) {
                return Tn(e, !0);
              }),
            ),
            xn = b.bind(null, Fn, 0),
            $n = Qt.bind(null, Gn, 0),
            Pn = jt.bind(null, Qn, 0),
            Nn = Kt.bind(null, Kn, 0),
            Wn = y.bind(null, Vn, {
              trampolineIdx: 15,
              componentIdx: 0,
              isAsync: !1,
              isManualAsync: d.manuallyAsync,
              paramLiftFns: [He],
              resultLowerFns: [],
              hasResultPointer: !1,
              funcTypeIsAsync: !1,
              getCallbackFn: function () {
                return null;
              },
              getPostReturnFn: function () {
                return null;
              },
              isCancellable: !1,
              memoryIdx: null,
              stringEncoding: "utf8",
              getMemoryFn: function () {
                return null;
              },
              getReallocFn: void 0,
              importFn: d,
            }),
            Zn = y.bind(null, Vn, {
              trampolineIdx: 16,
              componentIdx: 0,
              isAsync: !1,
              isManualAsync: m.manuallyAsync,
              paramLiftFns: [qe(cr, { streamTableIdx: 0, componentIdx: 0 })],
              resultLowerFns: [
                Ke(Lr, {
                  futureTableIdx: 0,
                  futureNestingLevel: 0,
                  componentIdx: 0,
                  elemMeta: {
                    liftFn: We(Yn, {
                      caseMetas: [
                        ["ok", null, 0, 0, 0, []],
                        [
                          "err",
                          Oe(Yn, {
                            caseMetas: [
                              ["io", null, 1, 1, 1],
                              ["illegal-byte-sequence", null, 1, 1, 1],
                              ["pipe", null, 1, 1, 1],
                            ],
                            variantSize32: 1,
                            variantAlign32: 1,
                            variantPayloadOffset32: 1,
                            variantFlatCount: 1,
                          }),
                          1,
                          1,
                          1,
                          ["i32"],
                        ],
                      ],
                      variantSize32: 2,
                      variantAlign32: 1,
                      variantPayloadOffset32: 1,
                      variantFlatCount: 2,
                      variantPayloadFlatTypes: ["i32"],
                    }),
                    lowerFn: Ze(Zt, {
                      caseMetas: [
                        ["ok", null, 2, 1, 1],
                        [
                          "err",
                          ze(Zt, {
                            caseMetas: [
                              ["io", null, 1, 1, 1],
                              ["illegal-byte-sequence", null, 1, 1, 1],
                              ["pipe", null, 1, 1, 1],
                            ],
                            variantSize32: 1,
                            variantAlign32: 1,
                            variantPayloadOffset32: 1,
                            variantFlatCount: 1,
                          }),
                          2,
                          1,
                          1,
                        ],
                      ],
                      variantSize32: 2,
                      variantAlign32: 1,
                      variantPayloadOffset32: 1,
                      variantFlatCount: 2,
                    }),
                    payloadTypeName: "Result(TypeResultIndex(0))",
                    isNone: !1,
                    isNumeric: !1,
                    isBorrowed: !1,
                    isAsyncValue: !1,
                    flatCount: 2,
                    align32: 1,
                    size32: 2,
                  },
                }),
              ],
              hasResultPointer: !1,
              funcTypeIsAsync: !1,
              getCallbackFn: function () {
                return null;
              },
              getPostReturnFn: function () {
                return null;
              },
              isCancellable: !1,
              memoryIdx: null,
              stringEncoding: "utf8",
              getMemoryFn: function () {
                return null;
              },
              getReallocFn: void 0,
              importFn: m,
            }),
            er = y.bind(null, Vn, {
              trampolineIdx: 17,
              componentIdx: 0,
              isAsync: !1,
              isManualAsync: p.manuallyAsync,
              paramLiftFns: [qe(cr, { streamTableIdx: 0, componentIdx: 0 })],
              resultLowerFns: [
                Ke(Lr, {
                  futureTableIdx: 0,
                  futureNestingLevel: 0,
                  componentIdx: 0,
                  elemMeta: {
                    liftFn: We(Yn, {
                      caseMetas: [
                        ["ok", null, 0, 0, 0, []],
                        [
                          "err",
                          Oe(Yn, {
                            caseMetas: [
                              ["io", null, 1, 1, 1],
                              ["illegal-byte-sequence", null, 1, 1, 1],
                              ["pipe", null, 1, 1, 1],
                            ],
                            variantSize32: 1,
                            variantAlign32: 1,
                            variantPayloadOffset32: 1,
                            variantFlatCount: 1,
                          }),
                          1,
                          1,
                          1,
                          ["i32"],
                        ],
                      ],
                      variantSize32: 2,
                      variantAlign32: 1,
                      variantPayloadOffset32: 1,
                      variantFlatCount: 2,
                      variantPayloadFlatTypes: ["i32"],
                    }),
                    lowerFn: Ze(Zt, {
                      caseMetas: [
                        ["ok", null, 2, 1, 1],
                        [
                          "err",
                          ze(Zt, {
                            caseMetas: [
                              ["io", null, 1, 1, 1],
                              ["illegal-byte-sequence", null, 1, 1, 1],
                              ["pipe", null, 1, 1, 1],
                            ],
                            variantSize32: 1,
                            variantAlign32: 1,
                            variantPayloadOffset32: 1,
                            variantFlatCount: 1,
                          }),
                          2,
                          1,
                          1,
                        ],
                      ],
                      variantSize32: 2,
                      variantAlign32: 1,
                      variantPayloadOffset32: 1,
                      variantFlatCount: 2,
                    }),
                    payloadTypeName: "Result(TypeResultIndex(0))",
                    isNone: !1,
                    isNumeric: !1,
                    isBorrowed: !1,
                    isAsyncValue: !1,
                    flatCount: 2,
                    align32: 1,
                    size32: 2,
                  },
                }),
              ],
              hasResultPointer: !1,
              funcTypeIsAsync: !1,
              getCallbackFn: function () {
                return null;
              },
              getPostReturnFn: function () {
                return null;
              },
              isCancellable: !1,
              memoryIdx: null,
              stringEncoding: "utf8",
              getMemoryFn: function () {
                return null;
              },
              getReallocFn: void 0,
              importFn: p,
            }),
            tr = fe(
              Jr,
              0,
              h.bind(null, Un, {
                trampolineIdx: 18,
                componentIdx: 0,
                isAsync: !0,
                isManualAsync: _.manuallyAsync,
                paramLiftFns: [Ve],
                resultLowerFns: [],
                hasResultPointer: !1,
                funcTypeIsAsync: !0,
                getCallbackFn: function () {
                  return null;
                },
                getPostReturnFn: function () {
                  return null;
                },
                isCancellable: !1,
                memoryIdx: null,
                stringEncoding: "utf8",
                getMemoryFn: function () {
                  return null;
                },
                getReallocFn: void 0,
                importFn: _,
              }),
              !0,
              !1,
              !1,
            ),
            nr = y.bind(null, Vn, {
              trampolineIdx: 19,
              componentIdx: 0,
              isAsync: !1,
              isManualAsync: E.manuallyAsync,
              paramLiftFns: [
                Fe.bind(null, 2),
                qe(cr, { streamTableIdx: 0, componentIdx: 0 }),
                Ve,
              ],
              resultLowerFns: [
                Ke(Lr, {
                  futureTableIdx: 1,
                  futureNestingLevel: 0,
                  componentIdx: 0,
                  elemMeta: {
                    liftFn: We(Yn, {
                      caseMetas: [
                        ["ok", null, 0, 0, 0, []],
                        [
                          "err",
                          Ge(Yn, {
                            caseMetas: [
                              ["access", null, 0, 0, 0, []],
                              ["already", null, 0, 0, 0, []],
                              ["bad-descriptor", null, 0, 0, 0, []],
                              ["busy", null, 0, 0, 0, []],
                              ["deadlock", null, 0, 0, 0, []],
                              ["quota", null, 0, 0, 0, []],
                              ["exist", null, 0, 0, 0, []],
                              ["file-too-large", null, 0, 0, 0, []],
                              ["illegal-byte-sequence", null, 0, 0, 0, []],
                              ["in-progress", null, 0, 0, 0, []],
                              ["interrupted", null, 0, 0, 0, []],
                              ["invalid", null, 0, 0, 0, []],
                              ["io", null, 0, 0, 0, []],
                              ["is-directory", null, 0, 0, 0, []],
                              ["loop", null, 0, 0, 0, []],
                              ["too-many-links", null, 0, 0, 0, []],
                              ["message-size", null, 0, 0, 0, []],
                              ["name-too-long", null, 0, 0, 0, []],
                              ["no-device", null, 0, 0, 0, []],
                              ["no-entry", null, 0, 0, 0, []],
                              ["no-lock", null, 0, 0, 0, []],
                              ["insufficient-memory", null, 0, 0, 0, []],
                              ["insufficient-space", null, 0, 0, 0, []],
                              ["not-directory", null, 0, 0, 0, []],
                              ["not-empty", null, 0, 0, 0, []],
                              ["not-recoverable", null, 0, 0, 0, []],
                              ["unsupported", null, 0, 0, 0, []],
                              ["no-tty", null, 0, 0, 0, []],
                              ["no-such-device", null, 0, 0, 0, []],
                              ["overflow", null, 0, 0, 0, []],
                              ["not-permitted", null, 0, 0, 0, []],
                              ["pipe", null, 0, 0, 0, []],
                              ["read-only", null, 0, 0, 0, []],
                              ["invalid-seek", null, 0, 0, 0, []],
                              ["text-file-busy", null, 0, 0, 0, []],
                              ["cross-device", null, 0, 0, 0, []],
                              [
                                "other",
                                Be(Yn, {
                                  caseMetas: [
                                    ["none", null, 0, 0, 0, []],
                                    [
                                      "some",
                                      Ue.bind(void 0, Xn),
                                      8,
                                      4,
                                      2,
                                      ["i32", "i32"],
                                    ],
                                  ],
                                  variantSize32: 12,
                                  variantAlign32: 4,
                                  variantPayloadOffset32: 4,
                                  variantFlatCount: 3,
                                  variantPayloadFlatTypes: ["i32", "i32"],
                                  payloadMaybeNull: !1,
                                }),
                                12,
                                4,
                                3,
                                ["i32", "i32", "i32"],
                              ],
                            ],
                            variantSize32: 16,
                            variantAlign32: 4,
                            variantPayloadOffset32: 4,
                            variantFlatCount: 4,
                            variantPayloadFlatTypes: ["i32", "i32", "i32"],
                          }),
                          16,
                          4,
                          4,
                          ["i32", "i32", "i32", "i32"],
                        ],
                      ],
                      variantSize32: 20,
                      variantAlign32: 4,
                      variantPayloadOffset32: 4,
                      variantFlatCount: 5,
                      variantPayloadFlatTypes: ["i32", "i32", "i32", "i32"],
                    }),
                    lowerFn: Ze(Zt, {
                      caseMetas: [
                        ["ok", null, 20, 4, 4],
                        [
                          "err",
                          lt(Zt, {
                            caseMetas: [
                              ["access", null, 0, 0, 0],
                              ["already", null, 0, 0, 0],
                              ["bad-descriptor", null, 0, 0, 0],
                              ["busy", null, 0, 0, 0],
                              ["deadlock", null, 0, 0, 0],
                              ["quota", null, 0, 0, 0],
                              ["exist", null, 0, 0, 0],
                              ["file-too-large", null, 0, 0, 0],
                              ["illegal-byte-sequence", null, 0, 0, 0],
                              ["in-progress", null, 0, 0, 0],
                              ["interrupted", null, 0, 0, 0],
                              ["invalid", null, 0, 0, 0],
                              ["io", null, 0, 0, 0],
                              ["is-directory", null, 0, 0, 0],
                              ["loop", null, 0, 0, 0],
                              ["too-many-links", null, 0, 0, 0],
                              ["message-size", null, 0, 0, 0],
                              ["name-too-long", null, 0, 0, 0],
                              ["no-device", null, 0, 0, 0],
                              ["no-entry", null, 0, 0, 0],
                              ["no-lock", null, 0, 0, 0],
                              ["insufficient-memory", null, 0, 0, 0],
                              ["insufficient-space", null, 0, 0, 0],
                              ["not-directory", null, 0, 0, 0],
                              ["not-empty", null, 0, 0, 0],
                              ["not-recoverable", null, 0, 0, 0],
                              ["unsupported", null, 0, 0, 0],
                              ["no-tty", null, 0, 0, 0],
                              ["no-such-device", null, 0, 0, 0],
                              ["overflow", null, 0, 0, 0],
                              ["not-permitted", null, 0, 0, 0],
                              ["pipe", null, 0, 0, 0],
                              ["read-only", null, 0, 0, 0],
                              ["invalid-seek", null, 0, 0, 0],
                              ["text-file-busy", null, 0, 0, 0],
                              ["cross-device", null, 0, 0, 0],
                              [
                                "other",
                                Xe(Zt, {
                                  caseMetas: [
                                    ["none", null, 0, 0, 0],
                                    ["some", nt.bind(void 0, dr), 8, 4, 2],
                                  ],
                                  variantSize32: 12,
                                  variantAlign32: 4,
                                  variantPayloadOffset32: 4,
                                  variantFlatCount: 3,
                                  payloadMaybeNull: !1,
                                }),
                                12,
                                4,
                                3,
                              ],
                            ],
                            variantSize32: 16,
                            variantAlign32: 4,
                            variantPayloadOffset32: 4,
                            variantFlatCount: 4,
                          }),
                          20,
                          4,
                          4,
                        ],
                      ],
                      variantSize32: 20,
                      variantAlign32: 4,
                      variantPayloadOffset32: 4,
                      variantFlatCount: 5,
                    }),
                    payloadTypeName: "Result(TypeResultIndex(1))",
                    isNone: !1,
                    isNumeric: !1,
                    isBorrowed: !1,
                    isAsyncValue: !1,
                    flatCount: 5,
                    align32: 4,
                    size32: 20,
                  },
                }),
              ],
              hasResultPointer: !1,
              funcTypeIsAsync: !1,
              getCallbackFn: function () {
                return null;
              },
              getPostReturnFn: function () {
                return null;
              },
              isCancellable: !1,
              memoryIdx: null,
              stringEncoding: "utf8",
              getMemoryFn: function () {
                return null;
              },
              getReallocFn: void 0,
              importFn: E,
            }),
            or = y.bind(null, Vn, {
              trampolineIdx: 20,
              componentIdx: 0,
              isAsync: !1,
              isManualAsync: k.manuallyAsync,
              paramLiftFns: [
                Fe.bind(null, 2),
                qe(cr, { streamTableIdx: 0, componentIdx: 0 }),
              ],
              resultLowerFns: [
                Ke(Lr, {
                  futureTableIdx: 1,
                  futureNestingLevel: 0,
                  componentIdx: 0,
                  elemMeta: {
                    liftFn: We(Yn, {
                      caseMetas: [
                        ["ok", null, 0, 0, 0, []],
                        [
                          "err",
                          Ge(Yn, {
                            caseMetas: [
                              ["access", null, 0, 0, 0, []],
                              ["already", null, 0, 0, 0, []],
                              ["bad-descriptor", null, 0, 0, 0, []],
                              ["busy", null, 0, 0, 0, []],
                              ["deadlock", null, 0, 0, 0, []],
                              ["quota", null, 0, 0, 0, []],
                              ["exist", null, 0, 0, 0, []],
                              ["file-too-large", null, 0, 0, 0, []],
                              ["illegal-byte-sequence", null, 0, 0, 0, []],
                              ["in-progress", null, 0, 0, 0, []],
                              ["interrupted", null, 0, 0, 0, []],
                              ["invalid", null, 0, 0, 0, []],
                              ["io", null, 0, 0, 0, []],
                              ["is-directory", null, 0, 0, 0, []],
                              ["loop", null, 0, 0, 0, []],
                              ["too-many-links", null, 0, 0, 0, []],
                              ["message-size", null, 0, 0, 0, []],
                              ["name-too-long", null, 0, 0, 0, []],
                              ["no-device", null, 0, 0, 0, []],
                              ["no-entry", null, 0, 0, 0, []],
                              ["no-lock", null, 0, 0, 0, []],
                              ["insufficient-memory", null, 0, 0, 0, []],
                              ["insufficient-space", null, 0, 0, 0, []],
                              ["not-directory", null, 0, 0, 0, []],
                              ["not-empty", null, 0, 0, 0, []],
                              ["not-recoverable", null, 0, 0, 0, []],
                              ["unsupported", null, 0, 0, 0, []],
                              ["no-tty", null, 0, 0, 0, []],
                              ["no-such-device", null, 0, 0, 0, []],
                              ["overflow", null, 0, 0, 0, []],
                              ["not-permitted", null, 0, 0, 0, []],
                              ["pipe", null, 0, 0, 0, []],
                              ["read-only", null, 0, 0, 0, []],
                              ["invalid-seek", null, 0, 0, 0, []],
                              ["text-file-busy", null, 0, 0, 0, []],
                              ["cross-device", null, 0, 0, 0, []],
                              [
                                "other",
                                Be(Yn, {
                                  caseMetas: [
                                    ["none", null, 0, 0, 0, []],
                                    [
                                      "some",
                                      Ue.bind(void 0, Xn),
                                      8,
                                      4,
                                      2,
                                      ["i32", "i32"],
                                    ],
                                  ],
                                  variantSize32: 12,
                                  variantAlign32: 4,
                                  variantPayloadOffset32: 4,
                                  variantFlatCount: 3,
                                  variantPayloadFlatTypes: ["i32", "i32"],
                                  payloadMaybeNull: !1,
                                }),
                                12,
                                4,
                                3,
                                ["i32", "i32", "i32"],
                              ],
                            ],
                            variantSize32: 16,
                            variantAlign32: 4,
                            variantPayloadOffset32: 4,
                            variantFlatCount: 4,
                            variantPayloadFlatTypes: ["i32", "i32", "i32"],
                          }),
                          16,
                          4,
                          4,
                          ["i32", "i32", "i32", "i32"],
                        ],
                      ],
                      variantSize32: 20,
                      variantAlign32: 4,
                      variantPayloadOffset32: 4,
                      variantFlatCount: 5,
                      variantPayloadFlatTypes: ["i32", "i32", "i32", "i32"],
                    }),
                    lowerFn: Ze(Zt, {
                      caseMetas: [
                        ["ok", null, 20, 4, 4],
                        [
                          "err",
                          lt(Zt, {
                            caseMetas: [
                              ["access", null, 0, 0, 0],
                              ["already", null, 0, 0, 0],
                              ["bad-descriptor", null, 0, 0, 0],
                              ["busy", null, 0, 0, 0],
                              ["deadlock", null, 0, 0, 0],
                              ["quota", null, 0, 0, 0],
                              ["exist", null, 0, 0, 0],
                              ["file-too-large", null, 0, 0, 0],
                              ["illegal-byte-sequence", null, 0, 0, 0],
                              ["in-progress", null, 0, 0, 0],
                              ["interrupted", null, 0, 0, 0],
                              ["invalid", null, 0, 0, 0],
                              ["io", null, 0, 0, 0],
                              ["is-directory", null, 0, 0, 0],
                              ["loop", null, 0, 0, 0],
                              ["too-many-links", null, 0, 0, 0],
                              ["message-size", null, 0, 0, 0],
                              ["name-too-long", null, 0, 0, 0],
                              ["no-device", null, 0, 0, 0],
                              ["no-entry", null, 0, 0, 0],
                              ["no-lock", null, 0, 0, 0],
                              ["insufficient-memory", null, 0, 0, 0],
                              ["insufficient-space", null, 0, 0, 0],
                              ["not-directory", null, 0, 0, 0],
                              ["not-empty", null, 0, 0, 0],
                              ["not-recoverable", null, 0, 0, 0],
                              ["unsupported", null, 0, 0, 0],
                              ["no-tty", null, 0, 0, 0],
                              ["no-such-device", null, 0, 0, 0],
                              ["overflow", null, 0, 0, 0],
                              ["not-permitted", null, 0, 0, 0],
                              ["pipe", null, 0, 0, 0],
                              ["read-only", null, 0, 0, 0],
                              ["invalid-seek", null, 0, 0, 0],
                              ["text-file-busy", null, 0, 0, 0],
                              ["cross-device", null, 0, 0, 0],
                              [
                                "other",
                                Xe(Zt, {
                                  caseMetas: [
                                    ["none", null, 0, 0, 0],
                                    ["some", nt.bind(void 0, dr), 8, 4, 2],
                                  ],
                                  variantSize32: 12,
                                  variantAlign32: 4,
                                  variantPayloadOffset32: 4,
                                  variantFlatCount: 3,
                                  payloadMaybeNull: !1,
                                }),
                                12,
                                4,
                                3,
                              ],
                            ],
                            variantSize32: 16,
                            variantAlign32: 4,
                            variantPayloadOffset32: 4,
                            variantFlatCount: 4,
                          }),
                          20,
                          4,
                          4,
                        ],
                      ],
                      variantSize32: 20,
                      variantAlign32: 4,
                      variantPayloadOffset32: 4,
                      variantFlatCount: 5,
                    }),
                    payloadTypeName: "Result(TypeResultIndex(1))",
                    isNone: !1,
                    isNumeric: !1,
                    isBorrowed: !1,
                    isAsyncValue: !1,
                    flatCount: 5,
                    align32: 4,
                    size32: 20,
                  },
                }),
              ],
              hasResultPointer: !1,
              funcTypeIsAsync: !1,
              getCallbackFn: function () {
                return null;
              },
              getPostReturnFn: function () {
                return null;
              },
              isCancellable: !1,
              memoryIdx: null,
              stringEncoding: "utf8",
              getMemoryFn: function () {
                return null;
              },
              getReallocFn: void 0,
              importFn: k,
            }),
            ir = function (t) {
              return _t(nn, Ie, t);
            },
            ur = function (t) {
              return _t(nn, De, t);
            };
          function _r(e) {
            var t = yt(an, De, e);
            t.own && st(wn, { componentIdx: 0, dtor: c[20], rep: t.rep });
          }
          function gr(e) {
            var t = yt(an, Ie, e);
            t.own && st(wn, { componentIdx: 0, dtor: c[19], rep: t.rep });
          }
          var hr = be.bind(null, Hr, {
              componentIdx: 0,
              memoryIdx: 0,
              getMemoryFn: function () {
                return T;
              },
              reallocIdx: void 0,
              getReallocFn: void 0,
              stringEncoding: "utf8",
              futureTableIdx: 0,
              elemMeta: {
                liftFn: We(Yn, {
                  caseMetas: [
                    ["ok", null, 0, 0, 0, []],
                    [
                      "err",
                      Oe(Yn, {
                        caseMetas: [
                          ["io", null, 1, 1, 1],
                          ["illegal-byte-sequence", null, 1, 1, 1],
                          ["pipe", null, 1, 1, 1],
                        ],
                        variantSize32: 1,
                        variantAlign32: 1,
                        variantPayloadOffset32: 1,
                        variantFlatCount: 1,
                      }),
                      1,
                      1,
                      1,
                      ["i32"],
                    ],
                  ],
                  variantSize32: 2,
                  variantAlign32: 1,
                  variantPayloadOffset32: 1,
                  variantFlatCount: 2,
                  variantPayloadFlatTypes: ["i32"],
                }),
                lowerFn: Ze(Zt, {
                  caseMetas: [
                    ["ok", null, 2, 1, 1],
                    [
                      "err",
                      ze(Zt, {
                        caseMetas: [
                          ["io", null, 1, 1, 1],
                          ["illegal-byte-sequence", null, 1, 1, 1],
                          ["pipe", null, 1, 1, 1],
                        ],
                        variantSize32: 1,
                        variantAlign32: 1,
                        variantPayloadOffset32: 1,
                        variantFlatCount: 1,
                      }),
                      2,
                      1,
                      1,
                    ],
                  ],
                  variantSize32: 2,
                  variantAlign32: 1,
                  variantPayloadOffset32: 1,
                  variantFlatCount: 2,
                }),
                payloadTypeName: "Result(TypeResultIndex(0))",
                isNone: !1,
                isNumeric: !1,
                isBorrowed: !1,
                isAsyncValue: !1,
                typedArray: void 0,
                flatCount: 2,
                align32: 1,
                size32: 2,
              },
              isAsync: !0,
            }),
            yr = y.bind(null, Vn, {
              trampolineIdx: 26,
              componentIdx: 0,
              isAsync: !1,
              isManualAsync: P.manuallyAsync,
              paramLiftFns: [],
              resultLowerFns: [
                rt({
                  elemLowerMetas: [
                    [
                      tt(wr, {
                        streamTableIdx: 0,
                        componentIdx: 0,
                        elemMeta: {
                          liftFn: He,
                          lowerFn: it.bind(void 0, Zt),
                          payloadTypeName: "U8",
                          isNone: !1,
                          isNumeric: !0,
                          isBorrowed: !1,
                          isAsyncValue: !1,
                          typedArray: Uint8Array,
                          flatCount: 1,
                          align32: 1,
                          size32: 1,
                        },
                      }),
                      4,
                      4,
                    ],
                    [
                      Ke(Lr, {
                        futureTableIdx: 0,
                        futureNestingLevel: 0,
                        componentIdx: 0,
                        elemMeta: {
                          liftFn: We(Yn, {
                            caseMetas: [
                              ["ok", null, 0, 0, 0, []],
                              [
                                "err",
                                Oe(Yn, {
                                  caseMetas: [
                                    ["io", null, 1, 1, 1],
                                    ["illegal-byte-sequence", null, 1, 1, 1],
                                    ["pipe", null, 1, 1, 1],
                                  ],
                                  variantSize32: 1,
                                  variantAlign32: 1,
                                  variantPayloadOffset32: 1,
                                  variantFlatCount: 1,
                                }),
                                1,
                                1,
                                1,
                                ["i32"],
                              ],
                            ],
                            variantSize32: 2,
                            variantAlign32: 1,
                            variantPayloadOffset32: 1,
                            variantFlatCount: 2,
                            variantPayloadFlatTypes: ["i32"],
                          }),
                          lowerFn: Ze(Zt, {
                            caseMetas: [
                              ["ok", null, 2, 1, 1],
                              [
                                "err",
                                ze(Zt, {
                                  caseMetas: [
                                    ["io", null, 1, 1, 1],
                                    ["illegal-byte-sequence", null, 1, 1, 1],
                                    ["pipe", null, 1, 1, 1],
                                  ],
                                  variantSize32: 1,
                                  variantAlign32: 1,
                                  variantPayloadOffset32: 1,
                                  variantFlatCount: 1,
                                }),
                                2,
                                1,
                                1,
                              ],
                            ],
                            variantSize32: 2,
                            variantAlign32: 1,
                            variantPayloadOffset32: 1,
                            variantFlatCount: 2,
                          }),
                          payloadTypeName: "Result(TypeResultIndex(0))",
                          isNone: !1,
                          isNumeric: !1,
                          isBorrowed: !1,
                          isAsyncValue: !1,
                          flatCount: 2,
                          align32: 1,
                          size32: 2,
                        },
                      }),
                      4,
                      4,
                    ],
                  ],
                  size32: 8,
                  align32: 4,
                }),
              ],
              hasResultPointer: !0,
              funcTypeIsAsync: !1,
              getCallbackFn: function () {
                return null;
              },
              getPostReturnFn: function () {
                return null;
              },
              isCancellable: !1,
              memoryIdx: 0,
              stringEncoding: "utf8",
              getMemoryFn: function () {
                return T;
              },
              getReallocFn: void 0,
              importFn: P,
            }),
            Cr = Ft.bind(null, Or, {
              componentIdx: 0,
              memoryIdx: 0,
              getMemoryFn: function () {
                return T;
              },
              reallocIdx: void 0,
              getReallocFn: void 0,
              stringEncoding: "utf8",
              isAsync: !0,
              streamTableIdx: 0,
              elemMeta: {
                liftFn: He,
                lowerFn: it.bind(void 0, Zt),
                payloadTypeName: "U8",
                isNone: !1,
                isNumeric: !0,
                isBorrowed: !1,
                isAsyncValue: !1,
                typedArray: Uint8Array,
                flatCount: 1,
                align32: 1,
                size32: 1,
              },
            }),
            Er = Ot.bind(null, Br, {
              componentIdx: 0,
              memoryIdx: 0,
              getMemoryFn: function () {
                return T;
              },
              reallocIdx: void 0,
              getReallocFn: void 0,
              stringEncoding: "utf8",
              isAsync: !0,
              streamTableIdx: 0,
              elemMeta: {
                liftFn: He,
                lowerFn: it.bind(void 0, Zt),
                payloadTypeName: "U8",
                isNone: !1,
                isNumeric: !0,
                isBorrowed: !1,
                isAsyncValue: !1,
                typedArray: Uint8Array,
                flatCount: 1,
                align32: 1,
                size32: 1,
              },
            }),
            kr = be.bind(null, Hr, {
              componentIdx: 0,
              memoryIdx: 0,
              getMemoryFn: function () {
                return T;
              },
              reallocIdx: 0,
              getReallocFn: function () {
                return D;
              },
              stringEncoding: "utf8",
              futureTableIdx: 1,
              elemMeta: {
                liftFn: We(Yn, {
                  caseMetas: [
                    ["ok", null, 0, 0, 0, []],
                    [
                      "err",
                      Ge(Yn, {
                        caseMetas: [
                          ["access", null, 0, 0, 0, []],
                          ["already", null, 0, 0, 0, []],
                          ["bad-descriptor", null, 0, 0, 0, []],
                          ["busy", null, 0, 0, 0, []],
                          ["deadlock", null, 0, 0, 0, []],
                          ["quota", null, 0, 0, 0, []],
                          ["exist", null, 0, 0, 0, []],
                          ["file-too-large", null, 0, 0, 0, []],
                          ["illegal-byte-sequence", null, 0, 0, 0, []],
                          ["in-progress", null, 0, 0, 0, []],
                          ["interrupted", null, 0, 0, 0, []],
                          ["invalid", null, 0, 0, 0, []],
                          ["io", null, 0, 0, 0, []],
                          ["is-directory", null, 0, 0, 0, []],
                          ["loop", null, 0, 0, 0, []],
                          ["too-many-links", null, 0, 0, 0, []],
                          ["message-size", null, 0, 0, 0, []],
                          ["name-too-long", null, 0, 0, 0, []],
                          ["no-device", null, 0, 0, 0, []],
                          ["no-entry", null, 0, 0, 0, []],
                          ["no-lock", null, 0, 0, 0, []],
                          ["insufficient-memory", null, 0, 0, 0, []],
                          ["insufficient-space", null, 0, 0, 0, []],
                          ["not-directory", null, 0, 0, 0, []],
                          ["not-empty", null, 0, 0, 0, []],
                          ["not-recoverable", null, 0, 0, 0, []],
                          ["unsupported", null, 0, 0, 0, []],
                          ["no-tty", null, 0, 0, 0, []],
                          ["no-such-device", null, 0, 0, 0, []],
                          ["overflow", null, 0, 0, 0, []],
                          ["not-permitted", null, 0, 0, 0, []],
                          ["pipe", null, 0, 0, 0, []],
                          ["read-only", null, 0, 0, 0, []],
                          ["invalid-seek", null, 0, 0, 0, []],
                          ["text-file-busy", null, 0, 0, 0, []],
                          ["cross-device", null, 0, 0, 0, []],
                          [
                            "other",
                            Be(Yn, {
                              caseMetas: [
                                ["none", null, 0, 0, 0, []],
                                [
                                  "some",
                                  Ue.bind(void 0, Xn),
                                  8,
                                  4,
                                  2,
                                  ["i32", "i32"],
                                ],
                              ],
                              variantSize32: 12,
                              variantAlign32: 4,
                              variantPayloadOffset32: 4,
                              variantFlatCount: 3,
                              variantPayloadFlatTypes: ["i32", "i32"],
                              payloadMaybeNull: !1,
                            }),
                            12,
                            4,
                            3,
                            ["i32", "i32", "i32"],
                          ],
                        ],
                        variantSize32: 16,
                        variantAlign32: 4,
                        variantPayloadOffset32: 4,
                        variantFlatCount: 4,
                        variantPayloadFlatTypes: ["i32", "i32", "i32"],
                      }),
                      16,
                      4,
                      4,
                      ["i32", "i32", "i32", "i32"],
                    ],
                  ],
                  variantSize32: 20,
                  variantAlign32: 4,
                  variantPayloadOffset32: 4,
                  variantFlatCount: 5,
                  variantPayloadFlatTypes: ["i32", "i32", "i32", "i32"],
                }),
                lowerFn: Ze(Zt, {
                  caseMetas: [
                    ["ok", null, 20, 4, 4],
                    [
                      "err",
                      lt(Zt, {
                        caseMetas: [
                          ["access", null, 0, 0, 0],
                          ["already", null, 0, 0, 0],
                          ["bad-descriptor", null, 0, 0, 0],
                          ["busy", null, 0, 0, 0],
                          ["deadlock", null, 0, 0, 0],
                          ["quota", null, 0, 0, 0],
                          ["exist", null, 0, 0, 0],
                          ["file-too-large", null, 0, 0, 0],
                          ["illegal-byte-sequence", null, 0, 0, 0],
                          ["in-progress", null, 0, 0, 0],
                          ["interrupted", null, 0, 0, 0],
                          ["invalid", null, 0, 0, 0],
                          ["io", null, 0, 0, 0],
                          ["is-directory", null, 0, 0, 0],
                          ["loop", null, 0, 0, 0],
                          ["too-many-links", null, 0, 0, 0],
                          ["message-size", null, 0, 0, 0],
                          ["name-too-long", null, 0, 0, 0],
                          ["no-device", null, 0, 0, 0],
                          ["no-entry", null, 0, 0, 0],
                          ["no-lock", null, 0, 0, 0],
                          ["insufficient-memory", null, 0, 0, 0],
                          ["insufficient-space", null, 0, 0, 0],
                          ["not-directory", null, 0, 0, 0],
                          ["not-empty", null, 0, 0, 0],
                          ["not-recoverable", null, 0, 0, 0],
                          ["unsupported", null, 0, 0, 0],
                          ["no-tty", null, 0, 0, 0],
                          ["no-such-device", null, 0, 0, 0],
                          ["overflow", null, 0, 0, 0],
                          ["not-permitted", null, 0, 0, 0],
                          ["pipe", null, 0, 0, 0],
                          ["read-only", null, 0, 0, 0],
                          ["invalid-seek", null, 0, 0, 0],
                          ["text-file-busy", null, 0, 0, 0],
                          ["cross-device", null, 0, 0, 0],
                          [
                            "other",
                            Xe(Zt, {
                              caseMetas: [
                                ["none", null, 0, 0, 0],
                                ["some", nt.bind(void 0, dr), 8, 4, 2],
                              ],
                              variantSize32: 12,
                              variantAlign32: 4,
                              variantPayloadOffset32: 4,
                              variantFlatCount: 3,
                              payloadMaybeNull: !1,
                            }),
                            12,
                            4,
                            3,
                          ],
                        ],
                        variantSize32: 16,
                        variantAlign32: 4,
                        variantPayloadOffset32: 4,
                        variantFlatCount: 4,
                      }),
                      20,
                      4,
                      4,
                    ],
                  ],
                  variantSize32: 20,
                  variantAlign32: 4,
                  variantPayloadOffset32: 4,
                  variantFlatCount: 5,
                }),
                payloadTypeName: "Result(TypeResultIndex(1))",
                isNone: !1,
                isNumeric: !1,
                isBorrowed: !1,
                isAsyncValue: !1,
                typedArray: void 0,
                flatCount: 5,
                align32: 4,
                size32: 20,
              },
              isAsync: !0,
            }),
            Ir = y.bind(null, Vn, {
              trampolineIdx: 30,
              componentIdx: 0,
              isAsync: !1,
              isManualAsync: j.manuallyAsync,
              paramLiftFns: [Fe.bind(null, 2), Ve],
              resultLowerFns: [
                rt({
                  elemLowerMetas: [
                    [
                      tt(wr, {
                        streamTableIdx: 0,
                        componentIdx: 0,
                        elemMeta: {
                          liftFn: He,
                          lowerFn: it.bind(void 0, Zt),
                          payloadTypeName: "U8",
                          isNone: !1,
                          isNumeric: !0,
                          isBorrowed: !1,
                          isAsyncValue: !1,
                          typedArray: Uint8Array,
                          flatCount: 1,
                          align32: 1,
                          size32: 1,
                        },
                      }),
                      4,
                      4,
                    ],
                    [
                      Ke(Lr, {
                        futureTableIdx: 1,
                        futureNestingLevel: 0,
                        componentIdx: 0,
                        elemMeta: {
                          liftFn: We(Yn, {
                            caseMetas: [
                              ["ok", null, 0, 0, 0, []],
                              [
                                "err",
                                Ge(Yn, {
                                  caseMetas: [
                                    ["access", null, 0, 0, 0, []],
                                    ["already", null, 0, 0, 0, []],
                                    ["bad-descriptor", null, 0, 0, 0, []],
                                    ["busy", null, 0, 0, 0, []],
                                    ["deadlock", null, 0, 0, 0, []],
                                    ["quota", null, 0, 0, 0, []],
                                    ["exist", null, 0, 0, 0, []],
                                    ["file-too-large", null, 0, 0, 0, []],
                                    [
                                      "illegal-byte-sequence",
                                      null,
                                      0,
                                      0,
                                      0,
                                      [],
                                    ],
                                    ["in-progress", null, 0, 0, 0, []],
                                    ["interrupted", null, 0, 0, 0, []],
                                    ["invalid", null, 0, 0, 0, []],
                                    ["io", null, 0, 0, 0, []],
                                    ["is-directory", null, 0, 0, 0, []],
                                    ["loop", null, 0, 0, 0, []],
                                    ["too-many-links", null, 0, 0, 0, []],
                                    ["message-size", null, 0, 0, 0, []],
                                    ["name-too-long", null, 0, 0, 0, []],
                                    ["no-device", null, 0, 0, 0, []],
                                    ["no-entry", null, 0, 0, 0, []],
                                    ["no-lock", null, 0, 0, 0, []],
                                    ["insufficient-memory", null, 0, 0, 0, []],
                                    ["insufficient-space", null, 0, 0, 0, []],
                                    ["not-directory", null, 0, 0, 0, []],
                                    ["not-empty", null, 0, 0, 0, []],
                                    ["not-recoverable", null, 0, 0, 0, []],
                                    ["unsupported", null, 0, 0, 0, []],
                                    ["no-tty", null, 0, 0, 0, []],
                                    ["no-such-device", null, 0, 0, 0, []],
                                    ["overflow", null, 0, 0, 0, []],
                                    ["not-permitted", null, 0, 0, 0, []],
                                    ["pipe", null, 0, 0, 0, []],
                                    ["read-only", null, 0, 0, 0, []],
                                    ["invalid-seek", null, 0, 0, 0, []],
                                    ["text-file-busy", null, 0, 0, 0, []],
                                    ["cross-device", null, 0, 0, 0, []],
                                    [
                                      "other",
                                      Be(Yn, {
                                        caseMetas: [
                                          ["none", null, 0, 0, 0, []],
                                          [
                                            "some",
                                            Ue.bind(void 0, Xn),
                                            8,
                                            4,
                                            2,
                                            ["i32", "i32"],
                                          ],
                                        ],
                                        variantSize32: 12,
                                        variantAlign32: 4,
                                        variantPayloadOffset32: 4,
                                        variantFlatCount: 3,
                                        variantPayloadFlatTypes: ["i32", "i32"],
                                        payloadMaybeNull: !1,
                                      }),
                                      12,
                                      4,
                                      3,
                                      ["i32", "i32", "i32"],
                                    ],
                                  ],
                                  variantSize32: 16,
                                  variantAlign32: 4,
                                  variantPayloadOffset32: 4,
                                  variantFlatCount: 4,
                                  variantPayloadFlatTypes: [
                                    "i32",
                                    "i32",
                                    "i32",
                                  ],
                                }),
                                16,
                                4,
                                4,
                                ["i32", "i32", "i32", "i32"],
                              ],
                            ],
                            variantSize32: 20,
                            variantAlign32: 4,
                            variantPayloadOffset32: 4,
                            variantFlatCount: 5,
                            variantPayloadFlatTypes: [
                              "i32",
                              "i32",
                              "i32",
                              "i32",
                            ],
                          }),
                          lowerFn: Ze(Zt, {
                            caseMetas: [
                              ["ok", null, 20, 4, 4],
                              [
                                "err",
                                lt(Zt, {
                                  caseMetas: [
                                    ["access", null, 0, 0, 0],
                                    ["already", null, 0, 0, 0],
                                    ["bad-descriptor", null, 0, 0, 0],
                                    ["busy", null, 0, 0, 0],
                                    ["deadlock", null, 0, 0, 0],
                                    ["quota", null, 0, 0, 0],
                                    ["exist", null, 0, 0, 0],
                                    ["file-too-large", null, 0, 0, 0],
                                    ["illegal-byte-sequence", null, 0, 0, 0],
                                    ["in-progress", null, 0, 0, 0],
                                    ["interrupted", null, 0, 0, 0],
                                    ["invalid", null, 0, 0, 0],
                                    ["io", null, 0, 0, 0],
                                    ["is-directory", null, 0, 0, 0],
                                    ["loop", null, 0, 0, 0],
                                    ["too-many-links", null, 0, 0, 0],
                                    ["message-size", null, 0, 0, 0],
                                    ["name-too-long", null, 0, 0, 0],
                                    ["no-device", null, 0, 0, 0],
                                    ["no-entry", null, 0, 0, 0],
                                    ["no-lock", null, 0, 0, 0],
                                    ["insufficient-memory", null, 0, 0, 0],
                                    ["insufficient-space", null, 0, 0, 0],
                                    ["not-directory", null, 0, 0, 0],
                                    ["not-empty", null, 0, 0, 0],
                                    ["not-recoverable", null, 0, 0, 0],
                                    ["unsupported", null, 0, 0, 0],
                                    ["no-tty", null, 0, 0, 0],
                                    ["no-such-device", null, 0, 0, 0],
                                    ["overflow", null, 0, 0, 0],
                                    ["not-permitted", null, 0, 0, 0],
                                    ["pipe", null, 0, 0, 0],
                                    ["read-only", null, 0, 0, 0],
                                    ["invalid-seek", null, 0, 0, 0],
                                    ["text-file-busy", null, 0, 0, 0],
                                    ["cross-device", null, 0, 0, 0],
                                    [
                                      "other",
                                      Xe(Zt, {
                                        caseMetas: [
                                          ["none", null, 0, 0, 0],
                                          [
                                            "some",
                                            nt.bind(void 0, dr),
                                            8,
                                            4,
                                            2,
                                          ],
                                        ],
                                        variantSize32: 12,
                                        variantAlign32: 4,
                                        variantPayloadOffset32: 4,
                                        variantFlatCount: 3,
                                        payloadMaybeNull: !1,
                                      }),
                                      12,
                                      4,
                                      3,
                                    ],
                                  ],
                                  variantSize32: 16,
                                  variantAlign32: 4,
                                  variantPayloadOffset32: 4,
                                  variantFlatCount: 4,
                                }),
                                20,
                                4,
                                4,
                              ],
                            ],
                            variantSize32: 20,
                            variantAlign32: 4,
                            variantPayloadOffset32: 4,
                            variantFlatCount: 5,
                          }),
                          payloadTypeName: "Result(TypeResultIndex(1))",
                          isNone: !1,
                          isNumeric: !1,
                          isBorrowed: !1,
                          isAsyncValue: !1,
                          flatCount: 5,
                          align32: 4,
                          size32: 20,
                        },
                      }),
                      4,
                      4,
                    ],
                  ],
                  size32: 8,
                  align32: 4,
                }),
              ],
              hasResultPointer: !0,
              funcTypeIsAsync: !1,
              getCallbackFn: function () {
                return null;
              },
              getPostReturnFn: function () {
                return null;
              },
              isCancellable: !1,
              memoryIdx: 0,
              stringEncoding: "utf8",
              getMemoryFn: function () {
                return T;
              },
              getReallocFn: void 0,
              importFn: j,
            }),
            Tr = new V.Suspending(
              fe(
                Jr,
                0,
                h.bind(null, Un, {
                  trampolineIdx: 31,
                  componentIdx: 0,
                  isAsync: !1,
                  isManualAsync: K.manuallyAsync,
                  paramLiftFns: [Fe.bind(null, 2)],
                  resultLowerFns: [
                    Ze(Zt, {
                      caseMetas: [
                        [
                          "ok",
                          je(pr, {
                            names: [
                              "read",
                              "write",
                              "fileIntegritySync",
                              "dataIntegritySync",
                              "requestedWriteSync",
                              "mutateDirectory",
                            ],
                            size32: 1,
                            align32: 1,
                            intSizeBytes: 1,
                          }),
                          20,
                          4,
                          4,
                        ],
                        [
                          "err",
                          lt(Zt, {
                            caseMetas: [
                              ["access", null, 0, 0, 0],
                              ["already", null, 0, 0, 0],
                              ["bad-descriptor", null, 0, 0, 0],
                              ["busy", null, 0, 0, 0],
                              ["deadlock", null, 0, 0, 0],
                              ["quota", null, 0, 0, 0],
                              ["exist", null, 0, 0, 0],
                              ["file-too-large", null, 0, 0, 0],
                              ["illegal-byte-sequence", null, 0, 0, 0],
                              ["in-progress", null, 0, 0, 0],
                              ["interrupted", null, 0, 0, 0],
                              ["invalid", null, 0, 0, 0],
                              ["io", null, 0, 0, 0],
                              ["is-directory", null, 0, 0, 0],
                              ["loop", null, 0, 0, 0],
                              ["too-many-links", null, 0, 0, 0],
                              ["message-size", null, 0, 0, 0],
                              ["name-too-long", null, 0, 0, 0],
                              ["no-device", null, 0, 0, 0],
                              ["no-entry", null, 0, 0, 0],
                              ["no-lock", null, 0, 0, 0],
                              ["insufficient-memory", null, 0, 0, 0],
                              ["insufficient-space", null, 0, 0, 0],
                              ["not-directory", null, 0, 0, 0],
                              ["not-empty", null, 0, 0, 0],
                              ["not-recoverable", null, 0, 0, 0],
                              ["unsupported", null, 0, 0, 0],
                              ["no-tty", null, 0, 0, 0],
                              ["no-such-device", null, 0, 0, 0],
                              ["overflow", null, 0, 0, 0],
                              ["not-permitted", null, 0, 0, 0],
                              ["pipe", null, 0, 0, 0],
                              ["read-only", null, 0, 0, 0],
                              ["invalid-seek", null, 0, 0, 0],
                              ["text-file-busy", null, 0, 0, 0],
                              ["cross-device", null, 0, 0, 0],
                              [
                                "other",
                                Xe(Zt, {
                                  caseMetas: [
                                    ["none", null, 0, 0, 0],
                                    ["some", nt.bind(void 0, dr), 8, 4, 2],
                                  ],
                                  variantSize32: 12,
                                  variantAlign32: 4,
                                  variantPayloadOffset32: 4,
                                  variantFlatCount: 3,
                                  payloadMaybeNull: !1,
                                }),
                                12,
                                4,
                                3,
                              ],
                            ],
                            variantSize32: 16,
                            variantAlign32: 4,
                            variantPayloadOffset32: 4,
                            variantFlatCount: 4,
                          }),
                          20,
                          4,
                          4,
                        ],
                      ],
                      variantSize32: 20,
                      variantAlign32: 4,
                      variantPayloadOffset32: 4,
                      variantFlatCount: 5,
                    }),
                  ],
                  hasResultPointer: !0,
                  funcTypeIsAsync: !0,
                  getCallbackFn: function () {
                    return null;
                  },
                  getPostReturnFn: function () {
                    return null;
                  },
                  isCancellable: !1,
                  memoryIdx: 0,
                  stringEncoding: "utf8",
                  getMemoryFn: function () {
                    return T;
                  },
                  getReallocFn: function () {
                    return D;
                  },
                  importFn: K,
                }),
                !1,
                !1,
                !1,
              ),
            ),
            $r = new V.Suspending(
              fe(
                Jr,
                0,
                h.bind(null, Un, {
                  trampolineIdx: 32,
                  componentIdx: 0,
                  isAsync: !1,
                  isManualAsync: Q.manuallyAsync,
                  paramLiftFns: [Fe.bind(null, 2)],
                  resultLowerFns: [
                    Ze(Zt, {
                      caseMetas: [
                        [
                          "ok",
                          Je({
                            fieldMetas: [
                              [
                                "type",
                                lt(Zt, {
                                  caseMetas: [
                                    ["block-device", null, 0, 0, 0],
                                    ["character-device", null, 0, 0, 0],
                                    ["directory", null, 0, 0, 0],
                                    ["fifo", null, 0, 0, 0],
                                    ["symbolic-link", null, 0, 0, 0],
                                    ["regular-file", null, 0, 0, 0],
                                    ["socket", null, 0, 0, 0],
                                    [
                                      "other",
                                      Xe(Zt, {
                                        caseMetas: [
                                          ["none", null, 0, 0, 0],
                                          [
                                            "some",
                                            nt.bind(void 0, dr),
                                            8,
                                            4,
                                            2,
                                          ],
                                        ],
                                        variantSize32: 12,
                                        variantAlign32: 4,
                                        variantPayloadOffset32: 4,
                                        variantFlatCount: 3,
                                        payloadMaybeNull: !1,
                                      }),
                                      12,
                                      4,
                                      3,
                                    ],
                                  ],
                                  variantSize32: 16,
                                  variantAlign32: 4,
                                  variantPayloadOffset32: 4,
                                  variantFlatCount: 4,
                                }),
                                16,
                                4,
                              ],
                              ["linkCount", at.bind(void 0, Zt), 8, 8],
                              ["size", at.bind(void 0, Zt), 8, 8],
                              [
                                "dataAccessTimestamp",
                                Xe(Zt, {
                                  caseMetas: [
                                    ["none", null, 0, 0, 0],
                                    [
                                      "some",
                                      Je({
                                        fieldMetas: [
                                          [
                                            "seconds",
                                            et.bind(void 0, Zt),
                                            8,
                                            8,
                                          ],
                                          [
                                            "nanoseconds",
                                            ot.bind(void 0, Zt),
                                            4,
                                            4,
                                          ],
                                        ],
                                        size32: 16,
                                        align32: 8,
                                      }),
                                      16,
                                      8,
                                      2,
                                    ],
                                  ],
                                  variantSize32: 24,
                                  variantAlign32: 8,
                                  variantPayloadOffset32: 8,
                                  variantFlatCount: 3,
                                  payloadMaybeNull: !1,
                                }),
                                24,
                                8,
                              ],
                              [
                                "dataModificationTimestamp",
                                Xe(Zt, {
                                  caseMetas: [
                                    ["none", null, 0, 0, 0],
                                    [
                                      "some",
                                      Je({
                                        fieldMetas: [
                                          [
                                            "seconds",
                                            et.bind(void 0, Zt),
                                            8,
                                            8,
                                          ],
                                          [
                                            "nanoseconds",
                                            ot.bind(void 0, Zt),
                                            4,
                                            4,
                                          ],
                                        ],
                                        size32: 16,
                                        align32: 8,
                                      }),
                                      16,
                                      8,
                                      2,
                                    ],
                                  ],
                                  variantSize32: 24,
                                  variantAlign32: 8,
                                  variantPayloadOffset32: 8,
                                  variantFlatCount: 3,
                                  payloadMaybeNull: !1,
                                }),
                                24,
                                8,
                              ],
                              [
                                "statusChangeTimestamp",
                                Xe(Zt, {
                                  caseMetas: [
                                    ["none", null, 0, 0, 0],
                                    [
                                      "some",
                                      Je({
                                        fieldMetas: [
                                          [
                                            "seconds",
                                            et.bind(void 0, Zt),
                                            8,
                                            8,
                                          ],
                                          [
                                            "nanoseconds",
                                            ot.bind(void 0, Zt),
                                            4,
                                            4,
                                          ],
                                        ],
                                        size32: 16,
                                        align32: 8,
                                      }),
                                      16,
                                      8,
                                      2,
                                    ],
                                  ],
                                  variantSize32: 24,
                                  variantAlign32: 8,
                                  variantPayloadOffset32: 8,
                                  variantFlatCount: 3,
                                  payloadMaybeNull: !1,
                                }),
                                24,
                                8,
                              ],
                            ],
                            size32: 104,
                            align32: 8,
                          }),
                          112,
                          8,
                          8,
                        ],
                        [
                          "err",
                          lt(Zt, {
                            caseMetas: [
                              ["access", null, 0, 0, 0],
                              ["already", null, 0, 0, 0],
                              ["bad-descriptor", null, 0, 0, 0],
                              ["busy", null, 0, 0, 0],
                              ["deadlock", null, 0, 0, 0],
                              ["quota", null, 0, 0, 0],
                              ["exist", null, 0, 0, 0],
                              ["file-too-large", null, 0, 0, 0],
                              ["illegal-byte-sequence", null, 0, 0, 0],
                              ["in-progress", null, 0, 0, 0],
                              ["interrupted", null, 0, 0, 0],
                              ["invalid", null, 0, 0, 0],
                              ["io", null, 0, 0, 0],
                              ["is-directory", null, 0, 0, 0],
                              ["loop", null, 0, 0, 0],
                              ["too-many-links", null, 0, 0, 0],
                              ["message-size", null, 0, 0, 0],
                              ["name-too-long", null, 0, 0, 0],
                              ["no-device", null, 0, 0, 0],
                              ["no-entry", null, 0, 0, 0],
                              ["no-lock", null, 0, 0, 0],
                              ["insufficient-memory", null, 0, 0, 0],
                              ["insufficient-space", null, 0, 0, 0],
                              ["not-directory", null, 0, 0, 0],
                              ["not-empty", null, 0, 0, 0],
                              ["not-recoverable", null, 0, 0, 0],
                              ["unsupported", null, 0, 0, 0],
                              ["no-tty", null, 0, 0, 0],
                              ["no-such-device", null, 0, 0, 0],
                              ["overflow", null, 0, 0, 0],
                              ["not-permitted", null, 0, 0, 0],
                              ["pipe", null, 0, 0, 0],
                              ["read-only", null, 0, 0, 0],
                              ["invalid-seek", null, 0, 0, 0],
                              ["text-file-busy", null, 0, 0, 0],
                              ["cross-device", null, 0, 0, 0],
                              [
                                "other",
                                Xe(Zt, {
                                  caseMetas: [
                                    ["none", null, 0, 0, 0],
                                    ["some", nt.bind(void 0, dr), 8, 4, 2],
                                  ],
                                  variantSize32: 12,
                                  variantAlign32: 4,
                                  variantPayloadOffset32: 4,
                                  variantFlatCount: 3,
                                  payloadMaybeNull: !1,
                                }),
                                12,
                                4,
                                3,
                              ],
                            ],
                            variantSize32: 16,
                            variantAlign32: 4,
                            variantPayloadOffset32: 4,
                            variantFlatCount: 4,
                          }),
                          112,
                          8,
                          8,
                        ],
                      ],
                      variantSize32: 112,
                      variantAlign32: 8,
                      variantPayloadOffset32: 8,
                      variantFlatCount: 16,
                    }),
                  ],
                  hasResultPointer: !0,
                  funcTypeIsAsync: !0,
                  getCallbackFn: function () {
                    return null;
                  },
                  getPostReturnFn: function () {
                    return null;
                  },
                  isCancellable: !1,
                  memoryIdx: 0,
                  stringEncoding: "utf8",
                  getMemoryFn: function () {
                    return T;
                  },
                  getReallocFn: function () {
                    return D;
                  },
                  importFn: Q,
                }),
                !1,
                !1,
                !1,
              ),
            ),
            Kr = new V.Suspending(
              fe(
                Jr,
                0,
                h.bind(null, Un, {
                  trampolineIdx: 33,
                  componentIdx: 0,
                  isAsync: !1,
                  isManualAsync: X.manuallyAsync,
                  paramLiftFns: [Fe.bind(null, 2)],
                  resultLowerFns: [
                    Ze(Zt, {
                      caseMetas: [
                        [
                          "ok",
                          Je({
                            fieldMetas: [
                              ["lower", at.bind(void 0, Zt), 8, 8],
                              ["upper", at.bind(void 0, Zt), 8, 8],
                            ],
                            size32: 16,
                            align32: 8,
                          }),
                          24,
                          8,
                          8,
                        ],
                        [
                          "err",
                          lt(Zt, {
                            caseMetas: [
                              ["access", null, 0, 0, 0],
                              ["already", null, 0, 0, 0],
                              ["bad-descriptor", null, 0, 0, 0],
                              ["busy", null, 0, 0, 0],
                              ["deadlock", null, 0, 0, 0],
                              ["quota", null, 0, 0, 0],
                              ["exist", null, 0, 0, 0],
                              ["file-too-large", null, 0, 0, 0],
                              ["illegal-byte-sequence", null, 0, 0, 0],
                              ["in-progress", null, 0, 0, 0],
                              ["interrupted", null, 0, 0, 0],
                              ["invalid", null, 0, 0, 0],
                              ["io", null, 0, 0, 0],
                              ["is-directory", null, 0, 0, 0],
                              ["loop", null, 0, 0, 0],
                              ["too-many-links", null, 0, 0, 0],
                              ["message-size", null, 0, 0, 0],
                              ["name-too-long", null, 0, 0, 0],
                              ["no-device", null, 0, 0, 0],
                              ["no-entry", null, 0, 0, 0],
                              ["no-lock", null, 0, 0, 0],
                              ["insufficient-memory", null, 0, 0, 0],
                              ["insufficient-space", null, 0, 0, 0],
                              ["not-directory", null, 0, 0, 0],
                              ["not-empty", null, 0, 0, 0],
                              ["not-recoverable", null, 0, 0, 0],
                              ["unsupported", null, 0, 0, 0],
                              ["no-tty", null, 0, 0, 0],
                              ["no-such-device", null, 0, 0, 0],
                              ["overflow", null, 0, 0, 0],
                              ["not-permitted", null, 0, 0, 0],
                              ["pipe", null, 0, 0, 0],
                              ["read-only", null, 0, 0, 0],
                              ["invalid-seek", null, 0, 0, 0],
                              ["text-file-busy", null, 0, 0, 0],
                              ["cross-device", null, 0, 0, 0],
                              [
                                "other",
                                Xe(Zt, {
                                  caseMetas: [
                                    ["none", null, 0, 0, 0],
                                    ["some", nt.bind(void 0, dr), 8, 4, 2],
                                  ],
                                  variantSize32: 12,
                                  variantAlign32: 4,
                                  variantPayloadOffset32: 4,
                                  variantFlatCount: 3,
                                  payloadMaybeNull: !1,
                                }),
                                12,
                                4,
                                3,
                              ],
                            ],
                            variantSize32: 16,
                            variantAlign32: 4,
                            variantPayloadOffset32: 4,
                            variantFlatCount: 4,
                          }),
                          24,
                          8,
                          8,
                        ],
                      ],
                      variantSize32: 24,
                      variantAlign32: 8,
                      variantPayloadOffset32: 8,
                      variantFlatCount: 5,
                    }),
                  ],
                  hasResultPointer: !0,
                  funcTypeIsAsync: !0,
                  getCallbackFn: function () {
                    return null;
                  },
                  getPostReturnFn: function () {
                    return null;
                  },
                  isCancellable: !1,
                  memoryIdx: 0,
                  stringEncoding: "utf8",
                  getMemoryFn: function () {
                    return T;
                  },
                  getReallocFn: function () {
                    return D;
                  },
                  importFn: X,
                }),
                !1,
                !1,
                !1,
              ),
            ),
            Qr = Yt.bind(null, zn, {
              componentIdx: 0,
              isAsync: !1,
              isCancellable: !1,
              memoryIdx: 0,
              getMemoryFn: function () {
                return T;
              },
            }),
            ao = U(
              eo,
              fe(
                Jr,
                0,
                function (e, t) {
                  return Qr(e, t, !0);
                },
                !0,
              ),
              fe(Jr, 0, Qr),
            ),
            lo = Xt.bind(null, jn, {
              componentIdx: 0,
              isAsync: !1,
              isCancellable: !1,
              memoryIdx: 0,
              getMemoryFn: function () {
                return T;
              },
            }),
            uo = y.bind(null, Vn, {
              trampolineIdx: 36,
              componentIdx: 0,
              isAsync: !1,
              isManualAsync: Y.manuallyAsync,
              paramLiftFns: [],
              resultLowerFns: [
                Qe(mr, {
                  elemLowerFn: nt.bind(void 0, dr),
                  elemSize32: 8,
                  elemAlign32: 4,
                  typedArray: void 0,
                }),
              ],
              hasResultPointer: !0,
              funcTypeIsAsync: !1,
              getCallbackFn: function () {
                return null;
              },
              getPostReturnFn: function () {
                return null;
              },
              isCancellable: !1,
              memoryIdx: 0,
              stringEncoding: "utf8",
              getMemoryFn: function () {
                return T;
              },
              getReallocFn: function () {
                return D;
              },
              importFn: Y,
            }),
            mo = y.bind(null, Vn, {
              trampolineIdx: 37,
              componentIdx: 0,
              isAsync: !1,
              isManualAsync: te.manuallyAsync,
              paramLiftFns: [],
              resultLowerFns: [
                Xe(Zt, {
                  caseMetas: [
                    ["none", null, 0, 0, 0],
                    [
                      "some",
                      Ye(Zt, {
                        componentIdx: 0,
                        tableIdx: 0,
                        lowerFn: function (t) {
                          if (!(t instanceof fo))
                            throw TypeError(
                              'Resource error: Not a valid "TerminalInput" resource.',
                            );
                          var e = t[Yr];
                          if (!e) {
                            var n,
                              r = ((n = t[sr]) != null ? n : ++ee) >>> 0;
                            (Z.set(r, t), (e = _t(nn, J, r)));
                          }
                          return e;
                        },
                      }),
                      4,
                      4,
                      1,
                    ],
                  ],
                  variantSize32: 8,
                  variantAlign32: 4,
                  variantPayloadOffset32: 4,
                  variantFlatCount: 2,
                  payloadMaybeNull: !1,
                }),
              ],
              hasResultPointer: !0,
              funcTypeIsAsync: !1,
              getCallbackFn: function () {
                return null;
              },
              getPostReturnFn: function () {
                return null;
              },
              isCancellable: !1,
              memoryIdx: 0,
              stringEncoding: "utf8",
              getMemoryFn: function () {
                return T;
              },
              getReallocFn: void 0,
              importFn: te,
            }),
            _o = y.bind(null, Vn, {
              trampolineIdx: 38,
              componentIdx: 0,
              isAsync: !1,
              isManualAsync: ae.manuallyAsync,
              paramLiftFns: [],
              resultLowerFns: [
                Xe(Zt, {
                  caseMetas: [
                    ["none", null, 0, 0, 0],
                    [
                      "some",
                      Ye(Zt, {
                        componentIdx: 0,
                        tableIdx: 1,
                        lowerFn: function (t) {
                          if (!(t instanceof ho))
                            throw TypeError(
                              'Resource error: Not a valid "TerminalOutput" resource.',
                            );
                          var e = t[Yr];
                          if (!e) {
                            var n,
                              r = ((n = t[sr]) != null ? n : ++oe) >>> 0;
                            (re.set(r, t), (e = _t(nn, ne, r)));
                          }
                          return e;
                        },
                      }),
                      4,
                      4,
                      1,
                    ],
                  ],
                  variantSize32: 8,
                  variantAlign32: 4,
                  variantPayloadOffset32: 4,
                  variantFlatCount: 2,
                  payloadMaybeNull: !1,
                }),
              ],
              hasResultPointer: !0,
              funcTypeIsAsync: !1,
              getCallbackFn: function () {
                return null;
              },
              getPostReturnFn: function () {
                return null;
              },
              isCancellable: !1,
              memoryIdx: 0,
              stringEncoding: "utf8",
              getMemoryFn: function () {
                return T;
              },
              getReallocFn: void 0,
              importFn: ae,
            }),
            go = y.bind(null, Vn, {
              trampolineIdx: 39,
              componentIdx: 0,
              isAsync: !1,
              isManualAsync: ie.manuallyAsync,
              paramLiftFns: [],
              resultLowerFns: [
                Xe(Zt, {
                  caseMetas: [
                    ["none", null, 0, 0, 0],
                    [
                      "some",
                      Ye(Zt, {
                        componentIdx: 0,
                        tableIdx: 1,
                        lowerFn: function (t) {
                          if (!(t instanceof ho))
                            throw TypeError(
                              'Resource error: Not a valid "TerminalOutput" resource.',
                            );
                          var e = t[Yr];
                          if (!e) {
                            var n,
                              r = ((n = t[sr]) != null ? n : ++oe) >>> 0;
                            (re.set(r, t), (e = _t(nn, ne, r)));
                          }
                          return e;
                        },
                      }),
                      4,
                      4,
                      1,
                    ],
                  ],
                  variantSize32: 8,
                  variantAlign32: 4,
                  variantPayloadOffset32: 4,
                  variantFlatCount: 2,
                  payloadMaybeNull: !1,
                }),
              ],
              hasResultPointer: !0,
              funcTypeIsAsync: !1,
              getCallbackFn: function () {
                return null;
              },
              getPostReturnFn: function () {
                return null;
              },
              isCancellable: !1,
              memoryIdx: 0,
              stringEncoding: "utf8",
              getMemoryFn: function () {
                return T;
              },
              getReallocFn: void 0,
              importFn: ie,
            }),
            yo = y.bind(null, Vn, {
              trampolineIdx: 40,
              componentIdx: 0,
              isAsync: !1,
              isManualAsync: le.manuallyAsync,
              paramLiftFns: [],
              resultLowerFns: [
                Qe(mr, {
                  elemLowerFn: rt({
                    elemLowerMetas: [
                      [
                        Ye(Zt, {
                          componentIdx: 0,
                          tableIdx: 2,
                          lowerFn: function (t) {
                            if (!(t instanceof Do))
                              throw TypeError(
                                'Resource error: Not a valid "Descriptor" resource.',
                              );
                            var e = t[Yr];
                            if (!e) {
                              var n,
                                r = ((n = t[sr]) != null ? n : ++v) >>> 0;
                              (g.set(r, t), (e = _t(nn, f, r)));
                            }
                            return e;
                          },
                        }),
                        4,
                        4,
                      ],
                      [nt.bind(void 0, dr), 8, 4],
                    ],
                    size32: 12,
                    align32: 4,
                  }),
                  elemSize32: 12,
                  elemAlign32: 4,
                  typedArray: void 0,
                }),
              ],
              hasResultPointer: !0,
              funcTypeIsAsync: !1,
              getCallbackFn: function () {
                return null;
              },
              getPostReturnFn: function () {
                return null;
              },
              isCancellable: !1,
              memoryIdx: 0,
              stringEncoding: "utf8",
              getMemoryFn: function () {
                return T;
              },
              getReallocFn: function () {
                return D;
              },
              importFn: le,
            }),
            bo = y.bind(null, Vn, {
              trampolineIdx: 41,
              componentIdx: 0,
              isAsync: !1,
              isManualAsync: se.manuallyAsync,
              paramLiftFns: [],
              resultLowerFns: [
                rt({
                  elemLowerMetas: [
                    [at.bind(void 0, Zt), 8, 8],
                    [at.bind(void 0, Zt), 8, 8],
                  ],
                  size32: 16,
                  align32: 8,
                }),
              ],
              hasResultPointer: !0,
              funcTypeIsAsync: !1,
              getCallbackFn: function () {
                return null;
              },
              getPostReturnFn: function () {
                return null;
              },
              isCancellable: !1,
              memoryIdx: 0,
              stringEncoding: "utf8",
              getMemoryFn: function () {
                return T;
              },
              getReallocFn: void 0,
              importFn: se,
            }),
            So,
            Lo,
            ko;
          try {
            {
              var To = l(Mn, {
                  componentIdx: 0,
                  isAsync: !1,
                  callingWasmExport: !0,
                  entryFnName: "<initialize>",
                }),
                xo = To.task,
                Po = To.taskID,
                No = To.threadID;
              ((So = xo),
                (Lo = Po),
                (ko = No),
                _e(sn, { componentIdx: 0, taskID: Po, threadID: No }));
            }
            var Mo = yield n(yield no);
            c = Mo.exports;
            var wo = yield n(
              yield to,
              (_e(sn, { componentIdx: 0, taskID: Lo, threadID: ko }),
              {
                __proto__: null,
                $root: {
                  __proto__: null,
                  "[subtask-cancel]": Dn,
                  "[subtask-drop]": Object.assign(L(Rn, 0, R(qn, 0, xn), !0), {
                    _jcoMaySuspend: !1,
                  }),
                  "[waitable-join]": Object.assign(L(Rn, 0, R(qn, 0, Pn), !0), {
                    _jcoMaySuspend: !1,
                  }),
                  "[waitable-set-drop]": Object.assign(
                    L(Rn, 0, R(qn, 0, Nn), !0),
                    { _jcoMaySuspend: !1 },
                  ),
                  "[waitable-set-new]": Object.assign(
                    L(Rn, 0, R(qn, 0, $n), !0),
                    { _jcoMaySuspend: !1 },
                  ),
                  "[waitable-set-poll]": c[12],
                  "[waitable-set-wait]": c[11],
                },
                "[export]whatsapp:kaleidoscope-browser/classifier@2.0.0": {
                  __proto__: null,
                  "[resource-drop]handle": Object.assign(
                    L(Rn, 0, R(qn, 0, gr), !0),
                    { _jcoMaySuspend: !1 },
                  ),
                  "[resource-drop]matcher": Object.assign(
                    L(Rn, 0, R(qn, 0, _r), !0),
                    { _jcoMaySuspend: !1 },
                  ),
                  "[resource-new]handle": Object.assign(
                    L(Rn, 0, R(qn, 0, ir), !0),
                    { _jcoMaySuspend: !1 },
                  ),
                  "[resource-new]matcher": Object.assign(
                    L(Rn, 0, R(qn, 0, ur), !0),
                    { _jcoMaySuspend: !1 },
                  ),
                },
                env: {
                  __proto__: null,
                  __wasm_get_tls_base: Object.assign(c["$get-tls-base"], {
                    _jcoMaySuspend: !1,
                  }),
                  __wasm_set_tls_base: Object.assign(c["$set-tls-base"], {
                    _jcoMaySuspend: !1,
                  }),
                },
                "wasi:cli/environment@0.3.0": {
                  __proto__: null,
                  "get-arguments": c[13],
                },
                "wasi:cli/exit@0.3.0": {
                  __proto__: null,
                  "exit-with-code": Object.assign(L(Rn, 0, Wn, !1), {
                    _jcoMaySuspend: !1,
                  }),
                },
                "wasi:cli/stderr@0.3.0": {
                  __proto__: null,
                  "write-via-stream": Object.assign(L(Rn, 0, er, !1), {
                    _jcoMaySuspend: !1,
                  }),
                },
                "wasi:cli/stdin@0.3.0": {
                  __proto__: null,
                  "[async-lower][future-read-1]read-via-stream": c[0],
                  "[future-drop-readable-1]read-via-stream": Object.assign(
                    L(Rn, 0, _n, !0),
                    { _jcoMaySuspend: !1 },
                  ),
                  "[stream-drop-readable-0]read-via-stream": Object.assign(
                    L(Rn, 0, R(qn, 0, cn), !0),
                    { _jcoMaySuspend: !1 },
                  ),
                  "[stream-new-0]read-via-stream": Object.assign(
                    L(Rn, 0, R(qn, 0, un), !0),
                    { _jcoMaySuspend: !1 },
                  ),
                  "read-via-stream": c[1],
                },
                "wasi:cli/stdout@0.3.0": {
                  __proto__: null,
                  "[async-lower][future-read-1]write-via-stream": c[2],
                  "[future-drop-readable-1]write-via-stream": Object.assign(
                    L(Rn, 0, _n, !0),
                    { _jcoMaySuspend: !1 },
                  ),
                  "write-via-stream": Object.assign(L(Rn, 0, Zn, !1), {
                    _jcoMaySuspend: !1,
                  }),
                },
                "wasi:cli/terminal-input@0.3.0": {
                  __proto__: null,
                  "[resource-drop]terminal-input": Object.assign(
                    L(Rn, 0, R(qn, 0, fn), !0),
                    { _jcoMaySuspend: !1 },
                  ),
                },
                "wasi:cli/terminal-output@0.3.0": {
                  __proto__: null,
                  "[resource-drop]terminal-output": Object.assign(
                    L(Rn, 0, R(qn, 0, gn), !0),
                    { _jcoMaySuspend: !1 },
                  ),
                },
                "wasi:cli/terminal-stderr@0.3.0": {
                  __proto__: null,
                  "get-terminal-stderr": c[16],
                },
                "wasi:cli/terminal-stdin@0.3.0": {
                  __proto__: null,
                  "get-terminal-stdin": c[14],
                },
                "wasi:cli/terminal-stdout@0.3.0": {
                  __proto__: null,
                  "get-terminal-stdout": c[15],
                },
                "wasi:clocks/monotonic-clock@0.3.0": {
                  __proto__: null,
                  "[async-lower]wait-for": tr,
                },
                "wasi:filesystem/preopens@0.3.0": {
                  __proto__: null,
                  "get-directories": c[17],
                },
                "wasi:filesystem/types@0.3.0": {
                  __proto__: null,
                  "[async-lower][future-read-1][method]descriptor.read-via-stream":
                    c[5],
                  "[async-lower][stream-read-0][method]descriptor.read-via-stream":
                    c[3],
                  "[async-lower][stream-write-0][method]descriptor.read-via-stream":
                    c[4],
                  "[future-drop-readable-1][method]descriptor.read-via-stream":
                    Object.assign(L(Rn, 0, In, !0), { _jcoMaySuspend: !1 }),
                  "[method]descriptor.append-via-stream": Object.assign(
                    L(Rn, 0, or, !1),
                    { _jcoMaySuspend: !1 },
                  ),
                  "[method]descriptor.get-flags": c[8],
                  "[method]descriptor.metadata-hash": c[10],
                  "[method]descriptor.read-via-stream": c[7],
                  "[method]descriptor.stat": c[9],
                  "[method]descriptor.write-via-stream": Object.assign(
                    L(Rn, 0, nr, !1),
                    { _jcoMaySuspend: !1 },
                  ),
                  "[resource-drop]descriptor": Object.assign(
                    L(Rn, 0, R(qn, 0, hn), !0),
                    { _jcoMaySuspend: !1 },
                  ),
                  "[stream-cancel-read-0][method]descriptor.read-via-stream":
                    vn,
                  "[stream-cancel-write-0][method]descriptor.read-via-stream":
                    En,
                  "[stream-drop-readable-0][method]descriptor.read-via-stream":
                    Object.assign(L(Rn, 0, R(qn, 0, cn), !0), {
                      _jcoMaySuspend: !1,
                    }),
                  "[stream-drop-writable-0][method]descriptor.read-via-stream":
                    Object.assign(L(Rn, 0, R(qn, 0, kn), !0), {
                      _jcoMaySuspend: !1,
                    }),
                  "[stream-new-0][method]descriptor.read-via-stream":
                    Object.assign(L(Rn, 0, R(qn, 0, un), !0), {
                      _jcoMaySuspend: !1,
                    }),
                },
                "wasi:random/insecure-seed@0.3.0": {
                  __proto__: null,
                  "get-insecure-seed": c[18],
                },
              }),
            );
            ((I = wo.exports),
              (T = I.memory),
              (D = u(
                An,
                0,
                function (e, t, n, r) {
                  return c[6](e, t, n, r) >>> 0;
                },
                !0,
              )));
            try {
              var Ao = u(An, 0, V.promising(c[6]), !0);
              x = async function (t, n, r, o) {
                return (await Ao(t, n, r, o)) >>> 0;
              };
            } catch (e) {
              x = D;
            }
            var Fo = yield n(
              yield ro,
              (_e(sn, { componentIdx: 0, taskID: Lo, threadID: ko }),
              {
                __proto__: null,
                actual: {
                  __proto__: null,
                  0: Object.assign(L(Rn, 0, hr, !0), { _jcoMaySuspend: !1 }),
                  1: Object.assign(L(Rn, 0, yr, !1), { _jcoMaySuspend: !1 }),
                  10: Kr,
                  11: ao,
                  12: Object.assign(L(Rn, 0, R(qn, 0, lo), !0), {
                    _jcoMaySuspend: !1,
                  }),
                  13: Object.assign(L(Rn, 0, uo, !1), { _jcoMaySuspend: !1 }),
                  14: Object.assign(L(Rn, 0, mo, !1), { _jcoMaySuspend: !1 }),
                  15: Object.assign(L(Rn, 0, _o, !1), { _jcoMaySuspend: !1 }),
                  16: Object.assign(L(Rn, 0, go, !1), { _jcoMaySuspend: !1 }),
                  17: Object.assign(L(Rn, 0, yo, !1), { _jcoMaySuspend: !1 }),
                  18: Object.assign(L(Rn, 0, bo, !1), { _jcoMaySuspend: !1 }),
                  19: Object.assign(
                    I[
                      "whatsapp:kaleidoscope-browser/classifier@2.0.0#[dtor]handle"
                    ],
                    { _jcoMaySuspend: !1 },
                  ),
                  2: Object.assign(L(Rn, 0, hr, !0), { _jcoMaySuspend: !1 }),
                  20: Object.assign(
                    I[
                      "whatsapp:kaleidoscope-browser/classifier@2.0.0#[dtor]matcher"
                    ],
                    { _jcoMaySuspend: !1 },
                  ),
                  3: Object.assign(L(Rn, 0, Cr, !0), { _jcoMaySuspend: !1 }),
                  4: Object.assign(L(Rn, 0, Er, !0), { _jcoMaySuspend: !1 }),
                  5: Object.assign(L(Rn, 0, kr, !0), { _jcoMaySuspend: !1 }),
                  6: Object.assign(I.cabi_realloc, { _jcoMaySuspend: !1 }),
                  7: Object.assign(L(Rn, 0, Ir, !1), { _jcoMaySuspend: !1 }),
                  8: Tr,
                  9: $r,
                },
                main: {
                  __proto__: null,
                  __wasm_task_hook: I.__wasm_task_hook,
                  "cabi_post_whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]handle.classify-buf":
                    Object.assign(
                      I[
                        "cabi_post_whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]handle.classify-buf"
                      ],
                      { _jcoMaySuspend: !1 },
                    ),
                  "cabi_post_whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]handle.classify-buf-with":
                    Object.assign(
                      I[
                        "cabi_post_whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]handle.classify-buf"
                      ],
                      { _jcoMaySuspend: !1 },
                    ),
                  "cabi_post_whatsapp:kaleidoscope-browser/classifier@2.0.0#create-handle":
                    Object.assign(
                      I[
                        "cabi_post_whatsapp:kaleidoscope-browser/classifier@2.0.0#create-handle"
                      ],
                      { _jcoMaySuspend: !1 },
                    ),
                  "cabi_post_whatsapp:kaleidoscope-browser/classifier@2.0.0#lite-check-buf":
                    Object.assign(
                      I[
                        "cabi_post_whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]handle.classify-buf"
                      ],
                      { _jcoMaySuspend: !1 },
                    ),
                  "cabi_post_whatsapp:kaleidoscope-browser/media-utils@2.0.0#mp4-repair-mux":
                    Object.assign(
                      I[
                        "cabi_post_whatsapp:kaleidoscope-browser/media-utils@2.0.0#mp4-repair-mux"
                      ],
                      { _jcoMaySuspend: !1 },
                    ),
                  "cabi_post_whatsapp:kaleidoscope-browser/provenance@2.0.0#read":
                    Object.assign(
                      I[
                        "cabi_post_whatsapp:kaleidoscope-browser/provenance@2.0.0#read"
                      ],
                      { _jcoMaySuspend: !1 },
                    ),
                  "cabi_post_whatsapp:kaleidoscope-browser/provenance@2.0.0#write":
                    Object.assign(
                      I[
                        "cabi_post_whatsapp:kaleidoscope-browser/provenance@2.0.0#write"
                      ],
                      { _jcoMaySuspend: !1 },
                    ),
                  cabi_realloc: Object.assign(I.cabi_realloc, {
                    _jcoMaySuspend: !1,
                  }),
                  "wasi:cli/run@0.3.0#run": I["wasi:cli/run@0.3.0#run"],
                  "whatsapp:kaleidoscope-browser/classifier@2.0.0#[constructor]matcher":
                    Object.assign(
                      I[
                        "whatsapp:kaleidoscope-browser/classifier@2.0.0#[constructor]matcher"
                      ],
                      { _jcoMaySuspend: !1 },
                    ),
                  "whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]handle.classify-buf":
                    I[
                      "whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]handle.classify-buf"
                    ],
                  "whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]handle.classify-buf-with":
                    I[
                      "whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]handle.classify-buf-with"
                    ],
                  "whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]matcher.add-extension":
                    Object.assign(
                      I[
                        "whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]matcher.add-extension"
                      ],
                      { _jcoMaySuspend: !1 },
                    ),
                  "whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]matcher.add-mimetype":
                    Object.assign(
                      I[
                        "whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]matcher.add-mimetype"
                      ],
                      { _jcoMaySuspend: !1 },
                    ),
                  "whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]matcher.set-flags":
                    Object.assign(
                      I[
                        "whatsapp:kaleidoscope-browser/classifier@2.0.0#[method]matcher.set-flags"
                      ],
                      { _jcoMaySuspend: !1 },
                    ),
                  "whatsapp:kaleidoscope-browser/classifier@2.0.0#create-handle":
                    I[
                      "whatsapp:kaleidoscope-browser/classifier@2.0.0#create-handle"
                    ],
                  "whatsapp:kaleidoscope-browser/classifier@2.0.0#lite-check-buf":
                    I[
                      "whatsapp:kaleidoscope-browser/classifier@2.0.0#lite-check-buf"
                    ],
                  "whatsapp:kaleidoscope-browser/media-utils@2.0.0#mp4-repair-mux":
                    I[
                      "whatsapp:kaleidoscope-browser/media-utils@2.0.0#mp4-repair-mux"
                    ],
                  "whatsapp:kaleidoscope-browser/provenance@2.0.0#read":
                    I["whatsapp:kaleidoscope-browser/provenance@2.0.0#read"],
                  "whatsapp:kaleidoscope-browser/provenance@2.0.0#write":
                    I["whatsapp:kaleidoscope-browser/provenance@2.0.0#write"],
                },
                shim: { __proto__: null, $imports: c.$imports },
              }),
            );
            ((ue = Fo.exports),
              (ce = u(
                An,
                0,
                function (e, t, n, r) {
                  return ue.hook19(e, t, n, r) >>> 0;
                },
                !0,
              )));
            try {
              u(An, 0, V.promising(ue.hook19), !0);
            } catch (e) {}
            de = u(An, 0, ue.hook3, !1);
            try {
              u(An, 0, V.promising(ue.hook3), !1);
            } catch (e) {}
            me = u(An, 0, ue.hook5, !1);
            try {
              u(An, 0, V.promising(ue.hook5), !1);
            } catch (e) {}
            Se = u(An, 0, ue.hook10, !1);
            try {
              u(An, 0, V.promising(ue.hook10), !1);
            } catch (e) {}
            Re = u(An, 0, ue.hook12, !1);
            try {
              u(An, 0, V.promising(ue.hook12), !1);
            } catch (e) {}
            Le = u(An, 0, ue.hook14, !1);
            try {
              u(An, 0, V.promising(ue.hook14), !1);
            } catch (e) {}
            Ee = u(An, 0, ue.hook16, !1);
            try {
              u(An, 0, V.promising(ue.hook16), !1);
            } catch (e) {}
            ke = u(An, 0, ue.hook18, !1);
            try {
              u(An, 0, V.promising(ue.hook18), !1);
            } catch (e) {}
            (pe(Cn, { componentIdx: 0, memoryIdx: 0, memory: T }),
              pe(Cn, { componentIdx: 0, memoryIdx: 0, memory: T }));
          } finally {
            (W(sn, { componentIdx: 0, taskID: Lo, threadID: ko }),
              So && (So.resolve([]), So.exit({ skipExclusiveLockCheck: !0 })));
          }
          ((ct = V.promising(ue.hook0)),
            (mt = V.promising(ue.hook1)),
            (St = V.promising(ue.hook6)),
            (Rt = V.promising(ue.hook7)),
            (Lt = V.promising(ue.hook8)),
            (Et = V.promising(ue.hook2)),
            (It = V.promising(ue.hook4)),
            (Tt = V.promising(ue.hook9)),
            (xt = V.promising(ue.hook11)),
            (Wt = V.promising(ue.hook13)),
            (Ut = V.promising(ue.hook15)),
            (zt = V.promising(ue.hook17)));
          var Oo = { run: dt },
            Bo = {
              Handle: kt,
              Matcher: pt,
              createHandle: Dt,
              liteCheckBuf: Bt,
            },
            Wo = { mp4RepairMux: qt },
            qo = { read: Gt, write: on };
          return {
            _util: { stop: N.bind(void 0, zr), whenIdle: w.bind(void 0, jr) },
            classifier: Bo,
            mediaUtils: Wo,
            provenance: qo,
            run: Oo,
            "wasi:cli/run@0.3.0": Oo,
            "whatsapp:kaleidoscope-browser/classifier@2.0.0": Bo,
            "whatsapp:kaleidoscope-browser/media-utils@2.0.0": Wo,
            "whatsapp:kaleidoscope-browser/provenance@2.0.0": qo,
          };
        })(),
        Mo,
        wo,
        Ao;
      function Fo(e) {
        return V !== void 0 &&
          typeof V.SuspendError == "function" &&
          e instanceof V.SuspendError
          ? new V.RuntimeError(
              "cannot block a synchronous task before returning",
            )
          : e;
      }
      function Oo(e) {
        try {
          var t;
          do {
            var n = No.next(e);
            ((e = n.value), (t = n.done));
          } while (
            !(
              typeof e == "object" &&
              e !== null &&
              typeof e.then == "function"
            ) &&
            !t
          );
          if (t) return wo ? wo(e) : e;
          (Mo ||
            (Mo = new Promise(function (e, t) {
              return ((wo = e), (Ao = t));
            })),
            e.then(Oo, function (e) {
              return Ao(Fo(e));
            }));
        } catch (e) {
          if (((e = Fo(e)), Ao)) Ao(e);
          else throw e;
        }
      }
      var Bo = Oo(null);
      return Mo || Bo;
    }
    a.exports = { instantiate: Jt };
  },
  null,
);
