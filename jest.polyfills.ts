import { TextDecoder, TextEncoder } from "node:util";
import {
  ReadableStream,
  TransformStream,
  WritableStream,
} from "node:stream/web";
import { BroadcastChannel } from "node:worker_threads";

import "whatwg-fetch";

Object.defineProperty(globalThis, "TextEncoder", {
  configurable: true,
  value: TextEncoder,
});

Object.defineProperty(globalThis, "TextDecoder", {
  configurable: true,
  value: TextDecoder,
});

Object.defineProperty(globalThis, "BroadcastChannel", {
  configurable: true,
  value: BroadcastChannel,
});

Object.defineProperty(globalThis, "ReadableStream", {
  configurable: true,
  value: ReadableStream,
});

Object.defineProperty(globalThis, "WritableStream", {
  configurable: true,
  value: WritableStream,
});

Object.defineProperty(globalThis, "TransformStream", {
  configurable: true,
  value: TransformStream,
});
