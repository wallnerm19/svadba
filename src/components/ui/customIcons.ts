import { createLucideIcon } from 'lucide-react';

/** Vlastné ikony v štýle Lucide (24×24, ťah currentColor) pre body harmonogramu, ktoré Lucide nemá. */

/** Ženích s motýlikom a nevesta so závojom. */
export const BrideGroom = createLucideIcon('bride-groom', [
  ['circle', { cx: '7', cy: '5', r: '2.5', key: 'g-head' }],
  ['path', { d: 'M3 21v-6a4 4 0 0 1 8 0v6', key: 'g-body' }],
  ['path', { d: 'M5.6 12.4v1.6l1.4-.8zM8.4 12.4v1.6L7 13.2z', key: 'g-bow' }],
  ['circle', { cx: '17', cy: '5', r: '2.5', key: 'b-head' }],
  ['path', { d: 'M19.4 4.3c1.6 1.6 2.4 4.2 2.4 7.2', key: 'b-veil' }],
  ['path', { d: 'M15.5 10h3l-.5 3 3.5 8h-9l3.5-8z', key: 'b-dress' }],
]);

/** Rozbitý tanier a metla. */
export const PlateBroom = createLucideIcon('plate-broom', [
  ['path', { d: 'M6.5 13a4.2 4.2 0 0 0 0 8.4l.8-1.6-1.2-1.4 1-1.6-1-1.6z', key: 'plate-l' }],
  ['path', { d: 'M8.8 13.6a4.2 4.2 0 0 1 0 7.2l-.6-1.4 1-1.3-1.1-1.5 1-1.4z', key: 'plate-r' }],
  ['path', { d: 'M21 3l-6.5 6.5', key: 'handle' }],
  ['path', { d: 'M13 8l3 3-1.5 4.5L8.5 9.5z', key: 'bristles' }],
  ['path', { d: 'M11 12.5l1.5 1.5M12.8 10.7l1.5 1.5', key: 'bristle-lines' }],
  ['path', { d: 'M14 20.5l1.3-1.2.6 1.6z', key: 'shard-1' }],
  ['path', { d: 'M18 18l1.5.8-1.2 1.1z', key: 'shard-2' }],
]);

/** Horiaca sviečka na svietniku. */
export const Candle = createLucideIcon('candle', [
  ['path', { d: 'M12 2c1.5 1.8 2 3 2 4a2 2 0 0 1-4 0c0-1 .5-2.2 2-4z', key: 'flame' }],
  ['path', { d: 'M12 8v2', key: 'wick' }],
  ['rect', { x: '8.5', y: '10', width: '7', height: '9', rx: '1', key: 'body' }],
  ['path', { d: 'M15.5 12.5h-2v2a1 1 0 0 1-2 0v-2', key: 'drip' }],
  ['path', { d: 'M5.5 19h13l-1.5 2.5h-10z', key: 'holder' }],
]);

/** Tancujúci pár so spojenými rukami a srdiečkom. */
export const FirstDance = createLucideIcon('first-dance', [
  ['circle', { cx: '7', cy: '5', r: '2.5', key: 'g-head' }],
  ['path', { d: 'M3 21v-6a4 4 0 0 1 8 0v6', key: 'g-body' }],
  ['circle', { cx: '17', cy: '5', r: '2.5', key: 'b-head' }],
  ['path', { d: 'M15.5 10h3l-.5 3 4 7.5c-3 1-7 1-10 0l3.5-7.5z', key: 'b-dress' }],
  ['path', { d: 'M10 12.5l2-3.5 3.6 1.5', key: 'hands' }],
  ['path', { d: 'M10.4 2.8a.9.9 0 0 1 1.6-.4.9.9 0 0 1 1.6.4c0 1-1.6 2-1.6 2s-1.6-1-1.6-2z', key: 'heart' }],
]);
