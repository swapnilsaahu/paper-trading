import WebSocket from "ws";

const ws = new WebSocket("wss://stream.binance.com:9443/ws/bnbbtc@kline_1m");
type Kline = {
  t: number; // open time
  T: number; // close time
  s: string; // symbol
  i: string; // interval
  f: number; // first trade ID
  L: number; // last trade ID

  o: string; // open price
  c: string; // close price
  h: string; // high price
  l: string; // low price

  v: string; // base asset volume
  n: number; // number of trades
  x: boolean; // is closed candle?

  q: string; // quote asset volume
  V: string; // taker buy base volume
  Q: string; // taker buy quote volume
  B: string; // ignore
};

type KlineEvent = {
  e: "kline";
  E: number; // event time
  s: string; // symbol
  k: Kline;
};

const latestPrice: KlineEvent[] = [];
const prices = new Map<string, KlineEvent>();
ws.on("error", console.error);

ws.on("open", function open() {});

ws.on("message", function message(data) {
  const parsed = JSON.parse(data.toString());
  console.log(parsed);
  latestPrice.push(parsed);
  prices.set(parsed.s, parsed);
});

export function getLatestPrice(symbol: string) {
  return prices.get(symbol);
}

// {
//   e: 'kline',
//   E: 1780203240008,
//   s: 'BNBBTC',
//   k: {
//     t: 1780203180000,
//     T: 1780203239999,
//     s: 'BNBBTC',
//     i: '1m',
//     f: 285813717,
//     L: 285813727,
//     o: '0.00986800',
//     c: '0.00986500',
//     h: '0.00986800',
//     l: '0.00986500',
//     v: '6.43900000',
//     n: 11,
//     x: true,
//     q: '0.06353001',
//     V: '2.42400000',
//     Q: '0.02392002',
//     B: '0'
//   }
// }
