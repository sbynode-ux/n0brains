/* Russian — /proof page. Keys are the English source string. Numbers, %, dates,
   grades, tickers, endpoints and signal_type tokens stay literal. Win-rate /
   "proven" / methodology / calibration-withheld / disclaimer lines are
   translated literally at exact claim strength — flagged for human review. */
export const ru: Record<string, string> = {
  // ── head ──
  "proof": "доказательство",
  "n0brains live forward-return proof — every signal type measured against real post-signal price action, with win rate, excess vs BTC, and confidence intervals. The exact gate we use to flag signals. Not advice.":
    "Живое доказательство форвардной доходности n0brains — каждый тип сигнала измеряется по реальному движению цены после сигнала, с долей прибыльных, превышением над BTC и доверительными интервалами. Тот самый фильтр, которым мы помечаем сигналы. Не совет.",

  // ── hero ──
  "live audit · refreshed every 60s": "живой аудит · обновляется каждые 60s",
  "EVERY CALL.": "КАЖДЫЙ ПРОГНОЗ.",
  "ON THE RECORD.": "ПОД ЗАПИСЬ.",
  "No curated backtests. No survivor bias. Every directional signal is measured against real post-signal prices and posted here live — wins, losses, and the types we demote. This page renders the":
    "Без отобранных бэктестов. Без ошибки выжившего. Каждый направленный сигнал измеряется по реальным ценам после сигнала и публикуется здесь в реальном времени — победы, проигрыши и типы, которые мы понижаем. Эта страница отображает тот самый",
  "exact": "точный",
  "gate the pipeline uses to flag": "фильтр, который конвейер использует, чтобы пометить",
  ", so it can never claim edge the product doesn't actually act on.":
    ", поэтому она никогда не сможет заявить преимущество, на котором продукт на самом деле не действует.",
  "passes the 30-day test · live": "проходит 30-дневный тест · сейчас",
  "measuring…": "измеряем…",
  "win rate · 24h forward return": "доля прибыльных · форвардная доходность за 24h",

  // ── stat band ──
  "signal types pass our test": "типов сигналов проходят наш тест",
  "signals measured · 30d": "измеренные сигналы · 30d",
  "best win rate among passing types": "лучшая доля прибыльных среди прошедших",
  "horizon each type is tested at · real HL prices": "горизонт проверки каждого типа · реальные цены HL",
  "loading results…": "загрузка результатов…",

  // ── the gate ──
  "The gate": "Фильтр",
  "Every signal type is forced through the same three checks, per direction, regime-aware. Pass all three → the API flags it. Fail any → it stays published here as":
    "Каждый тип сигнала проходит одни и те же три проверки, по направлению и с учётом режима. Прошёл все три → API помечает его. Провалил любую → он остаётся опубликованным здесь как",
  "intel only": "только информация",
  ". No type is grandfathered in.": ". Ни один тип не получает поблажек за старшинство.",
  "candidates": "кандидаты",
  "loading…": "загрузка…",
  "forward-return gate": "фильтр форвардной доходности",
  "n ≥ 30 measured signals": "n ≥ 30 измеренных сигналов",
  "beats BTC + profitable, per (type, direction)": "превосходит BTC + прибыльно, по (тип, направление)",
  "regime-aware — gated on the regime that holds": "с учётом режима — фильтруется по действующему режиму",
  "expected move > round-trip cost": "ожидаемое движение > стоимость полного оборота",
  "pass at 7–30d": "проходят на 7–30д",
  "passes 7–30d": "проходит 7–30д",
  "passes at 7–30 days · live": "проходит на 7–30 днях · сейчас",
  "passes at swing horizons (7–30d) — feeds the labeled swing outlook, never the intraday trade gate": "проходит на свинг-горизонтах (7–30д) — питает помеченный свинг-прогноз, но не внутридневной фильтр сделок",
  "passes": "проходит",
  "intel only — stays public": "только информация — остаётся публичной",

  // ── full audit ──
  "The full audit — failures included": "Полный аудит — включая провалы",
  "Types that don't clear the bar stay on the board as": "Типы, которые не проходят планку, остаются на доске как",
  ". Public demotion is the feature: when edge decays, this board says so before our marketing does.":
    ". Публичное понижение — это и есть функция: когда преимущество угасает, эта доска говорит об этом раньше нашего маркетинга.",

  // ── methodology ──
  "methodology": "методология",
  "Every directional signal is measured against real post-signal price action — Hyperliquid 1-hour candles — at the horizon each type is tested at (1h, 4h or 24h) over a rolling 30-day window. For each signal type we publish the win rate, the mean return of the trade itself, the mean":
    "Каждый направленный сигнал измеряется по реальному движению цены после сигнала — часовые свечи Hyperliquid — на горизонте, на котором проверяется каждый тип (1h, 4h или 24h), на скользящем окне в 30 дней. Для каждого типа сигнала мы публикуем долю прибыльных, среднюю доходность самой сделки и среднее",
  "excess vs BTC over the same window": "превышение над BTC за то же окно",
  ", and 95% confidence intervals. A type is marked": ", и 95% доверительные интервалы. Тип помечается как",
  "only when it clears 30+ measured signals AND both beats BTC AND is profitable on its own — judged":
    "прошедший только когда он преодолевает 30+ измеренных сигналов И одновременно превосходит BTC И прибылен сам по себе — оценка ведётся",
  "per (type, direction) and regime": "по (тип, направление) и режиму",
  ", not on the pooled blend. (So a type can pass here while its":
    ", а не по объединённой смеси. (Так что тип может пройти здесь, пока его",
  "pooled": "объединённый",
  "excess-return CI, shown in the table, still dips below zero — the pool mixes a winning direction with a losing one; the gate scores them separately.) Beating BTC alone isn't enough — a type that only looks good by being short in a downtrend, while still losing money, does not qualify. The live":
    "ДИ избыточной доходности, показанный в таблице, всё ещё опускается ниже нуля — пул смешивает выигрышное направление с проигрышным; фильтр оценивает их по отдельности.) Одного превосходства над BTC недостаточно — тип, который выглядит хорошо только потому, что стоит в шорте на нисходящем тренде, при этом продолжая терять деньги, не проходит. Живой",
  "gate applies this same per-(type, direction), regime-aware test, and additionally downgrades any call whose expected move is too small to clear round-trip trading cost (fees + slippage) — a move you can't profit from after costs isn't a trade.":
    "фильтр применяет ту же проверку по (тип, направление) с учётом режима и дополнительно понижает любой прогноз, ожидаемое движение которого слишком мало, чтобы покрыть стоимость полного оборота сделки (комиссии + проскальзывание) — движение, на котором нельзя заработать после издержек, это не сделка.",

  // ── edge accumulation ──
  "Edge accumulation": "Накопление преимущества",
  "Does the per-signal edge above actually compound, or is it a few lucky outliers? Below is an illustrative account starting at index 100 that takes":
    "Действительно ли преимущество на сигнал выше складывается, или это несколько удачных выбросов? Ниже — иллюстративный счёт, начинающийся с индекса 100, который берёт",
  "every signal of a passing type": "каждый сигнал прошедшего типа",
  ", one at a time, risking": ", по одному за раз, рискуя",
  "of equity per signal and compounding the realized 24h return — in fire-time order. Fixed fractional size, no leverage, no stacking.":
    "капитала на сигнал и наращивая сложным процентом реализованную доходность за 24h — в порядке срабатывания. Фиксированный дробный размер, без плеча, без наложения позиций.",
  "Illustrative of edge accumulation on measured returns, not a live-traded or guaranteed account.":
    "Иллюстрация накопления преимущества на измеренных доходностях, а не реально торгуемый или гарантированный счёт.",

  // ── grade performance: published only once proven (calibration withheld) ──
  "Every check is logged before the outcome": "Каждая проверка записывается до исхода",
  "Every": "Каждый вердикт по",
  "pre-trade check": "предторговой проверке",
  "is logged the moment it is made and compared with real prices at the end of its horizon. A check lists the conditions for and against a trade; it gives no letter and no verdict. How checks turned out will be published here only after that measure clears our weekly verification on consecutive weeks.":
    "записывается в момент выполнения и сравнивается с реальными ценами в конце горизонта. Проверка перечисляет условия за и против сделки; буквенной оценки и вердикта она не даёт. Итоги проверок появятся здесь только после того, как этот показатель пройдёт нашу еженедельную проверку несколько недель подряд.",
  "Until then we make no claim about how checks perform.":
    "До тех пор мы ничего не заявляем о результативности проверок.",

  // ── legal ──
  "A type is shown as": "Тип показывается как",
  "passing the 30-day test": "прошедший 30-дневный тест",
  "only when its live post-signal price record clears 30+ measured signals AND both beats BTC and is profitable on its own — evaluated per (type, direction) and regime, at a 95% confidence interval above zero. These are the types we flag":
    "только когда его живой ценовой рекорд после сигнала преодолевает 30+ измеренных сигналов И одновременно превосходит BTC и прибылен сам по себе — оценивается по (тип, направление) и режиму, с 95% доверительным интервалом выше нуля. Это те типы, которые мы помечаем как",
  "in the API. Measured on real prices for informational purposes only — not financial advice, and past performance does not guarantee future results. See":
    "в API. Измеряется на реальных ценах исключительно в информационных целях — не является финансовым советом, и прошлые результаты не гарантируют будущих. См.",

  // ── cta ──
  "These numbers update whether they flatter us or not.": "Эти цифры обновляются, льстят они нам или нет.",
  "Send the measured signals straight to your agent — REST, WebSocket, Webhook, MCP, or x402.":
    "Направьте измеренные сигналы прямо вашему агенту — REST, WebSocket, Webhook, MCP или x402.",
  "Start Free →": "Начать бесплатно →",
  "API Docs ↗": "Документация API ↗",

  // ── client-JS strings ──
  "0 types currently clear the bar. The gate is real — when edge decays, this page says so first.":
    "Прямо сейчас планку проходят 0 типов. Фильтр реальный — когда преимущество угасает, эта страница говорит об этом первой.",
  "win rate · n=": "доля прибыльных · n=",
  "avg return": "средняя доходность",
  "excess vs BTC": "превышение над BTC",
  "95% CI low": "95% ДИ ниж.",
  "no type currently clears the gate": "сейчас ни один тип не проходит фильтр",
  "none right now": "сейчас нет",
  "coin-flip line": "линия орла или решки",
  "proof unavailable": "доказательство недоступно",
  "fetch failed": "ошибка загрузки",
  "signal type passes our test": "тип сигнала проходит наш тест",
  "signal types pass our test": "типов сигналов проходят наш тест",
  "type": "тип",
  "signals": "сигналы",
  "win rate": "доля прибыльных",
  "excess CI low": "превыш. ДИ ниж.",
  "mean return of the trade itself": "средняя доходность самой сделки",
  "mean return minus BTC over the same window": "средняя доходность за вычетом BTC за то же окно",
  "95% confidence lower bound on excess return — the conservative edge":
    "нижняя 95% доверительная граница избыточной доходности — консервативное преимущество",
  "Last updated": "Обновлено",
  "equity curve unavailable": "кривая капитала недоступна",
  "All passing types (combined)": "Все прошедшие типы (совокупно)",
  "Lines": "Линии",
  "signals of passing types over": "сигналов прошедших типов за",
  "days": "дней",
  "index": "индекс",
  "per signal": "на сигнал",
  "illustrative, not a live account": "иллюстративно, не реальный счёт",
};
