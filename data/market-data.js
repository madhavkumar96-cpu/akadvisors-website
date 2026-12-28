/*
  AK Advisors: market data
  ------------------------------------------------------------------
  This is the only file to edit when rates or news change.
  Every figure has a date and a source. Update `asOf` whenever you edit.
  Rates were checked on 28 Dec 2026. Re-check official pages before each update.
*/
window.AK_DATA = {
  asOf: "28 December 2026",
  asOfISO: "2026-12-28",      // date the figures were last checked against sources (YYYY-MM-DD)
  reviewEveryDays: 14,        // after this many days the site shows an "may be out of date" note

  /* ---------- RBI policy rates (rbi.org.in "Current Rates") ---------- */
  rbi: {
    effective: "4 December 2026",
    source: { label: "Reserve Bank of India", url: "https://www.rbi.org.in/" },
    policySource: { label: "RBI decision, 4 December", url: "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64116" },
    rangeSource: { label: "RBI weekly figures, 25 December", url: "https://rbi.org.in/scripts/WSSView.aspx?Id=28927" },
    stance: "Calibrated tightening",
    nextMpc: "3–5 February 2027",
    rates: [
      { name: "Policy repo rate", value: 6.00, note: "Raised 50 bps on 4 Dec 2026" },
      { name: "Standing deposit facility", value: 5.75 },
      { name: "Marginal standing facility", value: 6.25 },
      { name: "Bank rate", value: 6.25 },
      { name: "Cash reserve ratio", value: 3.00 },
      { name: "Statutory liquidity ratio", value: 18.00 }
    ],
    /* RBI Weekly Statistical Supplement of 25 Dec 2026, week ended 18 Dec, also checked against Current Rates. */
    rangeDate: "18 December 2026",
    marketRanges: [
      { name: "Savings deposit rate", low: 2.50, high: 2.50, kind: "save" },
      { name: "Term deposit rate, over 1 year", low: 6.00, high: 7.15, kind: "save" },
      { name: "MCLR, overnight", low: 7.95, high: 8.20, kind: "borrow" },
      { name: "Base rate", low: 8.40, high: 10.20, kind: "borrow" }
    ]
  },

  /* ---------- Repo rate history (RBI MPC decisions) ---------- */
  repoSource: { label: "RBI historical policy rates, Table 40", url: "https://rbi.org.in/Scripts/PublicationsView.aspx?id=23865" },
  repoHistory: [
    ["2016-01-01", 6.75], ["2016-04-05", 6.50], ["2016-10-04", 6.25], ["2017-08-02", 6.00],
    ["2018-06-06", 6.25], ["2018-08-01", 6.50], ["2019-02-07", 6.25], ["2019-04-04", 6.00],
    ["2019-06-06", 5.75], ["2019-08-07", 5.40], ["2019-10-04", 5.15], ["2020-03-27", 4.40],
    ["2020-05-22", 4.00], ["2022-05-04", 4.40], ["2022-06-08", 4.90], ["2022-08-05", 5.40],
    ["2022-09-30", 5.90], ["2022-12-07", 6.25], ["2023-02-08", 6.50], ["2025-02-07", 6.25],
    ["2025-04-09", 6.00], ["2025-06-06", 5.50], ["2025-12-05", 5.25], ["2026-10-07", 5.50],
    ["2026-12-04", 6.00]
  ],

  /* ---------- SBI MCLR (sbi.bank.in, MCLR + MCLR historical data) ---------- */
  sbi: {
    source: { label: "State Bank of India: MCLR", url: "https://sbi.bank.in/web/interest-rates/interest-rates/mclr" },
    lendingSource: { label: "SBI interest rates", url: "https://sbi.bank.in/en/web/interest-rates" },
    pricingReport: { label: "15 December rate changes in Mint", url: "https://www.livemint.com/money/personal-finance/sbi-lending-rates-rise-by-50-bps-check-revised-eblr-rllr-and-mclr-rates-and-their-impact-on-loan-emis-11797415052301.html?openSearch=true" },
    historySource: { label: "SBI MCLR historical data", url: "https://sbi.bank.in/web/interest-rates/interest-rates/mclr-historical-data" },
    eblr: { value: "8.65% + CRP + BSP", effective: "15 December 2026", previous: "8.15% + CRP + BSP",
            source: { label: "SBI: EBLR historical data", url: "https://sbi.bank.in/web/interest-rates/eblr-historical-data" } },
    rllr: { value: "8.25% + CRP", effective: "15 December 2026", previous: "7.75% + CRP" },
    current: { effective: "15 December 2026 (raised 10–15 bps across tenors)",
      tenors: [["Overnight", 8.00], ["1 month", 8.00], ["3 months", 8.50], ["6 months", 8.85],
               ["1 year", 8.95], ["2 years", 9.00], ["3 years", 9.05]] },
    /* columns: date, ON, 1M, 3M, 6M, 1Y, 2Y, 3Y. Chronological order */
    columns: ["Overnight", "1 month", "3 months", "6 months", "1 year", "2 years", "3 years"],
    history: [
      ["2016-04-01",8.95,9.05,9.10,9.15,9.20,9.30,9.35],["2016-05-01",8.90,9.00,9.05,9.10,9.15,9.25,9.30],
      ["2016-07-01",8.90,9.00,9.05,9.10,9.15,9.25,9.30],["2016-08-01",8.85,8.95,9.00,9.05,9.10,9.20,9.25],
      ["2016-10-01",8.80,8.90,8.95,9.00,9.05,9.15,9.20],["2016-11-01",8.65,8.75,8.80,8.85,8.90,9.00,9.05],
      ["2017-01-01",7.75,7.85,7.90,7.95,8.00,8.10,8.15],["2017-11-01",7.70,7.80,7.85,7.90,7.95,8.05,8.10],
      ["2018-03-01",7.80,7.80,7.85,8.00,8.15,8.25,8.35],["2018-06-01",7.90,7.90,7.95,8.10,8.25,8.35,8.45],
      ["2018-09-01",8.10,8.10,8.15,8.30,8.45,8.55,8.65],["2018-10-01",8.15,8.15,8.20,8.35,8.50,8.60,8.70],
      ["2018-12-10",8.20,8.20,8.25,8.40,8.55,8.65,8.75],["2019-04-10",8.15,8.15,8.20,8.35,8.50,8.60,8.70],
      ["2019-05-10",8.10,8.10,8.15,8.30,8.45,8.55,8.65],["2019-07-10",8.05,8.05,8.10,8.25,8.40,8.50,8.60],
      ["2019-08-10",7.90,7.90,7.95,8.10,8.25,8.35,8.45],["2019-09-10",7.80,7.80,7.85,8.00,8.15,8.25,8.35],
      ["2019-10-10",7.70,7.70,7.75,7.90,8.05,8.15,8.25],["2019-11-10",7.65,7.65,7.70,7.85,8.00,8.10,8.20],
      ["2019-12-10",7.65,7.65,7.70,7.85,7.90,8.10,8.20],["2020-02-10",7.60,7.60,7.65,7.80,7.85,8.05,8.15],
      ["2020-03-10",7.45,7.45,7.50,7.70,7.75,7.95,8.05],["2020-04-10",7.10,7.10,7.15,7.35,7.40,7.60,7.70],
      ["2020-05-10",6.95,6.95,7.00,7.20,7.25,7.45,7.55],["2020-06-10",6.70,6.70,6.75,6.95,7.00,7.20,7.30],
      ["2020-07-10",6.65,6.65,6.65,6.95,7.00,7.20,7.30],["2022-04-15",6.75,6.75,6.75,7.05,7.10,7.30,7.40],
      ["2022-05-15",6.85,6.85,6.85,7.15,7.20,7.40,7.50],["2022-06-15",7.05,7.05,7.05,7.35,7.40,7.60,7.70],
      ["2022-07-15",7.15,7.15,7.15,7.45,7.50,7.70,7.80],["2022-08-15",7.35,7.35,7.35,7.65,7.70,7.90,8.00],
      ["2022-10-15",7.60,7.60,7.60,7.90,7.95,8.15,8.25],["2022-11-15",7.60,7.75,7.75,8.05,8.05,8.25,8.35],
      ["2022-12-15",7.85,8.00,8.00,8.30,8.30,8.50,8.60],["2023-01-15",7.85,8.00,8.00,8.30,8.40,8.50,8.60],
      ["2023-02-15",7.95,8.10,8.10,8.40,8.50,8.60,8.70],["2023-07-15",8.00,8.15,8.15,8.45,8.55,8.65,8.75],
      ["2023-12-15",8.00,8.20,8.20,8.55,8.65,8.75,8.85],["2024-06-15",8.10,8.30,8.30,8.65,8.75,8.85,8.95],
      ["2024-07-15",8.10,8.35,8.40,8.75,8.85,8.95,9.00],["2024-08-15",8.20,8.45,8.50,8.85,8.95,9.05,9.10],
      ["2024-10-15",8.20,8.20,8.50,8.85,8.95,9.05,9.10],["2024-11-15",8.20,8.20,8.55,8.90,9.00,9.05,9.10],
      ["2025-07-15",7.95,7.95,8.35,8.70,8.80,8.85,8.90],["2025-08-15",7.90,7.90,8.30,8.65,8.75,8.80,8.85],
      ["2025-12-15",7.85,7.85,8.25,8.60,8.70,8.75,8.80],["2026-10-15",7.85,7.85,8.40,8.75,8.85,8.90,8.95],
      ["2026-11-15",7.85,7.85,8.40,8.75,8.85,8.90,8.95],
      ["2026-12-15",8.00,8.00,8.50,8.85,8.95,9.00,9.05]
    ]
  },

  /* ---------- India vs world ---------- */
  global: {
    policyRates: {
      asOf: "Policy rates as of 28 December 2026. The US figure is the upper end of the target range.",
      sources: [
        { label: "RBI, 4 Dec", url: "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64116" },
        { label: "Federal Reserve, 9 Dec", url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm" },
        { label: "Bank of England, 17 Dec", url: "https://www.bankofengland.co.uk/monetary-policy-summary-and-minutes/2026/december-2026" },
        { label: "ECB, 17 Dec", url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html" },
        { label: "Bank of Japan, 18 Dec", url: "https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf" }
      ],
      rows: [
        { country: "India", bank: "RBI repo rate", value: 6.00, highlight: true },
        { country: "United Kingdom", bank: "Bank Rate", value: 4.00 },
        { country: "United States", bank: "Fed funds target (4.00–4.25%)", value: 4.25 },
        { country: "Euro area", bank: "ECB main refinancing rate (from 23 Dec)", value: 2.90 },
        { country: "Japan", bank: "BoJ overnight call rate target (from 21 Dec)", value: 1.50 }
      ]
    },
    /* World Bank World Development Indicators: latest available year per country */
    savingsVsCredit: {
      sources: [{ label: "Gross domestic savings", url: "https://data.worldbank.org/indicator/NY.GDS.TOTL.ZS" }, { label: "Domestic credit to the private sector", url: "https://data.worldbank.org/indicator/FS.AST.PRVT.GD.ZS" }],
      release: "16 December 2026",
      rows: [
        { country: "India", savings: 32.3, sYear: 2025, credit: 44.0, cYear: 2025, highlight: true },
        { country: "China", savings: 43.1, sYear: 2025, credit: 194.3, cYear: 2024 },
        { country: "Vietnam", savings: 37.4, sYear: 2025, credit: 125.0, cYear: 2022 },
        { country: "Indonesia", savings: 37.2, sYear: 2025, credit: 36.3, cYear: 2025 },
        { country: "South Korea", savings: 34.4, sYear: 2025, credit: 159.9, cYear: 2024 },
        { country: "Japan", savings: 26.8, sYear: 2024, credit: 188.7, cYear: 2025 },
        { country: "Germany", savings: 23.6, sYear: 2025, credit: 76.6, cYear: 2023 },
        { country: "United States", savings: 18.5, sYear: 2024, credit: 201.3, cYear: 2025 },
        { country: "United Kingdom", savings: 18.4, sYear: 2025, credit: 111.8, cYear: 2024 },
        { country: "Brazil", savings: 17.4, sYear: 2025, credit: 75.1, cYear: 2025 },
        { country: "South Africa", savings: 15.1, sYear: 2025, credit: 85.4, cYear: 2024 },
        { country: "World", savings: 26.8, sYear: 2024, credit: 140.1, cYear: 2024, world: true }
      ]
    }
  },

  /* ---------- News: newest first. Keep each summary factual and short ---------- */
  news: [
    { date: "2026-12-20", tag: "Bank rates",
      title: "South Indian Bank raises its one-year MCLR to 9.60%",
      summary: "The one-year rate rose by 5 basis points from 9.55% on 20 December. The bank set its overnight MCLR at 8.30%, one month at 8.65%, three months at 9.35% and six months at 9.40%.",
      source: "South Indian Bank filing with NSE, 18 December", url: "https://archives.nseindia.com/corporate/SOUTHBANK_18122026150124_SD_MCL_18122026.pdf" },
    { date: "2026-12-18", tag: "Global",
      title: "Bank of Japan raises its overnight rate target to around 1.50%",
      summary: "The Bank of Japan voted 7–2 on 18 December to raise its target for the uncollateralised overnight call rate from around 1.25% to around 1.50%. The new target took effect on 21 December.",
      source: "Bank of Japan", url: "https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf" },
    { date: "2026-12-17", tag: "Global",
      title: "ECB raises rates by 25 bps and the Bank of England holds at 4%",
      summary: "The ECB raised its deposit rate to 2.75% and its main refinancing rate to 2.90% from 23 December. The Bank of England voted 5–4 to hold at 4%. Four members preferred 4.25%. The US Federal Reserve raised its target range to 4.00–4.25% on 9 December.",
      source: "European Central Bank", url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html" },
    { date: "2026-12-15", tag: "Bank rates",
      title: "SBI raises EBLR by 50 bps and MCLR by up to 15 bps",
      summary: "From 15 December, SBI's EBLR is 8.65% + CRP + BSP (from 8.15%) and its RLLR 8.25% + CRP (from 7.75%). The one-year MCLR rises to 8.95% from 8.85%, and the overnight MCLR to 8.00% from 7.85%.",
      source: "State Bank of India", url: "https://sbi.bank.in/web/interest-rates/interest-rates/mclr" },
    { date: "2026-12-08", tag: "Bank rates",
      title: "PNB, Canara Bank and HDFC Bank pass on the repo rate rise",
      summary: "On 5 December, PNB raised its repo-linked lending rate from 8.35% to 8.85% and Canara Bank raised its EBLR from 8.25% to 8.75%. HDFC Bank raised its base rate to 8.75% on 7 December.",
      source: "PSU Connect", url: "https://www.psuconnect.in/bank-news/six-banks-including-hdfc-and-pnb-hike-lending-rates-after-rbi-raises-repo-rate-to-6-percent/69078" },
    { date: "2026-12-08", tag: "Credit markets",
      title: "Government borrowing cost rises after the rate hike",
      summary: "The government raised ₹36,000 crore through 15-year and 50-year bonds at a weighted average cost of 7.67%, up from 7.46%. Banking system liquidity was in surplus at about ₹1.4 lakh crore, but advance tax outflows are expected to tighten it.",
      source: "ANI via Indian Economic Observer", url: "https://www.indianeconomicobserver.com/news/indian-10-year-bond-yield-seen-trading-at-720-740-as-global-cues-weigh-report20261208081923/" },
    { date: "2026-12-04", tag: "Policy",
      title: "RBI raises repo rate by 50 bps to 6.00%, its second rise in two meetings",
      summary: "The MPC voted 5–1 for the increase (one member preferred 25 bps) and kept its calibrated tightening stance. SDF is now 5.75%; MSF and Bank Rate 6.25%. The RBI projects 2026-27 CPI inflation at 5.3% and GDP growth at 7.5%. The next meeting is on 3–5 February 2027.",
      source: "Reserve Bank of India", url: "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64116" },
    { date: "2026-12-04", tag: "Bank rates",
      title: "Public sector banks raise repo-linked lending rates by 50 bps",
      summary: "Bank of Baroda raised its repo-linked rate to 8.65%, Indian Bank to 8.70% and Indian Overseas Bank to 8.85% from 5 December. Bank of India announced an immediate increase to 8.85%.",
      source: "Press Trust of India, via Siasat", url: "https://www.siasat.com/many-banks-raise-lending-rates-after-rbis-50-bps-hike-3593615/" },
    { date: "2026-12-04", tag: "Credit markets",
      title: "RBI opens a single route for foreign investment in corporate bonds",
      summary: "The RBI announced a Single Access Route for new foreign portfolio investment in corporate debt, excluding money market instruments. It removes the investment ceiling, issue-wise limit and minimum remaining maturity for eligible investments. The RBI also proposed allowing banks to issue general-purpose bonds.",
      source: "Reserve Bank of India", url: "https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64118" },
    { date: "2026-12-04", tag: "Credit markets",
      title: "Long-dated bond yields rise after the hike, state bond spreads widen",
      summary: "The 15-year government bond yield was 7.50% and the 40-year 7.82%, up 20–25 bps over the month. State bond spreads widened to 75–85 bps from about 65 bps. Market participants quoted expect the repo rate to peak around 6.25%.",
      source: "AirNews.in", url: "https://www.airnews.in/articles/a9ff64d87f-rbi-rate-hike-pushes-india-long-bond-yields-to-7-82-spreads-widen?feed=stocks" },
    { date: "2026-12-03", tag: "Bank rates",
      title: "Indian Bank lifts one-month MCLR ahead of the policy",
      summary: "From 3 December, Indian Bank raised its one-month MCLR from 8.30% to 8.35%. Overnight stayed at 8.00%, three months at 8.60%, six months at 8.85% and one year at 8.95%.",
      source: "Equitybulls", url: "https://www.equitybulls.com/news/379966/indian-bank-revises-mclr-tblr-effective-december-3" },
    { date: "2026-11-23", tag: "Credit markets",
      title: "Companies tap bond market ahead of a possible further rate rise",
      summary: "By 23 November, companies had raised nearly ₹90,000 crore through private bond placements that month. AAA corporate bond yields had fallen by about 20–30 basis points.",
      source: "Reuters, via Lapaas Voice", url: "https://lapaasvoice.com/indian-companies-rush-to-raise-2-7-billion-through-bonds-ahead-of-expected-rbi-rate-hike" },
    { date: "2026-11-22", tag: "Credit markets",
      title: "Financing flows to the commercial sector rise sharply in H1 FY2026-27",
      summary: "RBI data put total resource flows to the commercial sector at ₹25.29 lakh crore in April–September 2026, against ₹16.26 lakh crore a year earlier.",
      source: "RBI Bulletin", url: "https://rbi.org.in/Scripts/BS_ViewBulletin.aspx?Id=24516" },
    { date: "2026-11-20", tag: "Bank rates",
      title: "South Indian Bank raises MCLR by 5 bps",
      summary: "From 20 November, the bank’s MCLR ranged from 8.25% overnight to 9.55% for one year. The bank revised these rates again on 20 December.",
      source: "Reuters, via TradingView", url: "https://www.tradingview.com/news/reuters.com,2026:newsml_FWN46Z04T:0-south-indian-bank-revises-one-year-mclr-to-9-55-effective-nov-20/" },
    { date: "2026-11-15", tag: "Bank rates",
      title: "SBI leaves MCLR unchanged in November review",
      summary: "SBI's one-year MCLR stays at 8.85% after October's 15 bps increase.",
      source: "State Bank of India historical rates", url: "https://sbi.bank.in/web/interest-rates/interest-rates/mclr-historical-data" },
    { date: "2026-11-12", tag: "Bank rates",
      title: "Bank of Baroda raises MCLR by up to 20 bps",
      summary: "Three- and six-month MCLRs move to 8.50% and 8.70%. The overnight rate is unchanged at 7.85%.",
      source: "Bank of Baroda", url: "https://bankofbaroda.bank.in/interest-rate-and-service-charges/retail-loans-interest-rates/mclr-historical-data" },
    { date: "2026-11-07", tag: "Bank rates",
      title: "HDFC Bank raises MCLR across tenors",
      summary: "Increases of 5–15 bps, with the one-year MCLR reported at 8.45%. Several other banks raised rates in November.",
      source: "Zee Business", url: "https://www.zeebiz.com/hindi/banking/bank-loan-interest-rates-november-2026-hdfc-bank-pnb-and-4-others-hike-mclr-268654" },
    { date: "2026-10-15", tag: "Bank rates",
      title: "SBI raises selected MCLRs by 15 bps and EBLR by 25 bps",
      summary: "SBI raised its one-year MCLR to 8.85% and its EBLR to 8.15% plus CRP and BSP on 15 October. Overnight and one-month MCLR stayed at 7.85%.",
      source: "State Bank of India", url: "https://sbi.bank.in/web/interest-rates/eblr-historical-data" },
    { date: "2026-10-07", tag: "Policy",
      title: "RBI raises repo rate to 5.50%, its first increase since February 2023",
      summary: "The MPC voted unanimously for a 25 bps rise and changed its stance to calibrated tightening. SDF is 5.25%; MSF and Bank Rate are 5.75%.",
      source: "Reserve Bank of India", url: "https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=63839" },
    { date: "2026-05-31", tag: "Credit markets",
      title: "Bank credit grew 18% in May and NBFC credit grew 16.6% in March",
      summary: "EY’s half-year review puts annual growth in bank credit at 18% and large corporate credit at 14% in May 2026. Its 16.6% figure for NBFC credit covers the year to March 2026.",
      source: "EY India", url: "https://www.ey.com/content/dam/ey-unified-site/ey-com/en-in/insights/strategy-transactions/documents/2026/ey-private-credit-in-india-h1-2026-update.pdf" },
    { date: "2026-03-21", tag: "MSME",
      title: "Government revises Mutual Credit Guarantee Scheme for MSME manufacturers and exporters",
      summary: "The changes aim to widen credit for plant, machinery and equipment purchases, including by exporter MSMEs.",
      source: "Ministry of Finance", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2243388&lang=1&reg=3" }
  ]
};
