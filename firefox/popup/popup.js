"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/webextension-polyfill/dist/browser-polyfill.js
  var require_browser_polyfill = __commonJS({
    "node_modules/webextension-polyfill/dist/browser-polyfill.js"(exports, module) {
      (function(global, factory) {
        if (typeof define === "function" && define.amd) {
          define("webextension-polyfill", ["module"], factory);
        } else if (typeof exports !== "undefined") {
          factory(module);
        } else {
          var mod = {
            exports: {}
          };
          factory(mod);
          global.browser = mod.exports;
        }
      })(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : exports, function(module2) {
        "use strict";
        if (!(globalThis.chrome && globalThis.chrome.runtime && globalThis.chrome.runtime.id)) {
          throw new Error("This script should only be loaded in a browser extension.");
        }
        if (!(globalThis.browser && globalThis.browser.runtime && globalThis.browser.runtime.id)) {
          const CHROME_SEND_MESSAGE_CALLBACK_NO_RESPONSE_MESSAGE = "The message port closed before a response was received.";
          const wrapAPIs = (extensionAPIs) => {
            const apiMetadata = {
              "alarms": {
                "clear": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "clearAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "get": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "bookmarks": {
                "create": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "get": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getChildren": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getRecent": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getSubTree": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getTree": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "move": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeTree": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "search": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "update": {
                  "minArgs": 2,
                  "maxArgs": 2
                }
              },
              "browserAction": {
                "disable": {
                  "minArgs": 0,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "enable": {
                  "minArgs": 0,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "getBadgeBackgroundColor": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getBadgeText": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getPopup": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getTitle": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "openPopup": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "setBadgeBackgroundColor": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setBadgeText": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setIcon": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "setPopup": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setTitle": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                }
              },
              "browsingData": {
                "remove": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "removeCache": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeCookies": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeDownloads": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeFormData": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeHistory": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeLocalStorage": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removePasswords": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removePluginData": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "settings": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "commands": {
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "contextMenus": {
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "update": {
                  "minArgs": 2,
                  "maxArgs": 2
                }
              },
              "cookies": {
                "get": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAll": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAllCookieStores": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "set": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "devtools": {
                "inspectedWindow": {
                  "eval": {
                    "minArgs": 1,
                    "maxArgs": 2,
                    "singleCallbackArg": false
                  }
                },
                "panels": {
                  "create": {
                    "minArgs": 3,
                    "maxArgs": 3,
                    "singleCallbackArg": true
                  },
                  "elements": {
                    "createSidebarPane": {
                      "minArgs": 1,
                      "maxArgs": 1
                    }
                  }
                }
              },
              "downloads": {
                "cancel": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "download": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "erase": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getFileIcon": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "open": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "pause": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeFile": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "resume": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "search": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "show": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                }
              },
              "extension": {
                "isAllowedFileSchemeAccess": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "isAllowedIncognitoAccess": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "history": {
                "addUrl": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "deleteAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "deleteRange": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "deleteUrl": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getVisits": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "search": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "i18n": {
                "detectLanguage": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAcceptLanguages": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "identity": {
                "launchWebAuthFlow": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "idle": {
                "queryState": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "management": {
                "get": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "getSelf": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "setEnabled": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "uninstallSelf": {
                  "minArgs": 0,
                  "maxArgs": 1
                }
              },
              "notifications": {
                "clear": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "create": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "getPermissionLevel": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "update": {
                  "minArgs": 2,
                  "maxArgs": 2
                }
              },
              "pageAction": {
                "getPopup": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getTitle": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "hide": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setIcon": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "setPopup": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setTitle": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "show": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                }
              },
              "permissions": {
                "contains": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "request": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "runtime": {
                "getBackgroundPage": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "getPlatformInfo": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "openOptionsPage": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "requestUpdateCheck": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "sendMessage": {
                  "minArgs": 1,
                  "maxArgs": 3
                },
                "sendNativeMessage": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "setUninstallURL": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "sessions": {
                "getDevices": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getRecentlyClosed": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "restore": {
                  "minArgs": 0,
                  "maxArgs": 1
                }
              },
              "storage": {
                "local": {
                  "clear": {
                    "minArgs": 0,
                    "maxArgs": 0
                  },
                  "get": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "getBytesInUse": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "remove": {
                    "minArgs": 1,
                    "maxArgs": 1
                  },
                  "set": {
                    "minArgs": 1,
                    "maxArgs": 1
                  }
                },
                "managed": {
                  "get": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "getBytesInUse": {
                    "minArgs": 0,
                    "maxArgs": 1
                  }
                },
                "sync": {
                  "clear": {
                    "minArgs": 0,
                    "maxArgs": 0
                  },
                  "get": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "getBytesInUse": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "remove": {
                    "minArgs": 1,
                    "maxArgs": 1
                  },
                  "set": {
                    "minArgs": 1,
                    "maxArgs": 1
                  }
                }
              },
              "tabs": {
                "captureVisibleTab": {
                  "minArgs": 0,
                  "maxArgs": 2
                },
                "create": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "detectLanguage": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "discard": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "duplicate": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "executeScript": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "get": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getCurrent": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "getZoom": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getZoomSettings": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "goBack": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "goForward": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "highlight": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "insertCSS": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "move": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "query": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "reload": {
                  "minArgs": 0,
                  "maxArgs": 2
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeCSS": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "sendMessage": {
                  "minArgs": 2,
                  "maxArgs": 3
                },
                "setZoom": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "setZoomSettings": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "update": {
                  "minArgs": 1,
                  "maxArgs": 2
                }
              },
              "topSites": {
                "get": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "webNavigation": {
                "getAllFrames": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getFrame": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "webRequest": {
                "handlerBehaviorChanged": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "windows": {
                "create": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "get": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getCurrent": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getLastFocused": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "update": {
                  "minArgs": 2,
                  "maxArgs": 2
                }
              }
            };
            if (Object.keys(apiMetadata).length === 0) {
              throw new Error("api-metadata.json has not been included in browser-polyfill");
            }
            class DefaultWeakMap extends WeakMap {
              constructor(createItem, items = void 0) {
                super(items);
                this.createItem = createItem;
              }
              get(key) {
                if (!this.has(key)) {
                  this.set(key, this.createItem(key));
                }
                return super.get(key);
              }
            }
            const isThenable = (value) => {
              return value && typeof value === "object" && typeof value.then === "function";
            };
            const makeCallback = (promise, metadata) => {
              return (...callbackArgs) => {
                if (extensionAPIs.runtime.lastError) {
                  promise.reject(new Error(extensionAPIs.runtime.lastError.message));
                } else if (metadata.singleCallbackArg || callbackArgs.length <= 1 && metadata.singleCallbackArg !== false) {
                  promise.resolve(callbackArgs[0]);
                } else {
                  promise.resolve(callbackArgs);
                }
              };
            };
            const pluralizeArguments = (numArgs) => numArgs == 1 ? "argument" : "arguments";
            const wrapAsyncFunction = (name, metadata) => {
              return function asyncFunctionWrapper(target, ...args) {
                if (args.length < metadata.minArgs) {
                  throw new Error(`Expected at least ${metadata.minArgs} ${pluralizeArguments(metadata.minArgs)} for ${name}(), got ${args.length}`);
                }
                if (args.length > metadata.maxArgs) {
                  throw new Error(`Expected at most ${metadata.maxArgs} ${pluralizeArguments(metadata.maxArgs)} for ${name}(), got ${args.length}`);
                }
                return new Promise((resolve, reject) => {
                  if (metadata.fallbackToNoCallback) {
                    try {
                      target[name](...args, makeCallback({
                        resolve,
                        reject
                      }, metadata));
                    } catch (cbError) {
                      console.warn(`${name} API method doesn't seem to support the callback parameter, falling back to call it without a callback: `, cbError);
                      target[name](...args);
                      metadata.fallbackToNoCallback = false;
                      metadata.noCallback = true;
                      resolve();
                    }
                  } else if (metadata.noCallback) {
                    target[name](...args);
                    resolve();
                  } else {
                    target[name](...args, makeCallback({
                      resolve,
                      reject
                    }, metadata));
                  }
                });
              };
            };
            const wrapMethod = (target, method, wrapper) => {
              return new Proxy(method, {
                apply(targetMethod, thisObj, args) {
                  return wrapper.call(thisObj, target, ...args);
                }
              });
            };
            let hasOwnProperty = Function.call.bind(Object.prototype.hasOwnProperty);
            const wrapObject = (target, wrappers = {}, metadata = {}) => {
              let cache = /* @__PURE__ */ Object.create(null);
              let handlers = {
                has(proxyTarget2, prop) {
                  return prop in target || prop in cache;
                },
                get(proxyTarget2, prop, receiver) {
                  if (prop in cache) {
                    return cache[prop];
                  }
                  if (!(prop in target)) {
                    return void 0;
                  }
                  let value = target[prop];
                  if (typeof value === "function") {
                    if (typeof wrappers[prop] === "function") {
                      value = wrapMethod(target, target[prop], wrappers[prop]);
                    } else if (hasOwnProperty(metadata, prop)) {
                      let wrapper = wrapAsyncFunction(prop, metadata[prop]);
                      value = wrapMethod(target, target[prop], wrapper);
                    } else {
                      value = value.bind(target);
                    }
                  } else if (typeof value === "object" && value !== null && (hasOwnProperty(wrappers, prop) || hasOwnProperty(metadata, prop))) {
                    value = wrapObject(value, wrappers[prop], metadata[prop]);
                  } else if (hasOwnProperty(metadata, "*")) {
                    value = wrapObject(value, wrappers[prop], metadata["*"]);
                  } else {
                    Object.defineProperty(cache, prop, {
                      configurable: true,
                      enumerable: true,
                      get() {
                        return target[prop];
                      },
                      set(value2) {
                        target[prop] = value2;
                      }
                    });
                    return value;
                  }
                  cache[prop] = value;
                  return value;
                },
                set(proxyTarget2, prop, value, receiver) {
                  if (prop in cache) {
                    cache[prop] = value;
                  } else {
                    target[prop] = value;
                  }
                  return true;
                },
                defineProperty(proxyTarget2, prop, desc) {
                  return Reflect.defineProperty(cache, prop, desc);
                },
                deleteProperty(proxyTarget2, prop) {
                  return Reflect.deleteProperty(cache, prop);
                }
              };
              let proxyTarget = Object.create(target);
              return new Proxy(proxyTarget, handlers);
            };
            const wrapEvent = (wrapperMap) => ({
              addListener(target, listener, ...args) {
                target.addListener(wrapperMap.get(listener), ...args);
              },
              hasListener(target, listener) {
                return target.hasListener(wrapperMap.get(listener));
              },
              removeListener(target, listener) {
                target.removeListener(wrapperMap.get(listener));
              }
            });
            const onRequestFinishedWrappers = new DefaultWeakMap((listener) => {
              if (typeof listener !== "function") {
                return listener;
              }
              return function onRequestFinished(req) {
                const wrappedReq = wrapObject(req, {}, {
                  getContent: {
                    minArgs: 0,
                    maxArgs: 0
                  }
                });
                listener(wrappedReq);
              };
            });
            const onMessageWrappers = new DefaultWeakMap((listener) => {
              if (typeof listener !== "function") {
                return listener;
              }
              return function onMessage(message, sender, sendResponse) {
                let didCallSendResponse = false;
                let wrappedSendResponse;
                let sendResponsePromise = new Promise((resolve) => {
                  wrappedSendResponse = function(response) {
                    didCallSendResponse = true;
                    resolve(response);
                  };
                });
                let result;
                try {
                  result = listener(message, sender, wrappedSendResponse);
                } catch (err) {
                  result = Promise.reject(err);
                }
                const isResultThenable = result !== true && isThenable(result);
                if (result !== true && !isResultThenable && !didCallSendResponse) {
                  return false;
                }
                const sendPromisedResult = (promise) => {
                  promise.then((msg) => {
                    sendResponse(msg);
                  }, (error) => {
                    let message2;
                    if (error && (error instanceof Error || typeof error.message === "string")) {
                      message2 = error.message;
                    } else {
                      message2 = "An unexpected error occurred";
                    }
                    sendResponse({
                      __mozWebExtensionPolyfillReject__: true,
                      message: message2
                    });
                  }).catch((err) => {
                    console.error("Failed to send onMessage rejected reply", err);
                  });
                };
                if (isResultThenable) {
                  sendPromisedResult(result);
                } else {
                  sendPromisedResult(sendResponsePromise);
                }
                return true;
              };
            });
            const wrappedSendMessageCallback = ({
              reject,
              resolve
            }, reply) => {
              if (extensionAPIs.runtime.lastError) {
                if (extensionAPIs.runtime.lastError.message === CHROME_SEND_MESSAGE_CALLBACK_NO_RESPONSE_MESSAGE) {
                  resolve();
                } else {
                  reject(new Error(extensionAPIs.runtime.lastError.message));
                }
              } else if (reply && reply.__mozWebExtensionPolyfillReject__) {
                reject(new Error(reply.message));
              } else {
                resolve(reply);
              }
            };
            const wrappedSendMessage = (name, metadata, apiNamespaceObj, ...args) => {
              if (args.length < metadata.minArgs) {
                throw new Error(`Expected at least ${metadata.minArgs} ${pluralizeArguments(metadata.minArgs)} for ${name}(), got ${args.length}`);
              }
              if (args.length > metadata.maxArgs) {
                throw new Error(`Expected at most ${metadata.maxArgs} ${pluralizeArguments(metadata.maxArgs)} for ${name}(), got ${args.length}`);
              }
              return new Promise((resolve, reject) => {
                const wrappedCb = wrappedSendMessageCallback.bind(null, {
                  resolve,
                  reject
                });
                args.push(wrappedCb);
                apiNamespaceObj.sendMessage(...args);
              });
            };
            const staticWrappers = {
              devtools: {
                network: {
                  onRequestFinished: wrapEvent(onRequestFinishedWrappers)
                }
              },
              runtime: {
                onMessage: wrapEvent(onMessageWrappers),
                onMessageExternal: wrapEvent(onMessageWrappers),
                sendMessage: wrappedSendMessage.bind(null, "sendMessage", {
                  minArgs: 1,
                  maxArgs: 3
                })
              },
              tabs: {
                sendMessage: wrappedSendMessage.bind(null, "sendMessage", {
                  minArgs: 2,
                  maxArgs: 3
                })
              }
            };
            const settingMetadata = {
              clear: {
                minArgs: 1,
                maxArgs: 1
              },
              get: {
                minArgs: 1,
                maxArgs: 1
              },
              set: {
                minArgs: 1,
                maxArgs: 1
              }
            };
            apiMetadata.privacy = {
              network: {
                "*": settingMetadata
              },
              services: {
                "*": settingMetadata
              },
              websites: {
                "*": settingMetadata
              }
            };
            return wrapObject(extensionAPIs, staticWrappers, apiMetadata);
          };
          module2.exports = wrapAPIs(chrome);
        } else {
          module2.exports = globalThis.browser;
        }
      });
    }
  });

  // src/popup/popup.ts
  var import_webextension_polyfill4 = __toESM(require_browser_polyfill(), 1);

  // src/lib/messaging.ts
  var import_webextension_polyfill = __toESM(require_browser_polyfill(), 1);
  async function send(req) {
    try {
      return await import_webextension_polyfill.default.runtime.sendMessage(req);
    } catch (e) {
      return { ok: false, error: e.message ?? String(e) };
    }
  }
  var getSummary = () => send({ type: "get-summary" });

  // src/i18n/index.ts
  var import_webextension_polyfill2 = __toESM(require_browser_polyfill(), 1);

  // src/i18n/strings.ts
  var LANGS = [
    { code: "fr", name: "Fran\xE7ais" },
    { code: "en", name: "English" },
    { code: "es", name: "Espa\xF1ol" },
    { code: "de", name: "Deutsch" },
    { code: "pt", name: "Portugu\xEAs" }
  ];
  var DEFAULT_LANG = "fr";
  var STRINGS = {
    fr: {
      appName: "QSeal",
      appTagline: "Chiffrement & signature post-quantique",
      // popup
      popupIdentityLabel: "Mon identit\xE9",
      popupCopyKey: "Copier ma cl\xE9 publique",
      optFilesStripMeta: "Nettoyer les m\xE9tadonn\xE9es (JPEG/PNG)",
      optFilesModeSign: "Signer uniquement",
      optFilesModeEncrypt: "Chiffrer (+ signer en option)",
      optFilesAlsoSign: "Signer aussi",
      optFilesNoRecipients: "Aucun contact enregistr\xE9. Ajoutez-en un ci-dessus pour pouvoir chiffrer pour quelqu'un d'autre.",
      optFilesProcessBtn: "Traiter et t\xE9l\xE9charger",
      popupDownloadKey: "T\xE9l\xE9charger",
      modalCancel: "Annuler",
      modalOk: "OK",
      filesPanelErrNoRecipient: "Choisissez au moins un destinataire.",
      filesPanelErrGeneric: "Erreur\xA0: {error}",
      filesPanelResultOk: "Fichier trait\xE9 ({stripped} m\xE9tadonn\xE9e(s) supprim\xE9e(s)) \u2014 t\xE9l\xE9chargement lanc\xE9.",
      filesPanelResultOkNoMeta: "Fichier trait\xE9 \u2014 t\xE9l\xE9chargement lanc\xE9.",
      filesPanelProcessing: "Traitement\u2026",
      filesPanelErrNoFile: "Choisissez d'abord un fichier.",
      popupCopyKeyDone: "Copi\xE9 \u2713",
      popupNewIdentity: "+ Nouvelle",
      popupImportLabel: "Importer une cl\xE9 re\xE7ue",
      popupImportPlaceholder: "Collez ici un bloc -----BEGIN QSEAL KEY-----\u2026",
      popupImportBtn: "Importer",
      popupImportOk: "Cl\xE9 import\xE9e ({keyId}).",
      popupImportErr: "Bloc invalide.",
      popupContactsLabel: "Contacts enregistr\xE9s",
      popupContactsEmpty: "Aucun contact pour l'instant. Les cl\xE9s publiques d\xE9tect\xE9es sur les pages appara\xEEtront ici.",
      popupOpenOptions: "Gestion compl\xE8te des cl\xE9s \u2192",
      popupOpenFiles: "\u{1F512} Chiffrer / signer un fichier",
      promptNewIdentity: "Nom de cette identit\xE9 (ex: perso, travail...)",
      promptNewIdentityDefault: "Nouvelle identit\xE9",
      // options
      optSubtitle: "Chiffrement et signature post-quantique locaux \u2014 ML-KEM-768 \xB7 ML-DSA-65",
      optLangLabel: "Langue",
      optThemeLabel: "Th\xE8me",
      themeLight: "Clair",
      themeDark: "Sombre",
      themeAuto: "Automatique",
      optSettingsTitle: "R\xE9glages",
      optLangDesc: "Langue de l'interface : popup, cette page, et les panneaux affich\xE9s sur les sites web.",
      optThemeDesc: "Clair, sombre, ou automatique \u2014 en mode automatique, l'interface sur les pages web suit le th\xE8me r\xE9el du site visit\xE9.",
      tabSettings: "R\xE9glages",
      tabKeys: "Cl\xE9s",
      tabBackup: "Sauvegarde",
      tabAbout: "\xC0 propos",
      optIdentitiesTitle: "Mes identit\xE9s",
      optNewIdentity: "+ G\xE9n\xE9rer une identit\xE9",
      optCopyKey: "Copier la cl\xE9 publique",
      optCopyKeyDone: "Copi\xE9 \u2713",
      optRemove: "Supprimer",
      optRemoveIdentityConfirm: "Supprimer cette identit\xE9 ? Les messages qui vous ont \xE9t\xE9 chiffr\xE9s avec deviendront illisibles.",
      optImportTitle: "Importer une cl\xE9 publique",
      optImportPlaceholder: "Collez ici un bloc -----BEGIN QSEAL KEY-----\u2026",
      optImportBtn: "Importer",
      optImportOk: "Cl\xE9 import\xE9e ({keyId}).",
      optImportErr: "Bloc invalide.",
      optContactsTitle: "Contacts (cl\xE9s publiques connues)",
      optContactsHint: "Synchronis\xE9s automatiquement entre vos appareils via la synchronisation de votre navigateur (donn\xE9es publiques uniquement \u2014 jamais de cl\xE9 priv\xE9e).",
      optContactsEmpty: "Aucun contact enregistr\xE9. Les cl\xE9s publiques d\xE9tect\xE9es automatiquement sur les pages web, ou import\xE9es ci-dessus, appara\xEEtront ici.",
      optAliasSeenAs: "aussi vu comme :",
      optBackupTitle: "Sauvegarde & transfert entre appareils",
      optBackupHint: "Les contacts se synchronisent seuls (ci-dessus). Vos identit\xE9s (cl\xE9s priv\xE9es) restent volontairement locales \xE0 cet appareil \u2014 pour les transporter ailleurs, exportez une sauvegarde chiffr\xE9e par mot de passe et importez-la sur l'autre appareil. Rien n'est envoy\xE9 nulle part par QSeal : c'est un bloc de texte que vous d\xE9placez vous-m\xEAme.",
      optBackupPassPlaceholder: "Mot de passe de la sauvegarde",
      optBackupExportBtn: "Exporter une sauvegarde chiffr\xE9e",
      optBackupOutPlaceholder: "Le bloc de sauvegarde appara\xEEtra ici apr\xE8s export\u2026",
      optBackupImportBtn: "Importer une sauvegarde",
      optBackupInPlaceholder: "Collez ici un bloc -----BEGIN QSEAL BACKUP-----\u2026",
      optBackupTooShort: "Mot de passe trop court (4 caract\xE8res minimum).",
      optBackupGenerating: "G\xE9n\xE9ration en cours (Argon2id, peut prendre quelques secondes)\u2026",
      optBackupExportOk: "Sauvegarde g\xE9n\xE9r\xE9e. Copiez ce bloc vers votre autre appareil.",
      optBackupExportErr: "\xC9chec de l'export.",
      optBackupDecrypting: "D\xE9chiffrement en cours\u2026",
      optBackupImportOk: "Sauvegarde import\xE9e : {identities} identit\xE9(s) et {contacts} contact(s) ajout\xE9s.",
      optBackupImportErr: "\xC9chec de l'import.",
      optAboutTitle: "\xC0 propos",
      optAboutText: "Tout se passe en local dans votre navigateur : aucune donn\xE9e, cl\xE9 ou message ne quitte votre appareil. Chiffrement hybride ML-KEM-768 + AES-256-GCM, signatures ML-DSA-65 (standards post-quantiques NIST FIPS 203/204). Projet personnel non audit\xE9 \u2014 \xE0 ne pas utiliser seul pour des enjeux critiques.",
      // content script — badges/panels
      badgeNewKey: "Nouvelle cl\xE9 d\xE9tect\xE9e \u2014 {name}",
      badgeKnownKey: "Cl\xE9 publique d\xE9j\xE0 connue",
      badgeNoKey: "Message chiffr\xE9 \u2014 vous n'avez pas la cl\xE9 priv\xE9e correspondante",
      badgeCorrupt: "Message chiffr\xE9 corrompu ou alt\xE9r\xE9",
      badgeValidSig: "D\xE9chiffr\xE9 \u2014 signature valide",
      badgeUnknownSigner: "D\xE9chiffr\xE9 \u2014 signataire inconnu, signature non v\xE9rifiable",
      badgeInvalidSig: "D\xE9chiffr\xE9 \u2014 signature INVALIDE",
      badgeDecryptedNoSig: "D\xE9chiffr\xE9 (non sign\xE9)",
      signedValid: "Signature valide",
      signedInvalid: "Signature INVALIDE",
      signedUnknown: "Signataire inconnu \u2014 signature non v\xE9rifiable",
      panelKeyDetectedTitle: "Cl\xE9 publique d\xE9tect\xE9e",
      panelMetaKeyId: "KeyID",
      panelMetaStatus: "Statut",
      panelMetaSite: "Site",
      panelStatusAdded: "ajout\xE9e au trousseau",
      panelStatusKnown: "d\xE9j\xE0 connue",
      panelAutoDetectedName: "Pseudo d\xE9tect\xE9 automatiquement : {name}",
      panelRenameHint: "Renommez ce contact dans les options de l'extension.",
      panelUnreadable: "contenu illisible sans la cl\xE9 priv\xE9e",
      panelSigner: "Signataire",
      pseudoLabel: "Pseudo associ\xE9 \xE0 cette cl\xE9",
      pseudoSaved: "Enregistr\xE9 \u2713",
      pseudoOk: "OK",
      // toolbar (panneau chiffrer/signer)
      toolbarTitle: "QSeal",
      modeEncrypt: "Chiffrer",
      modeSign: "Signer",
      modeBoth: "Chiffrer+Signer",
      toolbarRecipient: "Destinataire",
      toolbarRecipientsGroup: "Destinataires (groupe)",
      toolbarSignAs: "Signer en tant que",
      toolbarNoContacts: "Aucune cl\xE9 de destinataire d\xE9tect\xE9e sur cette page pour le moment. Vous pouvez signer seul, ou coller/partager une cl\xE9 publique.",
      toolbarCopyKey: "Copier ma cl\xE9 publique",
      toolbarCopyKeyOk: "Cl\xE9 publique copi\xE9e \u2014 collez-la dans la conversation.",
      toolbarApply: "Appliquer",
      toolbarApplying: "Application\u2026",
      toolbarErrEmpty: "Le champ est vide.",
      toolbarErrNoRecipient: "Choisissez un destinataire (ou passez en mode Signer).",
      toolbarErrUnknown: "Erreur inconnue.",
      toolbarFabTitle: "QSeal \u2014 chiffrer / signer ce champ",
      onThisSite: "sur ce site",
      stealthDetectedHint: "Cl\xE9 d\xE9tect\xE9e automatiquement, cach\xE9e dans un message (pas de bloc visible).",
      optStealthLabel: "Partage automatique invisible",
      optStealthDesc: "Quand vous activez, ajoute discr\xE8tement votre cl\xE9 publique (invisible \xE0 l'\xE9cran) au premier message envoy\xE9 sur un nouveau site, pour que les autres utilisateurs de QSeal vous d\xE9tectent automatiquement.",
      optStealthExceptionsTitle: "Exceptions par site",
      optStealthExceptionsHint: "Force le partage automatique invisible \xE0 activ\xE9 ou d\xE9sactiv\xE9 pour un site pr\xE9cis, quel que soit le r\xE9glage g\xE9n\xE9ral ci-dessus.",
      optStealthExceptionHostPlaceholder: "exemple.com",
      optStealthExceptionAdd: "Ajouter",
      optStealthExceptionsEmpty: "Aucune exception d\xE9finie.",
      stealthModeEnabled: "Activ\xE9",
      stealthModeDisabled: "D\xE9sactiv\xE9",
      optEphemeralTitle: "Cl\xE9s temporaires (partage invisible)",
      optEphemeralHint: "Une nouvelle cl\xE9 est g\xE9n\xE9r\xE9e \xE0 chaque nouveau site ou rechargement de page pour le partage invisible. Si personne n'y r\xE9pond, elle est remplac\xE9e sans \xEAtre gard\xE9e. Celles list\xE9es ici ont servi au moins une fois et sont conserv\xE9es pour pouvoir d\xE9chiffrer d'\xE9ventuelles r\xE9ponses tardives."
    },
    en: {
      appName: "QSeal",
      appTagline: "Post-quantum encryption & signing",
      popupIdentityLabel: "My identity",
      popupCopyKey: "Copy my public key",
      optFilesStripMeta: "Clean metadata (JPEG/PNG)",
      optFilesModeSign: "Sign only",
      optFilesModeEncrypt: "Encrypt (+ optionally sign)",
      optFilesAlsoSign: "Also sign",
      optFilesNoRecipients: "No saved contact. Add one above to be able to encrypt for someone else.",
      optFilesProcessBtn: "Process and download",
      popupDownloadKey: "Download",
      modalCancel: "Cancel",
      modalOk: "OK",
      filesPanelErrNoRecipient: "Choose at least one recipient.",
      filesPanelErrGeneric: "Error: {error}",
      filesPanelResultOk: "File processed ({stripped} metadata item(s) removed) \u2014 download started.",
      filesPanelResultOkNoMeta: "File processed \u2014 download started.",
      filesPanelProcessing: "Processing\u2026",
      filesPanelErrNoFile: "Choose a file first.",
      popupCopyKeyDone: "Copied \u2713",
      popupNewIdentity: "+ New",
      popupImportLabel: "Import a received key",
      popupImportPlaceholder: "Paste a -----BEGIN QSEAL KEY----- block here\u2026",
      popupImportBtn: "Import",
      popupImportOk: "Key imported ({keyId}).",
      popupImportErr: "Invalid block.",
      popupContactsLabel: "Saved contacts",
      popupContactsEmpty: "No contacts yet. Public keys detected on pages will show up here.",
      popupOpenOptions: "Full key management \u2192",
      popupOpenFiles: "\u{1F512} Encrypt / sign a file",
      promptNewIdentity: "Name for this identity (e.g. personal, work...)",
      promptNewIdentityDefault: "New identity",
      optSubtitle: "Local post-quantum encryption and signing \u2014 ML-KEM-768 \xB7 ML-DSA-65",
      optLangLabel: "Language",
      optThemeLabel: "Theme",
      themeLight: "Light",
      themeDark: "Dark",
      themeAuto: "Automatic",
      optSettingsTitle: "Settings",
      optLangDesc: "Interface language: popup, this page, and the panels shown on websites.",
      optThemeDesc: "Light, dark, or automatic \u2014 in automatic mode, the interface on web pages follows the actual theme of the site you are visiting.",
      tabSettings: "Settings",
      tabKeys: "Keys",
      tabBackup: "Backup",
      tabAbout: "About",
      optIdentitiesTitle: "My identities",
      optNewIdentity: "+ Generate an identity",
      optCopyKey: "Copy public key",
      optCopyKeyDone: "Copied \u2713",
      optRemove: "Remove",
      optRemoveIdentityConfirm: "Remove this identity? Messages encrypted for it will become unreadable.",
      optImportTitle: "Import a public key",
      optImportPlaceholder: "Paste a -----BEGIN QSEAL KEY----- block here\u2026",
      optImportBtn: "Import",
      optImportOk: "Key imported ({keyId}).",
      optImportErr: "Invalid block.",
      optContactsTitle: "Contacts (known public keys)",
      optContactsHint: "Automatically synced across your devices via your browser sync (public data only \u2014 private keys never leave this device).",
      optContactsEmpty: "No contacts yet. Public keys detected automatically on web pages, or imported above, will appear here.",
      optAliasSeenAs: "also seen as:",
      optBackupTitle: "Backup & device transfer",
      optBackupHint: "Contacts sync on their own (above). Your identities (private keys) stay local to this device on purpose \u2014 to move them elsewhere, export a password-encrypted backup and import it on the other device. QSeal never sends anything anywhere on its own: it's a text block you move yourself.",
      optBackupPassPlaceholder: "Backup password",
      optBackupExportBtn: "Export an encrypted backup",
      optBackupOutPlaceholder: "The backup block will appear here after export\u2026",
      optBackupImportBtn: "Import a backup",
      optBackupInPlaceholder: "Paste a -----BEGIN QSEAL BACKUP----- block here\u2026",
      optBackupTooShort: "Password too short (4 characters minimum).",
      optBackupGenerating: "Generating (Argon2id, may take a few seconds)\u2026",
      optBackupExportOk: "Backup generated. Copy this block to your other device.",
      optBackupExportErr: "Export failed.",
      optBackupDecrypting: "Decrypting\u2026",
      optBackupImportOk: "Backup imported: {identities} identity(ies) and {contacts} contact(s) added.",
      optBackupImportErr: "Import failed.",
      optAboutTitle: "About",
      optAboutText: "Everything happens locally in your browser: no data, key, or message ever leaves your device. Hybrid ML-KEM-768 + AES-256-GCM encryption, ML-DSA-65 signatures (NIST FIPS 203/204 post-quantum standards). Personal project, not audited \u2014 do not rely on it alone for critical stakes.",
      badgeNewKey: "New key detected \u2014 {name}",
      badgeKnownKey: "Public key already known",
      badgeNoKey: "Encrypted message \u2014 you don't have the matching private key",
      badgeCorrupt: "Encrypted message corrupted or tampered with",
      badgeValidSig: "Decrypted \u2014 valid signature",
      badgeUnknownSigner: "Decrypted \u2014 unknown signer, signature not verifiable",
      badgeInvalidSig: "Decrypted \u2014 INVALID signature",
      badgeDecryptedNoSig: "Decrypted (unsigned)",
      signedValid: "Valid signature",
      signedInvalid: "INVALID signature",
      signedUnknown: "Unknown signer \u2014 signature not verifiable",
      panelKeyDetectedTitle: "Public key detected",
      panelMetaKeyId: "KeyID",
      panelMetaStatus: "Status",
      panelMetaSite: "Site",
      panelStatusAdded: "added to keyring",
      panelStatusKnown: "already known",
      panelAutoDetectedName: "Automatically detected name: {name}",
      panelRenameHint: "Rename this contact in the extension options.",
      panelUnreadable: "unreadable without the private key",
      panelSigner: "Signer",
      pseudoLabel: "Name linked to this key",
      pseudoSaved: "Saved \u2713",
      pseudoOk: "OK",
      toolbarTitle: "QSeal",
      modeEncrypt: "Encrypt",
      modeSign: "Sign",
      modeBoth: "Encrypt+Sign",
      toolbarRecipient: "Recipient",
      toolbarRecipientsGroup: "Recipients (group)",
      toolbarSignAs: "Sign as",
      toolbarNoContacts: "No recipient key detected on this page yet. You can sign alone, or paste/share a public key.",
      toolbarCopyKey: "Copy my public key",
      toolbarCopyKeyOk: "Public key copied \u2014 paste it into the conversation.",
      toolbarApply: "Apply",
      toolbarApplying: "Applying\u2026",
      toolbarErrEmpty: "The field is empty.",
      toolbarErrNoRecipient: "Choose a recipient (or switch to Sign mode).",
      toolbarErrUnknown: "Unknown error.",
      toolbarFabTitle: "QSeal \u2014 encrypt / sign this field",
      onThisSite: "on this site",
      stealthDetectedHint: "Key detected automatically, hidden inside a message (no visible block).",
      optStealthLabel: "Automatic invisible sharing",
      optStealthDesc: "When enabled, discreetly adds your public key (invisible on screen) to the first message you send on a new site, so other QSeal users detect you automatically.",
      optStealthExceptionsTitle: "Per-site exceptions",
      optStealthExceptionsHint: "Forces automatic invisible sharing on or off for a specific site, regardless of the general setting above.",
      optStealthExceptionHostPlaceholder: "example.com",
      optStealthExceptionAdd: "Add",
      optStealthExceptionsEmpty: "No exceptions defined.",
      stealthModeEnabled: "Enabled",
      stealthModeDisabled: "Disabled",
      optEphemeralTitle: "Temporary keys (invisible sharing)",
      optEphemeralHint: "A new key is generated for each new site or page reload for invisible sharing. If nobody replies, it is replaced without being kept. Those listed here have been used at least once and are kept so any late replies can still be decrypted."
    },
    es: {
      appName: "QSeal",
      appTagline: "Cifrado y firma post-cu\xE1nticos",
      popupIdentityLabel: "Mi identidad",
      popupCopyKey: "Copiar mi clave p\xFAblica",
      popupCopyKeyDone: "Copiado \u2713",
      popupNewIdentity: "+ Nueva",
      popupImportLabel: "Importar una clave recibida",
      popupImportPlaceholder: "Pega aqu\xED un bloque -----BEGIN QSEAL KEY-----\u2026",
      popupImportBtn: "Importar",
      popupImportOk: "Clave importada ({keyId}).",
      popupImportErr: "Bloque inv\xE1lido.",
      popupContactsLabel: "Contactos guardados",
      popupContactsEmpty: "A\xFAn no hay contactos. Las claves p\xFAblicas detectadas en las p\xE1ginas aparecer\xE1n aqu\xED.",
      popupOpenOptions: "Gesti\xF3n completa de claves \u2192",
      promptNewIdentity: "Nombre para esta identidad (ej: personal, trabajo...)",
      promptNewIdentityDefault: "Nueva identidad",
      optSubtitle: "Cifrado y firma post-cu\xE1nticos locales \u2014 ML-KEM-768 \xB7 ML-DSA-65",
      optLangLabel: "Idioma",
      optThemeLabel: "Tema",
      themeLight: "Claro",
      themeDark: "Oscuro",
      themeAuto: "Autom\xE1tico",
      optSettingsTitle: "Ajustes",
      optLangDesc: "Idioma de la interfaz: la ventana emergente, esta p\xE1gina, y los paneles mostrados en los sitios web.",
      optThemeDesc: "Claro, oscuro, o autom\xE1tico \u2014 en modo autom\xE1tico, la interfaz en las p\xE1ginas web sigue el tema real del sitio visitado.",
      tabSettings: "Ajustes",
      tabKeys: "Claves",
      tabBackup: "Copia de seguridad",
      tabAbout: "Acerca de",
      optIdentitiesTitle: "Mis identidades",
      optNewIdentity: "+ Generar una identidad",
      optCopyKey: "Copiar clave p\xFAblica",
      optCopyKeyDone: "Copiado \u2713",
      optRemove: "Eliminar",
      optRemoveIdentityConfirm: "\xBFEliminar esta identidad? Los mensajes cifrados con ella dejar\xE1n de poder leerse.",
      optImportTitle: "Importar una clave p\xFAblica",
      optImportPlaceholder: "Pega aqu\xED un bloque -----BEGIN QSEAL KEY-----\u2026",
      optImportBtn: "Importar",
      optImportOk: "Clave importada ({keyId}).",
      optImportErr: "Bloque inv\xE1lido.",
      optContactsTitle: "Contactos (claves p\xFAblicas conocidas)",
      optContactsHint: "Sincronizados autom\xE1ticamente entre tus dispositivos mediante la sincronizaci\xF3n de tu navegador (solo datos p\xFAblicos \u2014 las claves privadas nunca salen de este dispositivo).",
      optContactsEmpty: "A\xFAn no hay contactos guardados. Las claves p\xFAblicas detectadas autom\xE1ticamente en p\xE1ginas web, o importadas arriba, aparecer\xE1n aqu\xED.",
      optAliasSeenAs: "tambi\xE9n visto como:",
      optBackupTitle: "Copia de seguridad y transferencia entre dispositivos",
      optBackupHint: "Los contactos se sincronizan solos (arriba). Tus identidades (claves privadas) permanecen intencionalmente locales en este dispositivo \u2014 para llevarlas a otro, exporta una copia cifrada con contrase\xF1a e imp\xF3rtala en el otro dispositivo. QSeal nunca env\xEDa nada por su cuenta: es un bloque de texto que t\xFA mismo mueves.",
      optBackupPassPlaceholder: "Contrase\xF1a de la copia de seguridad",
      optBackupExportBtn: "Exportar una copia cifrada",
      optBackupOutPlaceholder: "El bloque de copia de seguridad aparecer\xE1 aqu\xED tras exportar\u2026",
      optBackupImportBtn: "Importar una copia de seguridad",
      optBackupInPlaceholder: "Pega aqu\xED un bloque -----BEGIN QSEAL BACKUP-----\u2026",
      optBackupTooShort: "Contrase\xF1a demasiado corta (m\xEDnimo 4 caracteres).",
      optBackupGenerating: "Generando (Argon2id, puede tardar unos segundos)\u2026",
      optBackupExportOk: "Copia de seguridad generada. Copia este bloque a tu otro dispositivo.",
      optBackupExportErr: "Fallo al exportar.",
      optBackupDecrypting: "Descifrando\u2026",
      optBackupImportOk: "Copia importada: {identities} identidad(es) y {contacts} contacto(s) a\xF1adidos.",
      optBackupImportErr: "Fallo al importar.",
      optAboutTitle: "Acerca de",
      optAboutText: "Todo ocurre localmente en tu navegador: ning\xFAn dato, clave o mensaje sale de tu dispositivo. Cifrado h\xEDbrido ML-KEM-768 + AES-256-GCM, firmas ML-DSA-65 (est\xE1ndares post-cu\xE1nticos NIST FIPS 203/204). Proyecto personal no auditado \u2014 no lo uses solo para cuestiones cr\xEDticas.",
      badgeNewKey: "Nueva clave detectada \u2014 {name}",
      badgeKnownKey: "Clave p\xFAblica ya conocida",
      badgeNoKey: "Mensaje cifrado \u2014 no tienes la clave privada correspondiente",
      badgeCorrupt: "Mensaje cifrado da\xF1ado o alterado",
      badgeValidSig: "Descifrado \u2014 firma v\xE1lida",
      badgeUnknownSigner: "Descifrado \u2014 firmante desconocido, firma no verificable",
      badgeInvalidSig: "Descifrado \u2014 firma INV\xC1LIDA",
      badgeDecryptedNoSig: "Descifrado (sin firmar)",
      signedValid: "Firma v\xE1lida",
      signedInvalid: "Firma INV\xC1LIDA",
      signedUnknown: "Firmante desconocido \u2014 firma no verificable",
      panelKeyDetectedTitle: "Clave p\xFAblica detectada",
      panelMetaKeyId: "KeyID",
      panelMetaStatus: "Estado",
      panelMetaSite: "Sitio",
      panelStatusAdded: "a\xF1adida al llavero",
      panelStatusKnown: "ya conocida",
      panelAutoDetectedName: "Nombre detectado autom\xE1ticamente: {name}",
      panelRenameHint: "Cambia el nombre de este contacto en las opciones de la extensi\xF3n.",
      panelUnreadable: "contenido ilegible sin la clave privada",
      panelSigner: "Firmante",
      pseudoLabel: "Nombre asociado a esta clave",
      pseudoSaved: "Guardado \u2713",
      pseudoOk: "OK",
      toolbarTitle: "QSeal",
      modeEncrypt: "Cifrar",
      modeSign: "Firmar",
      modeBoth: "Cifrar+Firmar",
      toolbarRecipient: "Destinatario",
      toolbarRecipientsGroup: "Destinatarios (grupo)",
      toolbarSignAs: "Firmar como",
      toolbarNoContacts: "A\xFAn no se detect\xF3 ninguna clave de destinatario en esta p\xE1gina. Puedes firmar solo, o pegar/compartir una clave p\xFAblica.",
      toolbarCopyKey: "Copiar mi clave p\xFAblica",
      toolbarCopyKeyOk: "Clave p\xFAblica copiada \u2014 p\xE9gala en la conversaci\xF3n.",
      toolbarApply: "Aplicar",
      toolbarApplying: "Aplicando\u2026",
      toolbarErrEmpty: "El campo est\xE1 vac\xEDo.",
      toolbarErrNoRecipient: "Elige un destinatario (o cambia al modo Firmar).",
      toolbarErrUnknown: "Error desconocido.",
      toolbarFabTitle: "QSeal \u2014 cifrar / firmar este campo",
      onThisSite: "en este sitio",
      stealthDetectedHint: "Clave detectada autom\xE1ticamente, oculta en un mensaje (sin bloque visible).",
      optStealthLabel: "Compartir autom\xE1tico invisible",
      optStealthDesc: "Al activarlo, a\xF1ade discretamente tu clave p\xFAblica (invisible en pantalla) al primer mensaje que env\xEDes en un sitio nuevo, para que otros usuarios de QSeal te detecten autom\xE1ticamente.",
      optStealthExceptionsTitle: "Excepciones por sitio",
      optStealthExceptionsHint: "Fuerza el uso compartido autom\xE1tico invisible activado o desactivado para un sitio concreto, sin importar el ajuste general de arriba.",
      optStealthExceptionHostPlaceholder: "ejemplo.com",
      optStealthExceptionAdd: "A\xF1adir",
      optStealthExceptionsEmpty: "No hay excepciones definidas.",
      stealthModeEnabled: "Activado",
      stealthModeDisabled: "Desactivado",
      optEphemeralTitle: "Claves temporales (uso compartido invisible)",
      optEphemeralHint: "Se genera una clave nueva en cada sitio nuevo o recarga de p\xE1gina para el uso compartido invisible. Si nadie responde, se sustituye sin guardarla. Las que aparecen aqu\xED se han usado al menos una vez y se conservan para poder descifrar respuestas tard\xEDas."
    },
    de: {
      appName: "QSeal",
      appTagline: "Post-Quanten-Verschl\xFCsselung & Signatur",
      popupIdentityLabel: "Meine Identit\xE4t",
      popupCopyKey: "\xD6ffentlichen Schl\xFCssel kopieren",
      popupCopyKeyDone: "Kopiert \u2713",
      popupNewIdentity: "+ Neu",
      popupImportLabel: "Erhaltenen Schl\xFCssel importieren",
      popupImportPlaceholder: "F\xFCgen Sie hier einen -----BEGIN QSEAL KEY------Block ein\u2026",
      popupImportBtn: "Importieren",
      popupImportOk: "Schl\xFCssel importiert ({keyId}).",
      popupImportErr: "Ung\xFCltiger Block.",
      popupContactsLabel: "Gespeicherte Kontakte",
      popupContactsEmpty: "Noch keine Kontakte. Auf Seiten erkannte \xF6ffentliche Schl\xFCssel erscheinen hier.",
      popupOpenOptions: "Vollst\xE4ndige Schl\xFCsselverwaltung \u2192",
      promptNewIdentity: "Name f\xFCr diese Identit\xE4t (z. B. privat, Arbeit...)",
      promptNewIdentityDefault: "Neue Identit\xE4t",
      optSubtitle: "Lokale Post-Quanten-Verschl\xFCsselung & Signatur \u2014 ML-KEM-768 \xB7 ML-DSA-65",
      optLangLabel: "Sprache",
      optThemeLabel: "Design",
      themeLight: "Hell",
      themeDark: "Dunkel",
      themeAuto: "Automatisch",
      optSettingsTitle: "Einstellungen",
      optLangDesc: "Sprache der Oberfl\xE4che: Popup, diese Seite und die auf Webseiten angezeigten Panels.",
      optThemeDesc: "Hell, dunkel oder automatisch \u2014 im Automatikmodus folgt die Oberfl\xE4che auf Webseiten dem tats\xE4chlichen Design der besuchten Seite.",
      tabSettings: "Einstellungen",
      tabKeys: "Schl\xFCssel",
      tabBackup: "Sicherung",
      tabAbout: "\xDCber",
      optIdentitiesTitle: "Meine Identit\xE4ten",
      optNewIdentity: "+ Identit\xE4t erzeugen",
      optCopyKey: "\xD6ffentlichen Schl\xFCssel kopieren",
      optCopyKeyDone: "Kopiert \u2713",
      optRemove: "Entfernen",
      optRemoveIdentityConfirm: "Diese Identit\xE4t entfernen? Damit verschl\xFCsselte Nachrichten werden unlesbar.",
      optImportTitle: "\xD6ffentlichen Schl\xFCssel importieren",
      optImportPlaceholder: "F\xFCgen Sie hier einen -----BEGIN QSEAL KEY------Block ein\u2026",
      optImportBtn: "Importieren",
      optImportOk: "Schl\xFCssel importiert ({keyId}).",
      optImportErr: "Ung\xFCltiger Block.",
      optContactsTitle: "Kontakte (bekannte \xF6ffentliche Schl\xFCssel)",
      optContactsHint: "Automatisch zwischen Ihren Ger\xE4ten synchronisiert \xFCber die Sync-Funktion Ihres Browsers (nur \xF6ffentliche Daten \u2014 private Schl\xFCssel verlassen dieses Ger\xE4t nie).",
      optContactsEmpty: "Noch keine Kontakte gespeichert. Automatisch auf Webseiten erkannte oder oben importierte \xF6ffentliche Schl\xFCssel erscheinen hier.",
      optAliasSeenAs: "auch gesehen als:",
      optBackupTitle: "Sicherung & Ger\xE4te\xFCbertragung",
      optBackupHint: "Kontakte synchronisieren sich von selbst (oben). Ihre Identit\xE4ten (private Schl\xFCssel) bleiben absichtlich lokal auf diesem Ger\xE4t \u2014 um sie zu \xFCbertragen, exportieren Sie eine passwortverschl\xFCsselte Sicherung und importieren Sie sie auf dem anderen Ger\xE4t. QSeal sendet von sich aus nichts: es ist ein Textblock, den Sie selbst verschieben.",
      optBackupPassPlaceholder: "Passwort der Sicherung",
      optBackupExportBtn: "Verschl\xFCsselte Sicherung exportieren",
      optBackupOutPlaceholder: "Der Sicherungsblock erscheint hier nach dem Export\u2026",
      optBackupImportBtn: "Sicherung importieren",
      optBackupInPlaceholder: "F\xFCgen Sie hier einen -----BEGIN QSEAL BACKUP------Block ein\u2026",
      optBackupTooShort: "Passwort zu kurz (mindestens 4 Zeichen).",
      optBackupGenerating: "Wird erzeugt (Argon2id, kann einige Sekunden dauern)\u2026",
      optBackupExportOk: "Sicherung erstellt. Kopieren Sie diesen Block auf Ihr anderes Ger\xE4t.",
      optBackupExportErr: "Export fehlgeschlagen.",
      optBackupDecrypting: "Wird entschl\xFCsselt\u2026",
      optBackupImportOk: "Sicherung importiert: {identities} Identit\xE4t(en) und {contacts} Kontakt(e) hinzugef\xFCgt.",
      optBackupImportErr: "Import fehlgeschlagen.",
      optAboutTitle: "\xDCber",
      optAboutText: "Alles geschieht lokal in Ihrem Browser: Keine Daten, Schl\xFCssel oder Nachrichten verlassen jemals Ihr Ger\xE4t. Hybride ML-KEM-768 + AES-256-GCM-Verschl\xFCsselung, ML-DSA-65-Signaturen (NIST-FIPS-203/204-Post-Quanten-Standards). Pers\xF6nliches, nicht auditiertes Projekt \u2014 nicht allein f\xFCr kritische Zwecke verwenden.",
      badgeNewKey: "Neuer Schl\xFCssel erkannt \u2014 {name}",
      badgeKnownKey: "\xD6ffentlicher Schl\xFCssel bereits bekannt",
      badgeNoKey: "Verschl\xFCsselte Nachricht \u2014 Sie haben nicht den passenden privaten Schl\xFCssel",
      badgeCorrupt: "Verschl\xFCsselte Nachricht besch\xE4digt oder manipuliert",
      badgeValidSig: "Entschl\xFCsselt \u2014 g\xFCltige Signatur",
      badgeUnknownSigner: "Entschl\xFCsselt \u2014 unbekannter Unterzeichner, Signatur nicht \xFCberpr\xFCfbar",
      badgeInvalidSig: "Entschl\xFCsselt \u2014 UNG\xDCLTIGE Signatur",
      badgeDecryptedNoSig: "Entschl\xFCsselt (unsigniert)",
      signedValid: "G\xFCltige Signatur",
      signedInvalid: "UNG\xDCLTIGE Signatur",
      signedUnknown: "Unbekannter Unterzeichner \u2014 Signatur nicht \xFCberpr\xFCfbar",
      panelKeyDetectedTitle: "\xD6ffentlicher Schl\xFCssel erkannt",
      panelMetaKeyId: "KeyID",
      panelMetaStatus: "Status",
      panelMetaSite: "Seite",
      panelStatusAdded: "zum Schl\xFCsselbund hinzugef\xFCgt",
      panelStatusKnown: "bereits bekannt",
      panelAutoDetectedName: "Automatisch erkannter Name: {name}",
      panelRenameHint: "Benennen Sie diesen Kontakt in den Erweiterungsoptionen um.",
      panelUnreadable: "ohne privaten Schl\xFCssel unlesbar",
      panelSigner: "Unterzeichner",
      pseudoLabel: "Mit diesem Schl\xFCssel verkn\xFCpfter Name",
      pseudoSaved: "Gespeichert \u2713",
      pseudoOk: "OK",
      toolbarTitle: "QSeal",
      modeEncrypt: "Verschl\xFCsseln",
      modeSign: "Signieren",
      modeBoth: "Verschl\xFCsseln+Signieren",
      toolbarRecipient: "Empf\xE4nger",
      toolbarRecipientsGroup: "Empf\xE4nger (Gruppe)",
      toolbarSignAs: "Signieren als",
      toolbarNoContacts: "Auf dieser Seite wurde noch kein Empf\xE4ngerschl\xFCssel erkannt. Sie k\xF6nnen allein signieren oder einen \xF6ffentlichen Schl\xFCssel einf\xFCgen/teilen.",
      toolbarCopyKey: "\xD6ffentlichen Schl\xFCssel kopieren",
      toolbarCopyKeyOk: "\xD6ffentlicher Schl\xFCssel kopiert \u2014 in die Unterhaltung einf\xFCgen.",
      toolbarApply: "Anwenden",
      toolbarApplying: "Wird angewendet\u2026",
      toolbarErrEmpty: "Das Feld ist leer.",
      toolbarErrNoRecipient: "W\xE4hlen Sie einen Empf\xE4nger (oder wechseln Sie zum Signieren-Modus).",
      toolbarErrUnknown: "Unbekannter Fehler.",
      toolbarFabTitle: "QSeal \u2014 dieses Feld verschl\xFCsseln / signieren",
      onThisSite: "auf dieser Seite",
      stealthDetectedHint: "Schl\xFCssel automatisch erkannt, versteckt in einer Nachricht (kein sichtbarer Block).",
      optStealthLabel: "Automatisches unsichtbares Teilen",
      optStealthDesc: "Wenn aktiviert, wird Ihr \xF6ffentlicher Schl\xFCssel (auf dem Bildschirm unsichtbar) diskret der ersten Nachricht hinzugef\xFCgt, die Sie auf einer neuen Seite senden, damit andere QSeal-Nutzer Sie automatisch erkennen.",
      optStealthExceptionsTitle: "Ausnahmen pro Seite",
      optStealthExceptionsHint: "Erzwingt das automatische unsichtbare Teilen aktiviert oder deaktiviert f\xFCr eine bestimmte Seite, unabh\xE4ngig von der allgemeinen Einstellung oben.",
      optStealthExceptionHostPlaceholder: "beispiel.de",
      optStealthExceptionAdd: "Hinzuf\xFCgen",
      optStealthExceptionsEmpty: "Keine Ausnahmen festgelegt.",
      stealthModeEnabled: "Aktiviert",
      stealthModeDisabled: "Deaktiviert",
      optEphemeralTitle: "Tempor\xE4re Schl\xFCssel (unsichtbares Teilen)",
      optEphemeralHint: "F\xFCr jede neue Seite oder jedes Neuladen wird ein neuer Schl\xFCssel f\xFCr das unsichtbare Teilen erzeugt. Antwortet niemand, wird er ersetzt, ohne aufbewahrt zu werden. Die hier aufgef\xFChrten wurden mindestens einmal verwendet und werden aufbewahrt, damit sp\xE4te Antworten weiterhin entschl\xFCsselt werden k\xF6nnen."
    },
    pt: {
      appName: "QSeal",
      appTagline: "Cifragem e assinatura p\xF3s-qu\xE2nticas",
      popupIdentityLabel: "Minha identidade",
      popupCopyKey: "Copiar minha chave p\xFAblica",
      popupCopyKeyDone: "Copiado \u2713",
      popupNewIdentity: "+ Nova",
      popupImportLabel: "Importar uma chave recebida",
      popupImportPlaceholder: "Cole aqui um bloco -----BEGIN QSEAL KEY-----\u2026",
      popupImportBtn: "Importar",
      popupImportOk: "Chave importada ({keyId}).",
      popupImportErr: "Bloco inv\xE1lido.",
      popupContactsLabel: "Contactos guardados",
      popupContactsEmpty: "Ainda sem contactos. As chaves p\xFAblicas detetadas nas p\xE1ginas aparecer\xE3o aqui.",
      popupOpenOptions: "Gest\xE3o completa de chaves \u2192",
      promptNewIdentity: "Nome desta identidade (ex.: pessoal, trabalho...)",
      promptNewIdentityDefault: "Nova identidade",
      optSubtitle: "Cifragem e assinatura p\xF3s-qu\xE2nticas locais \u2014 ML-KEM-768 \xB7 ML-DSA-65",
      optLangLabel: "Idioma",
      optThemeLabel: "Tema",
      themeLight: "Claro",
      themeDark: "Escuro",
      themeAuto: "Autom\xE1tico",
      optSettingsTitle: "Defini\xE7\xF5es",
      optLangDesc: "Idioma da interface: popup, esta p\xE1gina, e os pain\xE9is mostrados nos sites.",
      optThemeDesc: "Claro, escuro, ou autom\xE1tico \u2014 no modo autom\xE1tico, a interface nas p\xE1ginas segue o tema real do site visitado.",
      tabSettings: "Defini\xE7\xF5es",
      tabKeys: "Chaves",
      tabBackup: "C\xF3pia de seguran\xE7a",
      tabAbout: "Sobre",
      optIdentitiesTitle: "Minhas identidades",
      optNewIdentity: "+ Gerar uma identidade",
      optCopyKey: "Copiar chave p\xFAblica",
      optCopyKeyDone: "Copiado \u2713",
      optRemove: "Remover",
      optRemoveIdentityConfirm: "Remover esta identidade? As mensagens cifradas com ela ficar\xE3o ileg\xEDveis.",
      optImportTitle: "Importar uma chave p\xFAblica",
      optImportPlaceholder: "Cole aqui um bloco -----BEGIN QSEAL KEY-----\u2026",
      optImportBtn: "Importar",
      optImportOk: "Chave importada ({keyId}).",
      optImportErr: "Bloco inv\xE1lido.",
      optContactsTitle: "Contactos (chaves p\xFAblicas conhecidas)",
      optContactsHint: "Sincronizados automaticamente entre os seus dispositivos atrav\xE9s da sincroniza\xE7\xE3o do navegador (apenas dados p\xFAblicos \u2014 as chaves privadas nunca saem deste dispositivo).",
      optContactsEmpty: "Ainda sem contactos guardados. Chaves p\xFAblicas detetadas automaticamente em p\xE1ginas, ou importadas acima, aparecer\xE3o aqui.",
      optAliasSeenAs: "tamb\xE9m visto como:",
      optBackupTitle: "C\xF3pia de seguran\xE7a e transfer\xEAncia entre dispositivos",
      optBackupHint: "Os contactos sincronizam-se sozinhos (acima). As suas identidades (chaves privadas) permanecem propositadamente locais neste dispositivo \u2014 para as levar para outro, exporte uma c\xF3pia cifrada por palavra-passe e importe-a no outro dispositivo. O QSeal nunca envia nada por conta pr\xF3pria: \xE9 um bloco de texto que voc\xEA mesmo move.",
      optBackupPassPlaceholder: "Palavra-passe da c\xF3pia de seguran\xE7a",
      optBackupExportBtn: "Exportar uma c\xF3pia cifrada",
      optBackupOutPlaceholder: "O bloco de c\xF3pia de seguran\xE7a aparecer\xE1 aqui ap\xF3s a exporta\xE7\xE3o\u2026",
      optBackupImportBtn: "Importar uma c\xF3pia de seguran\xE7a",
      optBackupInPlaceholder: "Cole aqui um bloco -----BEGIN QSEAL BACKUP-----\u2026",
      optBackupTooShort: "Palavra-passe muito curta (m\xEDnimo 4 caracteres).",
      optBackupGenerating: "A gerar (Argon2id, pode demorar alguns segundos)\u2026",
      optBackupExportOk: "C\xF3pia de seguran\xE7a gerada. Copie este bloco para o seu outro dispositivo.",
      optBackupExportErr: "Falha na exporta\xE7\xE3o.",
      optBackupDecrypting: "A decifrar\u2026",
      optBackupImportOk: "C\xF3pia importada: {identities} identidade(s) e {contacts} contacto(s) adicionados.",
      optBackupImportErr: "Falha na importa\xE7\xE3o.",
      optAboutTitle: "Sobre",
      optAboutText: "Tudo acontece localmente no seu navegador: nenhum dado, chave ou mensagem sai do seu dispositivo. Cifragem h\xEDbrida ML-KEM-768 + AES-256-GCM, assinaturas ML-DSA-65 (padr\xF5es p\xF3s-qu\xE2nticos NIST FIPS 203/204). Projeto pessoal n\xE3o auditado \u2014 n\xE3o usar sozinho para quest\xF5es cr\xEDticas.",
      badgeNewKey: "Nova chave detetada \u2014 {name}",
      badgeKnownKey: "Chave p\xFAblica j\xE1 conhecida",
      badgeNoKey: "Mensagem cifrada \u2014 n\xE3o tem a chave privada correspondente",
      badgeCorrupt: "Mensagem cifrada corrompida ou alterada",
      badgeValidSig: "Decifrada \u2014 assinatura v\xE1lida",
      badgeUnknownSigner: "Decifrada \u2014 signat\xE1rio desconhecido, assinatura n\xE3o verific\xE1vel",
      badgeInvalidSig: "Decifrada \u2014 assinatura INV\xC1LIDA",
      badgeDecryptedNoSig: "Decifrada (n\xE3o assinada)",
      signedValid: "Assinatura v\xE1lida",
      signedInvalid: "Assinatura INV\xC1LIDA",
      signedUnknown: "Signat\xE1rio desconhecido \u2014 assinatura n\xE3o verific\xE1vel",
      panelKeyDetectedTitle: "Chave p\xFAblica detetada",
      panelMetaKeyId: "KeyID",
      panelMetaStatus: "Estado",
      panelMetaSite: "Site",
      panelStatusAdded: "adicionada ao chaveiro",
      panelStatusKnown: "j\xE1 conhecida",
      panelAutoDetectedName: "Nome detetado automaticamente: {name}",
      panelRenameHint: "Renomeie este contacto nas op\xE7\xF5es da extens\xE3o.",
      panelUnreadable: "conte\xFAdo ileg\xEDvel sem a chave privada",
      panelSigner: "Signat\xE1rio",
      pseudoLabel: "Nome associado a esta chave",
      pseudoSaved: "Guardado \u2713",
      pseudoOk: "OK",
      toolbarTitle: "QSeal",
      modeEncrypt: "Cifrar",
      modeSign: "Assinar",
      modeBoth: "Cifrar+Assinar",
      toolbarRecipient: "Destinat\xE1rio",
      toolbarRecipientsGroup: "Destinat\xE1rios (grupo)",
      toolbarSignAs: "Assinar como",
      toolbarNoContacts: "Ainda n\xE3o foi detetada nenhuma chave de destinat\xE1rio nesta p\xE1gina. Pode assinar sozinho, ou colar/partilhar uma chave p\xFAblica.",
      toolbarCopyKey: "Copiar minha chave p\xFAblica",
      toolbarCopyKeyOk: "Chave p\xFAblica copiada \u2014 cole-a na conversa.",
      toolbarApply: "Aplicar",
      toolbarApplying: "A aplicar\u2026",
      toolbarErrEmpty: "O campo est\xE1 vazio.",
      toolbarErrNoRecipient: "Escolha um destinat\xE1rio (ou mude para o modo Assinar).",
      toolbarErrUnknown: "Erro desconhecido.",
      toolbarFabTitle: "QSeal \u2014 cifrar / assinar este campo",
      onThisSite: "neste site",
      stealthDetectedHint: "Chave detetada automaticamente, escondida numa mensagem (sem bloco vis\xEDvel).",
      optStealthLabel: "Partilha autom\xE1tica invis\xEDvel",
      optStealthDesc: "Quando ativado, adiciona discretamente a sua chave p\xFAblica (invis\xEDvel no ecr\xE3) \xE0 primeira mensagem enviada num novo site, para que outros utilizadores do QSeal o detetem automaticamente.",
      optStealthExceptionsTitle: "Exce\xE7\xF5es por site",
      optStealthExceptionsHint: "For\xE7a a partilha autom\xE1tica invis\xEDvel ativada ou desativada para um site espec\xEDfico, independentemente da defini\xE7\xE3o geral acima.",
      optStealthExceptionHostPlaceholder: "exemplo.com",
      optStealthExceptionAdd: "Adicionar",
      optStealthExceptionsEmpty: "Nenhuma exce\xE7\xE3o definida.",
      stealthModeEnabled: "Ativado",
      stealthModeDisabled: "Desativado",
      optEphemeralTitle: "Chaves tempor\xE1rias (partilha invis\xEDvel)",
      optEphemeralHint: "\xC9 gerada uma nova chave a cada novo site ou recarregamento de p\xE1gina para a partilha invis\xEDvel. Se ningu\xE9m responder, \xE9 substitu\xEDda sem ser guardada. As listadas aqui foram usadas pelo menos uma vez e s\xE3o mantidas para permitir decifrar respostas tardias."
    }
  };

  // src/i18n/index.ts
  var current = DEFAULT_LANG;
  var initialized = false;
  function detectFromBrowser() {
    try {
      const ui = import_webextension_polyfill2.default.i18n?.getUILanguage?.() ?? (typeof navigator !== "undefined" ? navigator.language : "");
      const short = (ui || "").slice(0, 2).toLowerCase();
      if (LANGS.some((l) => l.code === short)) return short;
    } catch {
    }
    return DEFAULT_LANG;
  }
  var STORAGE_KEY = "qseal-lang";
  async function initI18n() {
    try {
      let stored;
      try {
        const s = await import_webextension_polyfill2.default.storage.sync.get(STORAGE_KEY);
        stored = s[STORAGE_KEY];
      } catch {
      }
      if (!stored) {
        const l = await import_webextension_polyfill2.default.storage.local.get(STORAGE_KEY);
        stored = l[STORAGE_KEY];
      }
      if (stored && LANGS.some((l) => l.code === stored)) {
        current = stored;
      } else {
        current = detectFromBrowser();
      }
    } catch {
      current = detectFromBrowser();
    }
    initialized = true;
    return current;
  }
  function getLang() {
    return current;
  }
  function t(key, vars) {
    if (!initialized) current = detectFromBrowser();
    const dict = STRINGS[current] ?? STRINGS[DEFAULT_LANG];
    let str = dict[key] ?? STRINGS[DEFAULT_LANG][key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
    }
    return str;
  }

  // src/lib/applyI18n.ts
  function applyStaticI18n(root = document) {
    if (root === document) document.documentElement.lang = getLang();
    root.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.placeholder = t(key);
    });
    root.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      el.title = t(key);
    });
  }

  // src/lib/theme.ts
  var import_webextension_polyfill3 = __toESM(require_browser_polyfill(), 1);
  var STORAGE_KEY2 = "qseal-theme";
  var currentMode = "auto";
  var resolved = "dark";
  function prefersDarkOS() {
    try {
      return typeof matchMedia !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return true;
    }
  }
  function parseRgb(c) {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const parts = m[1].split(",").map((s) => parseFloat(s.trim()));
    if (parts.some((n) => Number.isNaN(n))) return null;
    return { r: parts[0] ?? 0, g: parts[1] ?? 0, b: parts[2] ?? 0, a: parts.length > 3 ? parts[3] : 1 };
  }
  function detectPageIsDark() {
    try {
      const candidates = [document.body, document.documentElement].filter(Boolean);
      for (const node of candidates) {
        const bg = getComputedStyle(node).backgroundColor;
        const c = parseRgb(bg);
        if (c && c.a > 0.5) {
          const luminance = (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255;
          return luminance < 0.5;
        }
      }
    } catch {
    }
    return prefersDarkOS();
  }
  function resolveTheme(mode, context) {
    if (mode === "light" || mode === "dark") return mode;
    return context === "page" ? detectPageIsDark() ? "dark" : "light" : prefersDarkOS() ? "dark" : "light";
  }
  async function initTheme(context) {
    try {
      let stored;
      try {
        const s = await import_webextension_polyfill3.default.storage.sync.get(STORAGE_KEY2);
        stored = s[STORAGE_KEY2];
      } catch {
      }
      if (!stored) {
        const l = await import_webextension_polyfill3.default.storage.local.get(STORAGE_KEY2);
        stored = l[STORAGE_KEY2];
      }
      if (stored === "light" || stored === "dark" || stored === "auto") currentMode = stored;
    } catch {
    }
    resolved = resolveTheme(currentMode, context);
    return resolved;
  }

  // src/popup/popup.ts
  async function refresh() {
    const res = await getSummary();
    const summary = res.data;
    if (!summary) return;
    const idSelect = document.getElementById("identity-select");
    idSelect.innerHTML = summary.identities.map((i) => `<option value="${i.keyId}" ${i.keyId === summary.defaultIdentityKeyId ? "selected" : ""}>${escapeHtml(i.label)}</option>`).join("");
    const keyidEl = document.getElementById("identity-keyid");
    const current2 = summary.identities.find((i) => i.keyId === idSelect.value) ?? summary.identities[0];
    keyidEl.textContent = current2 ? current2.keyId : "\u2014";
    const listEl = document.getElementById("contact-list");
    document.getElementById("contact-count").textContent = String(summary.contacts.length);
    listEl.innerHTML = summary.contacts.length ? summary.contacts.map((c) => `
        <div class="contact-row">
          <span class="cname"><span class="dot"></span>${escapeHtml(c.label)}</span>
          <span class="chost">${c.seenOnHost ? escapeHtml(c.seenOnHost) : ""}</span>
        </div>`).join("") : `<div class="empty">${t("popupContactsEmpty")}</div>`;
  }
  function escapeHtml(s) {
    const div = document.createElement("div");
    div.textContent = s;
    return div.innerHTML;
  }
  document.getElementById("identity-select").addEventListener("change", async (e) => {
    const keyId = e.target.value;
    await send({ type: "set-default-identity", keyId });
    await refresh();
  });
  document.getElementById("copy-key").addEventListener("click", async () => {
    const idSelect = document.getElementById("identity-select");
    const res = await send({ type: "export-identity-block", keyId: idSelect.value });
    if (res.ok && res.data) {
      await navigator.clipboard.writeText(res.data.block);
      const btn = document.getElementById("copy-key");
      const old = btn.textContent;
      btn.textContent = t("popupCopyKeyDone");
      setTimeout(() => btn.textContent = old, 1400);
    }
  });
  document.getElementById("new-identity").addEventListener("click", async () => {
    const overlay = document.getElementById("identity-modal-overlay");
    const input = document.getElementById("identity-modal-input");
    input.value = "";
    overlay.hidden = false;
    input.focus();
    const cleanup = () => {
      overlay.hidden = true;
    };
    const onCancel = () => {
      cleanup();
      okBtn.removeEventListener("click", onOk);
      cancelBtn.removeEventListener("click", onCancel);
    };
    const onOk = async () => {
      const label = input.value.trim() || t("promptNewIdentityDefault");
      cleanup();
      okBtn.removeEventListener("click", onOk);
      cancelBtn.removeEventListener("click", onCancel);
      await send({ type: "generate-identity", label });
      await refresh();
    };
    const okBtn = document.getElementById("identity-modal-ok");
    const cancelBtn = document.getElementById("identity-modal-cancel");
    okBtn.addEventListener("click", onOk);
    cancelBtn.addEventListener("click", onCancel);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") onOk();
      if (e.key === "Escape") onCancel();
    }, { once: true });
  });
  document.getElementById("download-key").addEventListener("click", async () => {
    const idSelect = document.getElementById("identity-select");
    const res = await send({ type: "export-identity-block", keyId: idSelect.value });
    if (!res.ok || !res.data) return;
    const blob = new Blob([res.data.block], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "qseal-public-key.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  });
  function pfBytesToB64(bytes) {
    let bin = "";
    const chunk = 32768;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }
  function pfReadFileBytes(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(new Uint8Array(reader.result));
      reader.onerror = () => reject(reader.error || new Error("read failed"));
      reader.readAsArrayBuffer(file);
    });
  }
  function pfDetectFmt(bytes) {
    if (bytes.length >= 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return "jpeg";
    if (bytes.length >= 8 && bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71 && bytes[4] === 13 && bytes[5] === 10 && bytes[6] === 26 && bytes[7] === 10) return "png";
    return null;
  }
  var PF_JPEG_META = /* @__PURE__ */ new Set([225, 237, 236, 254]);
  function pfStripJpeg(bytes) {
    const out = [255, 216];
    let removed = 0;
    let i = 2;
    while (i + 1 < bytes.length) {
      if (bytes[i] !== 255) {
        for (let j = i; j < bytes.length; j++) out.push(bytes[j]);
        return { bytes: Uint8Array.from(out), removed };
      }
      let markerPos = i + 1;
      while (bytes[markerPos] === 255) markerPos++;
      const marker = bytes[markerPos];
      i = markerPos + 1;
      if (marker === 216 || marker === 1 || marker >= 208 && marker <= 215) {
        out.push(255, marker);
        continue;
      }
      if (marker === 217) {
        out.push(255, marker);
        break;
      }
      if (marker === 218) {
        out.push(255, marker);
        for (let j = i; j < bytes.length; j++) out.push(bytes[j]);
        break;
      }
      if (i + 1 >= bytes.length) break;
      const len = bytes[i] << 8 | bytes[i + 1];
      const segEnd = i + len;
      if (PF_JPEG_META.has(marker)) {
        removed++;
      } else {
        out.push(255, marker);
        for (let j = i; j < segEnd && j < bytes.length; j++) out.push(bytes[j]);
      }
      i = segEnd;
    }
    return { bytes: Uint8Array.from(out), removed };
  }
  var PF_PNG_META = /* @__PURE__ */ new Set(["tEXt", "zTXt", "iTXt", "eXIf", "tIME"]);
  function pfStripPng(bytes) {
    const out = [];
    for (const b of bytes.subarray(0, 8)) out.push(b);
    let removed = 0;
    let i = 8;
    while (i + 8 <= bytes.length) {
      const len = bytes[i] << 24 | bytes[i + 1] << 16 | bytes[i + 2] << 8 | bytes[i + 3];
      const type = String.fromCharCode(bytes[i + 4], bytes[i + 5], bytes[i + 6], bytes[i + 7]);
      const chunkEnd = i + 8 + len + 4;
      if (chunkEnd > bytes.length) {
        for (let j = i; j < bytes.length; j++) out.push(bytes[j]);
        break;
      }
      if (PF_PNG_META.has(type)) {
        removed++;
      } else {
        for (let j = i; j < chunkEnd; j++) out.push(bytes[j]);
      }
      i = chunkEnd;
      if (type === "IEND") break;
    }
    return { bytes: Uint8Array.from(out), removed };
  }
  function pfStripMeta(bytes) {
    const fmt = pfDetectFmt(bytes);
    if (fmt === "jpeg") return { ...pfStripJpeg(bytes), supported: true };
    if (fmt === "png") return { ...pfStripPng(bytes), supported: true };
    return { bytes, removed: 0, supported: false };
  }
  function setupFilesPanel() {
    const openBtn = document.getElementById("open-files");
    const panel = document.getElementById("files-panel");
    if (!openBtn || !panel) return;
    const modeSelect = document.getElementById("pf-mode-select");
    const encBlock = document.getElementById("pf-encrypt-options");
    openBtn.addEventListener("click", async () => {
      const willShow = panel.hidden;
      panel.hidden = !willShow;
      if (willShow) {
        const res = await getSummary();
        const summary = res.data ?? { contacts: [] };
        const list = document.getElementById("pf-recipients");
        const empty = document.getElementById("pf-no-recipients");
        empty.style.display = summary.contacts.length ? "none" : "block";
        list.innerHTML = summary.contacts.map((c) => `
          <label class="recipient-item">
            <input type="checkbox" class="pf-recipient-cb" value="${c.keyId}" ${summary.contacts.length === 1 ? "checked" : ""} />
            <span>${escapeHtml(c.label)} \u2014 ${c.keyId}</span>
          </label>`).join("");
      }
    });
    modeSelect.addEventListener("change", () => {
      encBlock.style.display = modeSelect.value === "encrypt" ? "" : "none";
    });
    document.getElementById("pf-apply").addEventListener("click", async () => {
      const statusEl = document.getElementById("pf-status");
      statusEl.className = "status";
      statusEl.textContent = "";
      const fileInput = document.getElementById("pf-file-input");
      const file = fileInput.files && fileInput.files[0];
      if (!file) {
        statusEl.className = "status err";
        statusEl.textContent = t("filesPanelErrNoFile");
        return;
      }
      const mode = modeSelect.value;
      const recipientKeyIds = mode === "encrypt" ? Array.from(document.querySelectorAll(".pf-recipient-cb:checked")).map((cb) => cb.value) : [];
      if (mode === "encrypt" && recipientKeyIds.length === 0) {
        statusEl.className = "status err";
        statusEl.textContent = t("filesPanelErrNoRecipient");
        return;
      }
      statusEl.textContent = t("filesPanelProcessing");
      try {
        const originalBytes = await pfReadFileBytes(file);
        const stripOn = document.getElementById("pf-strip-meta").checked;
        const cleaned = stripOn ? pfStripMeta(originalBytes) : { bytes: originalBytes, removed: 0, supported: true };
        const envelope = { name: file.name, mime: file.type || "application/octet-stream", dataB64: pfBytesToB64(cleaned.bytes) };
        const plaintext = JSON.stringify(envelope);
        let result;
        if (mode === "sign") {
          result = await send({ type: "sign-plain", plaintext, stealthMode: false });
        } else {
          const alsoSign = document.getElementById("pf-also-sign").checked;
          result = await send({ type: "encrypt", plaintext, recipientKeyIds, sign: alsoSign });
        }
        if (!result.ok || !result.data) throw new Error(result.error || "?");
        const blob = new Blob([result.data.block], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${file.name}.qseal.txt`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1e4);
        statusEl.className = "status ok";
        statusEl.textContent = cleaned.supported ? t("filesPanelResultOk", { stripped: cleaned.removed }) : t("filesPanelResultOkNoMeta");
      } catch (e) {
        statusEl.className = "status err";
        statusEl.textContent = t("filesPanelErrGeneric", { error: e?.message ?? String(e) });
      }
    });
  }
  document.getElementById("import-btn").addEventListener("click", async () => {
    const textEl = document.getElementById("import-text");
    const statusEl = document.getElementById("import-status");
    statusEl.className = "status";
    statusEl.textContent = "";
    if (!textEl.value.trim()) return;
    const res = await send({ type: "import-public-block", text: textEl.value });
    if (res.ok) {
      statusEl.className = "status ok";
      statusEl.textContent = t("popupImportOk", { keyId: res.data.keyId });
      textEl.value = "";
      await refresh();
    } else {
      statusEl.className = "status err";
      statusEl.textContent = res.error || t("popupImportErr");
    }
  });
  document.getElementById("open-options").addEventListener("click", () => {
    import_webextension_polyfill4.default.runtime.openOptionsPage();
  });
  async function boot() {
    await initI18n();
    const resolvedTheme = await initTheme("extension");
    document.documentElement.dataset.theme = resolvedTheme;
    applyStaticI18n();
    setupFilesPanel();
    await refresh();
  }
  void boot();
})();
