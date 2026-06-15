const lessons = [
  {
    "num": 1,
    "title": "What the stock market is and why it exists",
    "stage": "Foundations",
    "goal": "Understand stocks as ownership, markets as capital formation, and exchanges as organized marketplaces.",
    "ideas": [
      "Companies issue shares to raise capital without taking on traditional debt.",
      "Investors buy fractional ownership with the hope of dividends and price appreciation.",
      "The primary market creates new shares; the secondary market lets investors trade existing shares.",
      "Indexes summarize baskets of stocks and give a rough sense of market performance."
    ],
    "practice": [
      "Explain why a company might choose equity over debt.",
      "Define company, stock, exchange, index, broker, and market maker.",
      "Pick one public company and write what you actually own when you buy one share."
    ],
    "quiz": [
      {
        "q": "Why does the stock market exist?",
        "options": [
          "So companies can raise capital by selling ownership stakes, and investors can trade those stakes",
          "So the government can track how the economy is doing",
          "So banks can set interest rates",
          "So companies can avoid paying taxes"
        ],
        "correct": 0,
        "explain": "Markets exist to connect companies that need capital with investors willing to provide it in exchange for ownership, and to let those investors later trade that ownership with each other."
      },
      {
        "q": "What is the difference between the primary and secondary market?",
        "options": [
          "The primary market is for bonds; the secondary market is for stocks",
          "The primary market is where new shares are created and sold (like an IPO); the secondary market is where existing shares trade between investors",
          "The primary market is for big companies; the secondary market is for small companies",
          "There is no real difference"
        ],
        "correct": 1,
        "explain": "The primary market is the one-time creation of new shares (an IPO is the classic example). After that, the secondary market is where investors buy and sell those existing shares from each other — the company isn't directly involved."
      },
      {
        "q": "When you buy one share of a public company, what do you actually own?",
        "options": [
          "A loan you've made to the company that it must repay with interest",
          "A coupon for a discount on the company's products",
          "A small fractional ownership stake in the company, with a claim on future earnings and assets",
          "Nothing until the stock price goes up"
        ],
        "correct": 2,
        "explain": "A share represents a tiny slice of ownership in the company itself — not a loan (that's a bond) and not a product coupon."
      }
    ]
  },
  {
    "num": 2,
    "title": "How trading works day to day",
    "stage": "Foundations",
    "goal": "Learn the mechanics of buying and selling, order types, bid ask spread, liquidity, and basic brokerage workflow.",
    "ideas": [
      "Every trade has a buyer and a seller.",
      "Market orders prioritize execution; limit orders prioritize price.",
      "The bid ask spread is a real cost, especially in thinly traded stocks.",
      "Good traders plan before entering instead of reacting after entering."
    ],
    "practice": [
      "Open a paper trading account or spreadsheet simulator.",
      "Place imaginary market and limit orders and compare likely fills.",
      "Write a rule for when you are not allowed to place a trade."
    ],
    "quiz": [
      {
        "q": "What is the difference between a market order and a limit order?",
        "options": [
          "A market order guarantees a specific price; a limit order guarantees execution",
          "A market order executes immediately at the best available price; a limit order only executes at your chosen price or better",
          "A market order is only for selling; a limit order is only for buying",
          "There is no difference — they're two names for the same thing"
        ],
        "correct": 1,
        "explain": "A market order says 'fill me now, whatever the price is.' A limit order says 'only fill me at this price or better' — it may not execute at all if the market never reaches that price."
      },
      {
        "q": "Why does liquidity matter when trading a stock?",
        "options": [
          "It determines how many shares a company has issued",
          "It only matters for bonds, not stocks",
          "Higher liquidity means more buyers and sellers are active, so you can enter and exit positions with less price impact and tighter spreads",
          "It tells you whether the company is profitable"
        ],
        "correct": 2,
        "explain": "Liquidity is about how easily you can trade without moving the price against yourself. Thinly traded (illiquid) stocks can have wide spreads and big price jumps on small orders."
      },
      {
        "q": "What is the bid-ask spread?",
        "options": [
          "The difference between today's high and low price",
          "The fee a broker charges per trade",
          "The gap between the highest price a buyer will pay (bid) and the lowest price a seller will accept (ask) — a built-in cost of trading",
          "The percentage a stock moved over the past year"
        ],
        "correct": 2,
        "explain": "The spread is the gap between what buyers are currently willing to pay and what sellers are currently asking. Crossing that spread is a real, often-overlooked cost of trading, especially in less liquid stocks."
      }
    ]
  },
  {
    "num": 3,
    "title": "Market structure and mechanics",
    "stage": "Foundations",
    "goal": "See the market as a system with exchanges, brokers, market makers, clearing, settlement, regulation, and different participants.",
    "ideas": [
      "Markets are designed infrastructure, not magic.",
      "Different participants have different goals and time horizons.",
      "Regulators reduce fraud and improve transparency, but they do not remove risk.",
      "Execution quality and liquidity matter more than beginners realize."
    ],
    "practice": [
      "Diagram the path of a trade from your app to the exchange and back.",
      "List who might be on the other side of your trade.",
      "Find the volume and average spread for three stocks."
    ],
    "quiz": [
      {
        "q": "Who are the major participants in a stock trade?",
        "options": [
          "Only individual retail investors trading with each other",
          "Retail investors, institutional investors (funds, pensions), market makers, and sometimes the company itself — each with different goals and time horizons",
          "Only the government and large banks",
          "Just the buyer and the exchange"
        ],
        "correct": 1,
        "explain": "The market is a mix of participants — long-term funds, short-term traders, market makers, algorithms, and individuals — all with different goals. Your counterparty could be any of them."
      },
      {
        "q": "What role do market makers play?",
        "options": [
          "They decide what price a stock should be worth long-term",
          "They provide continuous buy and sell quotes, adding liquidity so trades can happen quickly, and they profit from the spread",
          "They are government regulators who approve trades",
          "They only work for one company at a time"
        ],
        "correct": 1,
        "explain": "Market makers stand ready to buy and sell, keeping the market liquid. They aren't predicting value — they're providing a continuous two-sided market and earning the spread for doing so."
      },
      {
        "q": "Why doesn't regulation make trading 'safe'?",
        "options": [
          "Regulation reduces fraud and increases transparency, but it can't eliminate market risk, price uncertainty, or your own decision-making mistakes",
          "Regulators don't actually do anything",
          "Regulation only applies to bonds, not stocks",
          "Because regulation guarantees you'll never lose money"
        ],
        "correct": 0,
        "explain": "Rules around disclosure and fraud protect you from certain bad actors, but they don't protect you from the market moving against you or from your own errors in judgment and risk management."
      }
    ]
  },
  {
    "num": 4,
    "title": "Risk and return foundations",
    "stage": "Foundations",
    "goal": "Build the habit of thinking in probabilities, downside, position size, and expected value before thinking about profit.",
    "ideas": [
      "Higher possible return usually comes with higher risk.",
      "Risk is not just losing money; it is also being wrong about time, liquidity, volatility, and your own behavior.",
      "A good trade can lose money, and a bad trade can make money.",
      "Risk management is the survival skill."
    ],
    "practice": [
      "For a fake $10,000 account, decide the maximum you are willing to lose on one trade.",
      "Calculate a stop distance and position size for three sample trades.",
      "Write three ways a trade can go wrong even if your thesis is reasonable."
    ],
    "quiz": [
      {
        "q": "Why is risk management often described as more important than picking winners?",
        "options": [
          "Because picking winners is impossible",
          "Because a string of well-managed losses keeps you in the game, while a single catastrophic loss from poor risk control can end it — survival comes first",
          "Because risk management guarantees profit",
          "Because brokers require it by law"
        ],
        "correct": 1,
        "explain": "Even a great strategy fails if one oversized loss wipes out your account. Risk management isn't about avoiding losses — it's about making sure no single loss can take you out of the game."
      },
      {
        "q": "What is expected value, in simple terms?",
        "options": [
          "The price a stock is 'supposed' to trade at",
          "The average outcome you'd expect if you repeated a decision many times, accounting for both the size and probability of wins and losses",
          "The most optimistic possible outcome",
          "The price you paid for a stock"
        ],
        "correct": 1,
        "explain": "Expected value combines probability and size of outcomes: (probability of win × average win) − (probability of loss × average loss). A positive expected value over many trials is what an 'edge' means."
      },
      {
        "q": "What's the difference between outcome quality and decision quality?",
        "options": [
          "They're the same thing — a good outcome always means a good decision",
          "Decision quality is about whether the choice was reasonable given the information at the time; outcome quality is just what happened — a good decision can still lose, and a bad decision can still win",
          "Outcome quality only matters for long-term investors",
          "Decision quality can only be judged after the outcome is known"
        ],
        "correct": 1,
        "explain": "A well-reasoned trade with proper risk management can still lose (bad luck), and a reckless trade can still win (good luck). Judging your process by outcomes alone teaches the wrong lessons."
      }
    ]
  },
  {
    "num": 5,
    "title": "Diversification and asset allocation",
    "stage": "Foundations",
    "goal": "Learn why spreading risk across assets, sectors, and time horizons is the default foundation for most investors.",
    "ideas": [
      "Diversification reduces single company risk.",
      "Asset allocation is the mix of stocks, bonds, cash, funds, and other assets.",
      "Concentration can build wealth but can also destroy it.",
      "A beginner should usually learn investing foundations before active trading."
    ],
    "practice": [
      "Compare a single stock to an S&P 500 fund.",
      "Create a sample beginner portfolio and explain why each piece is included.",
      "Identify the risks that diversification does not solve."
    ],
    "quiz": [
      {
        "q": "What is diversification?",
        "options": [
          "Buying as many different stocks as possible regardless of quality",
          "Spreading investments across different assets, sectors, or holdings so that no single one can do catastrophic damage to your portfolio",
          "A strategy only used by professional fund managers",
          "Putting all your money into one strong company"
        ],
        "correct": 1,
        "explain": "Diversification spreads company-specific risk across many holdings. If one company has bad news, it's a small hit to your overall portfolio rather than a disaster."
      },
      {
        "q": "What is asset allocation?",
        "options": [
          "The legal paperwork for opening a brokerage account",
          "The overall mix of asset types — stocks, bonds, cash, funds, and others — that make up your portfolio, based on goals and risk tolerance",
          "The process of choosing which individual stock to buy next",
          "A tax form for reporting gains"
        ],
        "correct": 1,
        "explain": "Asset allocation is the big-picture decision: how much goes into stocks vs. bonds vs. cash vs. other assets. It's often a bigger driver of long-term results than individual stock picks."
      },
      {
        "q": "What risks does diversification NOT solve?",
        "options": [
          "Nothing — diversification eliminates all investing risk",
          "Market-wide risk (everything falling together), your own behavior, fees, and the risk of being in the wrong overall asset mix for your goals",
          "Only the risk of picking a bad individual stock",
          "Diversification only fails for bond investors"
        ],
        "correct": 1,
        "explain": "Diversification reduces single-company risk, but it doesn't protect you from a broad market downturn, poor behavior (panic-selling), high fees, or having an asset mix that doesn't match your actual goals and timeline."
      }
    ]
  },
  {
    "num": 6,
    "title": "Valuation basics made simple",
    "stage": "Practical skills",
    "goal": "Learn how investors estimate whether a business is cheap, fair, or expensive relative to earnings, growth, assets, and cash flow.",
    "ideas": [
      "Price is what you pay; value is what you think the business is worth.",
      "Valuation is an estimate, not a truth.",
      "Common tools include P/E, revenue growth, margins, free cash flow, debt, and comparable companies.",
      "A great company can still be a bad investment at the wrong price."
    ],
    "practice": [
      "Look up revenue, profit, debt, and market cap for one company.",
      "Compare two companies in the same industry using three simple metrics.",
      "Write a plain English valuation opinion: cheap, fair, expensive, or unclear."
    ],
    "quiz": [
      {
        "q": "What is the difference between price and value?",
        "options": [
          "They are always the same number",
          "Price is what the market currently charges for a share; value is your estimate of what the underlying business is actually worth — the two can diverge",
          "Price only applies to bonds",
          "Value is set by the government; price is set by the company"
        ],
        "correct": 1,
        "explain": "Price is observable and changes constantly. Value is an estimate based on earnings, growth, assets, and cash flow — and your estimate of value might be higher or lower than today's price."
      },
      {
        "q": "Why can a great company still be a bad investment?",
        "options": [
          "Great companies are never bad investments",
          "If the price already reflects (or overshoots) all the good news, future returns can be poor even if the business keeps doing well",
          "Because great companies never pay dividends",
          "Because great companies are always small-cap"
        ],
        "correct": 1,
        "explain": "Valuation is relative to price. If you overpay — even for an excellent business — your future returns can be disappointing because the good news is already 'priced in.'"
      },
      {
        "q": "Which of these is a basic valuation metric mentioned in this lesson?",
        "options": [
          "Number of social media followers",
          "P/E ratio (price relative to earnings)",
          "The CEO's age",
          "The color of the company's logo"
        ],
        "correct": 1,
        "explain": "P/E (price-to-earnings), revenue growth, margins, free cash flow, and debt levels are core building blocks for forming a valuation opinion."
      }
    ]
  },
  {
    "num": 7,
    "title": "Compounding and time horizon",
    "stage": "Practical skills",
    "goal": "Understand why time, reinvestment, and consistent behavior are powerful and why short term trading is harder than it looks.",
    "ideas": [
      "Compounding rewards patience and consistency.",
      "Small edges matter when repeated over long periods.",
      "Time horizon changes what risk means.",
      "Trading often fights compounding because losses, taxes, fees, and emotion interrupt the process."
    ],
    "practice": [
      "Calculate growth of $5,000 at different annual returns over 5, 10, and 30 years.",
      "Write your actual time horizon for different goals.",
      "Compare a long term investment plan to a short term trading plan."
    ],
    "quiz": [
      {
        "q": "What is compounding?",
        "options": [
          "Earning interest or returns not just on your original investment, but also on the returns it has already generated",
          "A type of stock order",
          "A fee charged by brokers",
          "Buying a stock multiple times"
        ],
        "correct": 0,
        "explain": "Compounding means your gains start generating their own gains. Over long periods, this snowball effect is one of the most powerful forces in investing."
      },
      {
        "q": "Why does time horizon change what 'risk' means?",
        "options": [
          "It doesn't — risk is the same no matter how long you hold",
          "A short-term drop that would be devastating to someone needing the money next month may be a non-event for someone investing for 30 years",
          "Time horizon only matters for bonds",
          "Longer time horizons always mean less money at stake"
        ],
        "correct": 1,
        "explain": "The same volatility means something very different depending on when you need the money. Long horizons can absorb short-term swings; short horizons can't."
      },
      {
        "q": "How can overtrading hurt compounding?",
        "options": [
          "It can't — more trades always mean more growth",
          "Frequent trading adds fees, taxes on short-term gains, and emotional decision-making, all of which can interrupt the steady reinvestment that compounding relies on",
          "Overtrading only affects bond portfolios",
          "Overtrading guarantees higher returns over time"
        ],
        "correct": 1,
        "explain": "Every sale can trigger taxes and fees, and emotional in-and-out trading often locks in losses and misses recoveries — all of which interrupt the quiet, steady process compounding needs."
      }
    ]
  },
  {
    "num": 8,
    "title": "Schools of thought and ideologies",
    "stage": "Practical skills",
    "goal": "Compare fundamental investing, technical trading, quantitative systems, index investing, value, growth, momentum, and macro approaches.",
    "ideas": [
      "There is no single correct style.",
      "Each style has assumptions, strengths, weaknesses, and failure modes.",
      "Your personality matters. A good strategy for someone else may be awful for you.",
      "Borrowing pieces from many styles without rules usually creates confusion."
    ],
    "practice": [
      "Choose two styles and compare how they decide what to buy.",
      "Write which style fits your temperament and why.",
      "Name one danger of each style."
    ],
    "quiz": [
      {
        "q": "What is fundamental analysis?",
        "options": [
          "Studying price charts and patterns to predict future price movement",
          "Evaluating a company's business, financial statements, competitive position, and growth prospects to estimate its underlying value",
          "Following whatever stocks are trending on social media",
          "A strategy that only works for cryptocurrency"
        ],
        "correct": 1,
        "explain": "Fundamental analysis looks at the business itself — revenue, profit, debt, competitive position — to form an opinion about what a company is worth."
      },
      {
        "q": "What is technical analysis?",
        "options": [
          "Reading a company's annual report line by line",
          "Studying price and volume charts — trends, support, resistance, patterns — to inform trading decisions about timing",
          "A method that guarantees correct predictions",
          "Only used by long-term retirement investors"
        ],
        "correct": 1,
        "explain": "Technical analysis focuses on price and volume behavior over time, rather than the underlying business, often to inform entry and exit timing."
      },
      {
        "q": "Why should your strategy fit your personality?",
        "options": [
          "It doesn't matter — any profitable strategy works for anyone",
          "A strategy that requires watching charts all day will fail for someone who can't do that, and a slow-moving strategy will frustrate someone who wants constant action — mismatches lead to abandoning the plan",
          "Personality only affects which broker you should use",
          "Because some strategies are illegal for certain personality types"
        ],
        "correct": 1,
        "explain": "Even a statistically sound strategy fails in practice if it doesn't fit how much time, attention, and emotional tolerance you actually have — mismatches are a common reason people abandon otherwise-reasonable plans."
      }
    ]
  },
  {
    "num": 9,
    "title": "Research methods and building a thesis",
    "stage": "Practical skills",
    "goal": "Learn how to investigate a stock using business model, financials, competition, catalyst, valuation, and risk.",
    "ideas": [
      "A thesis is a reasoned argument, not a hunch.",
      "Good research includes reasons you might be wrong.",
      "A catalyst is a possible event that could change market perception.",
      "The best thesis is specific enough to be tested later."
    ],
    "practice": [
      "Build a one page thesis for one company.",
      "Include bull case, bear case, key numbers, catalyst, and what would change your mind.",
      "Create a watchlist with reasons, not vibes."
    ],
    "quiz": [
      {
        "q": "What belongs in a stock thesis?",
        "options": [
          "Just the ticker symbol and a 'gut feeling'",
          "A reasoned argument including the bull case, the bear case, key numbers, a possible catalyst, and what would prove you wrong",
          "Only the price you want to buy at",
          "A list of other people who also own the stock"
        ],
        "correct": 1,
        "explain": "A real thesis is testable: it lays out why you think you're right, what could prove you wrong, and what specific event might change the market's view."
      },
      {
        "q": "What is a catalyst?",
        "options": [
          "A type of brokerage fee",
          "A possible future event — like an earnings report or product launch — that could change how the market perceives the stock",
          "A guaranteed price target",
          "Another word for a stop-loss order"
        ],
        "correct": 1,
        "explain": "A catalyst is something that could change market perception going forward — it gives your thesis a reason to potentially play out, rather than just hoping the market 'figures it out' eventually."
      },
      {
        "q": "Why should your thesis include a bear case (reasons you might be wrong)?",
        "options": [
          "It's not necessary — a thesis should only focus on the positives",
          "Including the bear case forces honest, balanced thinking and gives you specific things to watch for that would tell you to change your mind",
          "Bear cases are only relevant for short sellers",
          "It's a legal requirement"
        ],
        "correct": 1,
        "explain": "If your thesis only has reasons you're right, you'll likely ignore warning signs. A bear case gives you concrete tripwires — things that, if they happen, mean it's time to reassess."
      }
    ]
  },
  {
    "num": 10,
    "title": "Portfolio construction and position sizing",
    "stage": "Practical skills",
    "goal": "Turn ideas into a portfolio with rules for position size, maximum loss, cash, rebalancing, and concentration.",
    "ideas": [
      "Position sizing controls how much one idea can hurt you.",
      "A portfolio should reflect goals and risk tolerance.",
      "Cash is also a position.",
      "Survival comes before maximizing profit."
    ],
    "practice": [
      "Use the position size calculator in this site.",
      "Set max risk per trade for a paper account.",
      "Create rules for maximum position size and maximum number of holdings."
    ],
    "quiz": [
      {
        "q": "What is position sizing?",
        "options": [
          "Choosing the font size for your trading spreadsheet",
          "Deciding how much of your account to put into a single trade or holding, based on your risk rules",
          "A measure of how large a company is",
          "The number of shares a company has outstanding"
        ],
        "correct": 1,
        "explain": "Position sizing answers 'how much?' — it's the lever that controls how much any single idea, right or wrong, can affect your overall account."
      },
      {
        "q": "Why is cash considered 'a position'?",
        "options": [
          "Cash doesn't count as part of your portfolio at all",
          "Holding cash is itself a choice with consequences — it's not 'doing nothing,' it affects your risk exposure and your ability to act on future opportunities",
          "Cash always loses value, so it should never be held",
          "Only retirement accounts can hold cash"
        ],
        "correct": 1,
        "explain": "Choosing to hold cash is an active decision — it reduces your market exposure and gives you flexibility, both of which are real, intentional parts of your portfolio."
      },
      {
        "q": "How much should one trade typically be allowed to hurt your account?",
        "options": [
          "As much as possible, to maximize potential gains",
          "A small, predefined amount you've decided in advance — so that being wrong on any single trade doesn't meaningfully damage your account",
          "It doesn't matter as long as you're confident",
          "Exactly 50% of your account"
        ],
        "correct": 1,
        "explain": "The whole point of position sizing and stop placement is to cap the damage from any one trade so you can be wrong many times and still survive to keep playing the long game."
      }
    ]
  },
  {
    "num": 11,
    "title": "Performance tracking and benchmarking",
    "stage": "Deep analysis",
    "goal": "Learn to measure decisions honestly using journals, benchmarks, win rate, average win/loss, drawdown, and process notes.",
    "ideas": [
      "Without tracking, you are guessing.",
      "Benchmarking tells you whether active effort is worth it.",
      "Win rate alone is misleading. Average win and average loss matter.",
      "Journaling exposes emotional patterns."
    ],
    "practice": [
      "Start the trading journal in this site.",
      "Track ten paper trades before risking real money.",
      "Compare your fake portfolio to a simple index benchmark."
    ],
    "quiz": [
      {
        "q": "Why is win rate alone misleading?",
        "options": [
          "Win rate is the only number that matters",
          "A high win rate with small wins and occasional huge losses can still lose money overall — average win size and average loss size matter just as much",
          "Win rate can never be calculated accurately",
          "Win rate only applies to options trading"
        ],
        "correct": 1,
        "explain": "Someone who wins 90% of the time but loses 10x more on the losing trades than they gain on winners can still be losing money overall. Win rate needs to be paired with average win/loss size."
      },
      {
        "q": "What is drawdown?",
        "options": [
          "The amount of money you've deposited into your account",
          "The decline from a portfolio's peak value to a subsequent low point — a key measure of how painful a losing stretch was",
          "A type of limit order",
          "The total dividends paid out in a year"
        ],
        "correct": 1,
        "explain": "Drawdown measures how far you've fallen from your high point. A strategy with great average returns but brutal drawdowns may be unsurvivable in practice, even if it 'works' on paper."
      },
      {
        "q": "Why compare your results to a benchmark (like an index)?",
        "options": [
          "Benchmarks are required by law for all investors",
          "It tells you whether your active effort, time, and risk-taking are actually adding value compared to a simple, low-effort alternative",
          "Benchmarks guarantee you'll beat the market",
          "Benchmarks are only useful for professional fund managers"
        ],
        "correct": 1,
        "explain": "If a simple index fund would have done as well or better than your active approach, that's important information about whether the extra effort and risk are worth it."
      }
    ]
  },
  {
    "num": 12,
    "title": "Technical analysis essentials",
    "stage": "Deep analysis",
    "goal": "Learn charts as a way to study price behavior, trend, support, resistance, volume, and risk points, not as fortune telling.",
    "ideas": [
      "Charts show behavior and supply demand, not certainty.",
      "Support and resistance are zones, not magic lines.",
      "Indicators are tools, not signals by themselves.",
      "Technical analysis is most useful when paired with risk rules."
    ],
    "practice": [
      "Mark trend, support, resistance, and volume on three charts.",
      "Write an entry, stop, target, and invalidation level for a paper trade.",
      "Take no trade unless the risk reward is clear before entry."
    ],
    "quiz": [
      {
        "q": "What is support, in technical analysis?",
        "options": [
          "A guarantee that price cannot fall further",
          "A price zone where buying pressure has historically been strong enough to slow or reverse a decline — a tendency, not a guarantee",
          "Customer service offered by your broker",
          "The highest price a stock has ever reached"
        ],
        "correct": 1,
        "explain": "Support is a zone where demand has previously stepped in. It's a useful area to watch — but price can and does break through support levels."
      },
      {
        "q": "What is resistance?",
        "options": [
          "The opposite of support — a zone where selling pressure has historically slowed or reversed an advance",
          "A fee charged when selling a stock",
          "A rule that prevents you from buying more shares",
          "The minimum price a stock can trade at"
        ],
        "correct": 0,
        "explain": "Resistance is a zone where supply has previously overwhelmed demand, slowing an advance — again, a tendency rather than a hard ceiling."
      },
      {
        "q": "Why can indicators be dangerous without rules?",
        "options": [
          "Indicators are always 100% accurate, so rules are unnecessary",
          "An indicator might suggest 'buy' or 'sell,' but without a predefined plan for entry, stop, target, and position size, a signal alone doesn't manage your risk",
          "Indicators only work on weekends",
          "Indicators are illegal to use without a license"
        ],
        "correct": 1,
        "explain": "A signal tells you something might be happening — it doesn't tell you how much to risk, where to get out if you're wrong, or whether the reward justifies that risk. Rules fill that gap."
      }
    ]
  },
  {
    "num": 13,
    "title": "Derivatives overview for risk and leverage",
    "stage": "Deep analysis",
    "goal": "Understand options and derivatives at a conceptual level before touching them. The goal here is caution, not excitement.",
    "ideas": [
      "Derivatives derive value from another asset.",
      "Options can hedge, speculate, or create income, but they add complexity.",
      "Leverage magnifies gains and losses.",
      "Most beginners should avoid options until they can explain max loss, breakeven, time decay, and implied volatility."
    ],
    "practice": [
      "Explain a call and put without formulas.",
      "For any options idea, identify max loss before potential profit.",
      "Write a personal rule for when you will not use leverage."
    ],
    "quiz": [
      {
        "q": "What is a derivative?",
        "options": [
          "A type of company stock",
          "A financial instrument whose value is derived from (depends on) the price of another underlying asset, like a stock",
          "A government bond",
          "A measure of company profitability"
        ],
        "correct": 1,
        "explain": "Options, futures, and similar instruments don't have value on their own — their value comes from, and moves with, an underlying asset like a stock or index."
      },
      {
        "q": "Why is leverage dangerous?",
        "options": [
          "It isn't — leverage only ever helps returns",
          "Leverage magnifies both gains AND losses, so a move against you can wipe out your position (or more) far faster than with an unleveraged position",
          "Leverage is only available to professional traders",
          "Leverage makes a trade completely risk-free"
        ],
        "correct": 1,
        "explain": "The same feature that can multiply your gains also multiplies your losses — often asymmetrically, since losses can compound faster than the underlying asset actually moved."
      },
      {
        "q": "Before trading options, what should you be able to explain?",
        "options": [
          "Only the company's stock ticker",
          "Your maximum possible loss, your breakeven price, how time decay works, and what implied volatility means",
          "The CEO's favorite color",
          "Nothing — options require no special knowledge"
        ],
        "correct": 1,
        "explain": "Options add real complexity. Understanding max loss, breakeven, time decay, and implied volatility is the minimum bar before using them — the goal of this lesson is caution, not excitement."
      }
    ]
  },
  {
    "num": 14,
    "title": "Macroeconomics and market context",
    "stage": "Deep analysis",
    "goal": "Connect stocks to rates, inflation, employment, earnings cycles, fiscal policy, monetary policy, and sentiment.",
    "ideas": [
      "Stocks do not move in isolation.",
      "Interest rates affect valuations and alternatives to stocks.",
      "Inflation, earnings, and employment shape expectations.",
      "Macro matters, but it rarely gives perfect timing."
    ],
    "practice": [
      "Track one macro indicator for a month.",
      "Explain how higher interest rates could affect growth stocks.",
      "Write what macro conditions would help or hurt your thesis."
    ],
    "quiz": [
      {
        "q": "Why do interest rates matter for stocks?",
        "options": [
          "They don't — interest rates and stock prices are unrelated",
          "Higher rates make bonds and savings more attractive alternatives, and they reduce the present value of future earnings — both can pressure stock valuations, especially for growth companies",
          "Interest rates only affect housing prices",
          "Interest rates determine a company's stock ticker symbol"
        ],
        "correct": 1,
        "explain": "Rates affect both the 'competition' for investor dollars (bonds vs. stocks) and the math used to value future earnings today — which is why rate changes often move markets."
      },
      {
        "q": "How can inflation affect companies?",
        "options": [
          "Inflation has no effect on businesses",
          "Inflation can raise costs (materials, wages), squeeze margins if companies can't pass costs to customers, and influence interest rate policy",
          "Inflation only affects government bonds",
          "Inflation always makes every stock go up"
        ],
        "correct": 1,
        "explain": "Inflation affects a company's input costs and pricing power, and it influences the broader rate environment — all of which can ripple into earnings and valuations."
      },
      {
        "q": "Why doesn't macro analysis automatically create a trade?",
        "options": [
          "Because macro analysis is always wrong",
          "Macro conditions describe the environment, but timing, magnitude, and which specific assets are affected (and how much is already 'priced in') remain uncertain",
          "Because macro only applies to foreign markets",
          "Because macro analysis is illegal for retail investors"
        ],
        "correct": 1,
        "explain": "Knowing 'rates might rise' doesn't tell you exactly when, by how much, or how much of that is already reflected in prices. Macro provides context, not a precise signal."
      }
    ]
  },
  {
    "num": 15,
    "title": "Market history and crisis case studies",
    "stage": "Strategy and personalization",
    "goal": "Study bubbles, crashes, recoveries, and manias so you recognize repeated human behavior.",
    "ideas": [
      "Markets have repeatedly gone through greed, fear, leverage, panic, and recovery.",
      "History does not repeat perfectly, but patterns of behavior recur.",
      "Crises reveal whether your plan is real.",
      "Liquidity and leverage are often central to market stress."
    ],
    "practice": [
      "Pick one crisis and summarize cause, peak, crash, response, and lesson.",
      "Write how your portfolio rules would behave in a 30 percent drawdown.",
      "Identify one warning sign common to bubbles."
    ],
    "quiz": [
      {
        "q": "Why study market history if it 'doesn't repeat perfectly'?",
        "options": [
          "There's no point — history is irrelevant to today's markets",
          "While exact events differ, recurring patterns of human behavior — greed, fear, overleverage, panic — tend to show up again in new forms",
          "History only matters for studying the housing market",
          "Studying history guarantees you'll predict the next crash"
        ],
        "correct": 1,
        "explain": "The specifics change, but the underlying behaviors — chasing returns, ignoring risk in good times, panic-selling in bad times — recur across very different eras and assets."
      },
      {
        "q": "What is a bubble?",
        "options": [
          "Any time a stock price goes up",
          "A period where prices rise to levels disconnected from underlying value, often fueled by speculation, leverage, and herd behavior — typically followed by a sharp correction",
          "A type of bond",
          "A guaranteed investment strategy"
        ],
        "correct": 1,
        "explain": "Bubbles involve prices detaching from fundamentals, often driven by the belief that 'this time is different' and amplified by leverage and crowd psychology."
      },
      {
        "q": "How do leverage and liquidity tend to worsen crises?",
        "options": [
          "They don't — leverage and liquidity are unrelated to crises",
          "Leveraged positions can force selling when prices fall (to meet margin requirements), and that selling can dry up liquidity, accelerating the decline",
          "Leverage and liquidity only matter for currency markets",
          "More leverage always makes a crash milder"
        ],
        "correct": 1,
        "explain": "Forced selling from leveraged positions can create a feedback loop: falling prices trigger more forced selling, which removes buyers (liquidity), which pushes prices down further."
      }
    ]
  },
  {
    "num": 16,
    "title": "Ethics, ESG, and responsible investing",
    "stage": "Strategy and personalization",
    "goal": "Think through values, incentives, conflicts of interest, scams, social impact, and what responsible investing means to you.",
    "ideas": [
      "Not every opportunity is worth taking.",
      "Markets attract hype, manipulation, and conflicts of interest.",
      "Responsible investing can mean different things to different people.",
      "Ethics matter because money can distort judgment."
    ],
    "practice": [
      "Write three red flags for scams or pump and dump behavior.",
      "Define what responsible investing means to you.",
      "Name one company or industry you would avoid and why."
    ],
    "quiz": [
      {
        "q": "What is a conflict of interest?",
        "options": [
          "A disagreement between two traders about a stock's price",
          "A situation where someone giving you advice or information has their own financial incentive that may not align with your best interest",
          "A type of stock split",
          "Another term for a market crash"
        ],
        "correct": 1,
        "explain": "If the person recommending a stock profits from you buying it (regardless of whether it's a good idea for you), that's a conflict of interest worth recognizing."
      },
      {
        "q": "What is a 'pump and dump'?",
        "options": [
          "A legitimate trading strategy used by index funds",
          "A scheme where promoters hype up a (often low-quality) stock to drive the price up, then sell their own shares at the inflated price, leaving later buyers holding losses",
          "A type of dividend payment",
          "A government regulation that protects investors"
        ],
        "correct": 1,
        "explain": "Pump-and-dump schemes rely on hype and FOMO to inflate a price artificially, with insiders selling into the rally and leaving everyone else holding the bag when it collapses."
      },
      {
        "q": "How can values affect investing choices?",
        "options": [
          "They can't — investing is purely about numbers",
          "Investors may choose to avoid or favor certain companies/industries based on personal values, which can affect what 'responsible investing' means to them individually",
          "Values only matter for charitable donations, not investing",
          "Values are illegal to consider when investing"
        ],
        "correct": 1,
        "explain": "What counts as 'responsible' is personal — some investors avoid certain industries, others focus on specific positive criteria. The key is being intentional rather than ignoring the question."
      }
    ]
  },
  {
    "num": 17,
    "title": "Your personal investment and trading plan",
    "stage": "Strategy and personalization",
    "goal": "Combine everything into a written plan: goals, accounts, strategy, risk rules, review process, and boundaries.",
    "ideas": [
      "A plan protects you from improvising under emotion.",
      "Your rules should be written before real money is at risk.",
      "A simple plan you follow beats a brilliant plan you abandon.",
      "The final product is not a prediction system. It is a decision system."
    ],
    "practice": [
      "Complete the personal plan template.",
      "Define goals, time horizon, assets, risk limit, strategy, review schedule, and no-trade rules.",
      "Paper trade until your process is consistent."
    ],
    "quiz": [
      {
        "q": "What belongs in a trading plan?",
        "options": [
          "Just a list of stocks you like",
          "Your goals, time horizon, risk limits, strategy, review schedule, and rules for when NOT to trade",
          "A prediction of exactly where the market will be in one year",
          "Nothing — plans limit flexibility and should be avoided"
        ],
        "correct": 1,
        "explain": "A real plan is a decision system: it tells you what you're trying to do, how much you can risk, how you'll evaluate yourself, and — critically — when to sit on your hands."
      },
      {
        "q": "What is a 'no-trade rule'?",
        "options": [
          "A law that bans trading entirely",
          "A personal rule defining conditions under which you will NOT enter a trade — e.g., no clear risk/reward, emotional state, or outside your plan",
          "A rule that only applies on weekends",
          "A rule that says you must trade every day"
        ],
        "correct": 1,
        "explain": "No-trade rules are some of the most valuable rules you can write — they protect you from yourself in moments when motivation to act exceeds the quality of the setup."
      },
      {
        "q": "How will you know whether your process is improving?",
        "options": [
          "By checking your account balance daily and feeling good when it's up",
          "By reviewing your journal against your written plan — looking at whether you followed your rules, not just whether individual trades won or lost",
          "There's no way to measure process improvement",
          "By comparing yourself to other traders on social media"
        ],
        "correct": 1,
        "explain": "Process improvement is measured by adherence to your plan and rules over time — not by short-term account swings, which are heavily influenced by luck."
      }
    ]
  },
  {
    "num": 18,
    "title": "The market owes you nothing",
    "stage": "Trading Psychology",
    "goal": "Internalize the basic nature of the market environment: it has no structure, no schedule, and no obligation to make sense — before you try to out-think it.",
    "ideas": [
      "The market is always 'right' — it simply is what it is. There's no point arguing with price.",
      "There is unlimited potential for profit and unlimited potential for loss; nothing caps either side for you automatically.",
      "Prices move in perpetual motion with no defined beginning or ending — there's no bell that rings to tell you a move is 'over.'",
      "Unlike a job, a game, or a classroom, the market has no inherent rules, structure, or sense of fairness. You bring the structure, or you have none."
    ],
    "practice": [
      "Write down, in your own words, what it would mean to truly accept that 'the market is always right.'",
      "List three ways the market is different from other environments you operate in (school, work, games) where rules and limits are given to you.",
      "Describe what 'structure' you personally bring to an unstructured environment — or admit you currently bring none."
    ],
    "quiz": [
      {
        "q": "What does it mean that 'the market is always right'?",
        "options": [
          "That the market's price predictions always come true",
          "That price simply reflects whatever buyers and sellers agreed to in that moment — there's no higher authority to appeal to, so arguing with it is pointless",
          "That you should always agree with financial news commentators",
          "That stocks never go down"
        ],
        "correct": 1,
        "explain": "The market isn't 'right' in the sense of being wise or correct about value — it's 'right' in the sense that price is simply the agreed-upon fact at that moment. There's no referee to overrule it."
      },
      {
        "q": "Why does it matter that the market has 'unlimited potential for profit and loss'?",
        "options": [
          "It doesn't matter — every trade has a built-in limit",
          "It means nothing automatically protects you; if you don't define your own risk limits, the market won't do it for you",
          "It means you should always use maximum leverage",
          "It only applies to penny stocks"
        ],
        "correct": 1,
        "explain": "Outside forces won't cap your downside for you. If you don't define and enforce your own limits (stops, position sizes), the unlimited nature of the environment becomes your problem."
      },
      {
        "q": "Why is the market described as an 'unstructured environment'?",
        "options": [
          "Because exchanges don't have opening and closing times",
          "Because, unlike a classroom or job with given rules and schedules, the market doesn't tell you when to act, how much to risk, or when a trend has 'ended' — you must impose your own structure",
          "Because stock prices are randomly generated by computers",
          "Because there are no regulators"
        ],
        "correct": 1,
        "explain": "Most environments come with built-in structure — bells, schedules, rules, scorekeepers. The market gives you none of that. If you don't create your own rules and definitions, you're operating with no structure at all."
      }
    ]
  },
  {
    "num": 19,
    "title": "Why 'being right' is the enemy",
    "stage": "Trading Psychology",
    "goal": "Recognize the mental trap of needing to be right, and understand how it causes traders to ignore information, avoid responsibility, and repeat the same mistakes.",
    "ideas": [
      "In the market environment, the reasons you (or anyone) give for a trade afterward are often just justifications — they rarely help you predict the future.",
      "The fear of being wrong causes 'perceptual blindness': you place too much weight on information that confirms you're right, even while the market is clearly telling you otherwise.",
      "Taking full responsibility for your trades — win or lose — is what allows you to learn. Blaming the market, the news, or bad luck keeps you stuck.",
      "Many trading mistakes come from treating the market like a source of 'random rewards' — like a slot machine — which can create addictive, undisciplined behavior."
    ],
    "practice": [
      "Recall (or imagine) a trade going against you. Write the story you'd tell yourself about why — then ask: is that story actually useful for the next trade?",
      "Write down one belief you hold about your own trading ('I'm good at picking entries,' etc.) and ask what evidence you might be ignoring that contradicts it.",
      "Describe the difference between 'I made a mistake in my process' and 'the market was wrong' — and which one you're more likely to say."
    ],
    "quiz": [
      {
        "q": "According to this lesson, why are the 'reasons' traders give for their actions often unhelpful?",
        "options": [
          "Because traders are required to keep their reasons secret",
          "Because most reasons are made up after the fact to justify what already happened, rather than being part of a real plan made in advance",
          "Because the market doesn't allow written plans",
          "Because reasons are only useful for tax purposes"
        ],
        "correct": 1,
        "explain": "Many traders act first and explain later. Those after-the-fact reasons are often just stories that make the trader feel better — they don't reflect real planning and don't help with the next decision."
      },
      {
        "q": "What is 'perceptual blindness' in the context of fear of being wrong?",
        "options": [
          "An eye condition common among day traders",
          "When fear of admitting you're wrong causes you to overweight information that confirms your position, while failing to notice clear signs the market has moved against you",
          "The inability to read stock charts at all",
          "A glitch in trading software"
        ],
        "correct": 1,
        "explain": "Fear filters what you notice. If you're afraid of being wrong, your mind tends to highlight anything that supports your existing position and downplay evidence to the contrary — even when that evidence is plain to see."
      },
      {
        "q": "Why does taking full responsibility for a trade's outcome matter, even when the loss feels like 'bad luck'?",
        "options": [
          "It doesn't matter — outcomes are random so responsibility is meaningless",
          "Responsibility connects your decisions to their results, which is the only way to actually learn and adjust your process; blaming external factors short-circuits that learning",
          "Responsibility is only relevant for legal/tax reasons",
          "Taking responsibility guarantees you'll never lose again"
        ],
        "correct": 1,
        "explain": "If every loss gets blamed on the market, the news, or bad luck, there's nothing to learn and nothing to adjust. Owning your decisions — including the risk management around them — is what creates a feedback loop you can actually use."
      }
    ]
  },
  {
    "num": 20,
    "title": "Thinking in probabilities: the five truths",
    "stage": "Trading Psychology",
    "goal": "Learn Mark Douglas's 'five fundamental truths' — the mental framework that lets a trader stop expecting certainty and start operating like a probability-based business.",
    "ideas": [
      "1. Anything can happen. No matter how good your edge looks, the market can always do something you didn't expect.",
      "2. You don't need to know what will happen next to make money — you need a positive-expectancy process repeated consistently.",
      "3. There is a random distribution between wins and losses for any given edge — you can't know in advance which specific trade will be a winner.",
      "4. An edge is just a higher-probability indication of one outcome over another — not a prediction or a promise.",
      "5. Every moment in the market is unique — the same-looking setup has happened before, but never under the exact same conditions, with the exact same participants, at the exact same time."
    ],
    "practice": [
      "Write each of the five truths in your own words, as if explaining them to a friend who's never traded.",
      "Think of a casino: a casino doesn't know if the next hand will win or lose, yet it's confident it will be profitable over thousands of hands. Apply that logic to a trading 'edge.'",
      "For one of your sample trades from earlier lessons, write what 'defining your risk in advance' would look like if you truly believed truth #1 (anything can happen)."
    ],
    "quiz": [
      {
        "q": "Why does truth #1 ('anything can happen') matter for risk management?",
        "options": [
          "It means you should never trade, since anything could go wrong",
          "If you genuinely accept that any outcome is possible on any trade, you'll define your risk (like a stop) BEFORE entering — because you know you can't rule out an adverse move",
          "It only applies to penny stocks and crypto",
          "It means stop-losses are unnecessary because outcomes are random anyway"
        ],
        "correct": 1,
        "explain": "If you truly believe anything can happen, putting on a trade without defining your risk in advance becomes obviously reckless — you're knowingly leaving yourself exposed to an outcome you admitted was possible."
      },
      {
        "q": "What does truth #2 ('you don't need to know what's going to happen next to make money') imply?",
        "options": [
          "That prediction is impossible, so trading is pure gambling with no skill involved",
          "That profitability can come from consistently applying a positive-expectancy process across many trades — similar to how a casino profits over time without knowing any single outcome",
          "That you should ignore all research and analysis",
          "That only insiders with non-public information can make money"
        ],
        "correct": 1,
        "explain": "A casino doesn't need to predict any single spin or hand — it just needs the math (the edge) to work out over a large number of repetitions. The same logic applies to a trading process with a real edge, applied consistently."
      },
      {
        "q": "What does truth #5 ('every moment in the market is unique') warn against?",
        "options": [
          "Using charts at all, since patterns are meaningless",
          "Assuming that because a setup 'looks like' a past pattern, the outcome must repeat the same way — the underlying conditions (participants, news, sentiment) are never exactly the same",
          "Trading more than once per day",
          "Comparing your performance to a benchmark"
        ],
        "correct": 1,
        "explain": "Pattern recognition can identify a higher-probability setup (an edge), but it can't guarantee THIS instance behaves like past instances — because the specific mix of participants, information, and conditions is never identical."
      }
    ]
  },
  {
    "num": 21,
    "title": "Beliefs, fear, and what your mind filters out",
    "stage": "Trading Psychology",
    "goal": "Understand how beliefs and past experiences act as a filter on what you perceive in the market — and how the four major trading fears distort decision-making.",
    "ideas": [
      "Your beliefs aren't just opinions — they actively shape what information you notice and what you ignore, often without you realizing it.",
      "A trend, or an obvious shift in the market, can be 'invisible' to you in real time if you're emotionally attached to a different outcome.",
      "The four classic trading fears are: fear of being wrong, fear of losing money, fear of missing out, and fear of leaving money on the table.",
      "'Making yourself available' to the market means building a mental framework wide enough to perceive what's actually happening — not just what you hope is happening."
    ],
    "practice": [
      "Pick one of the four fears (wrong, losing money, missing out, leaving money on the table) and describe a decision it could push you toward.",
      "Describe a belief you hold that might cause you to dismiss certain information (e.g., 'this company can do no wrong'). What would it take to update that belief?",
      "Write what 'making yourself available' would look like in practice — what would you need to be willing to see, including things that contradict your position?"
    ],
    "quiz": [
      {
        "q": "How can a belief cause 'perceptual blindness' to an obvious market trend?",
        "options": [
          "Beliefs have no effect on perception — everyone sees the same chart the same way",
          "If your belief is emotionally tied to a different outcome (e.g., you're convinced a stock 'has to' go up), your mind can filter out evidence of a trend in the opposite direction until you're out of the trade",
          "Beliefs only affect long-term investors, not day traders",
          "Perceptual blindness only happens to beginners, never experienced traders"
        ],
        "correct": 1,
        "explain": "What you believe shapes what you notice. A strong emotional attachment to being right can make a clear trend against you effectively invisible — until the pain of being wrong forces you to confront it."
      },
      {
        "q": "Which of these is one of the four classic trading fears discussed in this lesson?",
        "options": [
          "Fear of paying taxes",
          "Fear of missing out (FOMO)",
          "Fear of using a mobile app",
          "Fear of reading financial news"
        ],
        "correct": 1,
        "explain": "The four fears are: being wrong, losing money, missing out, and leaving money on the table. Each pushes traders toward different (often costly) behaviors — FOMO often leads to chasing trades without a plan."
      },
      {
        "q": "What does 'making yourself available to the market' mean?",
        "options": [
          "Being online and watching charts 24/7",
          "Building a mental framework broad enough that you can perceive what the market is actually offering — including information that doesn't match what you want or expect to see",
          "Telling your broker you're available for margin calls",
          "Only trading stocks that are currently popular"
        ],
        "correct": 1,
        "explain": "Mark Douglas describes this as a perceptual shift: instead of looking for confirmation of what you already believe, you stay open to whatever the market is genuinely showing you — good or bad for your position."
      }
    ]
  },
  {
    "num": 22,
    "title": "Becoming a consistent, disciplined trader",
    "stage": "Trading Psychology",
    "goal": "Pull the psychology together: understand the stages traders move through, why consistency is an identity (not a result), and how self-discipline turns rules into habits.",
    "ideas": [
      "Traders tend to move through stages: a mechanical stage (strictly following rules to build trust in a process), before moving toward more discretionary or intuitive trading — skipping the mechanical stage is a common source of inconsistency.",
      "'Consistency' is best thought of as an identity — the kind of trader you are — rather than a streak of wins. A consistent trader can have losing trades while still executing a consistent process.",
      "Self-discipline isn't about willpower in the moment; it's about pre-deciding your rules when you're calm, so you don't have to make hard decisions while emotional.",
      "Like a casino managing its edge across thousands of bets, a disciplined trader thinks in terms of a long series of trades — not any single one."
    ],
    "practice": [
      "Describe what a 'mechanical stage' might look like for you — what rules would you follow without deviation, even if you disagreed with one outcome?",
      "Write one sentence defining 'a consistent trader,' using the identity framing (who you are) rather than the outcome framing (what you've won).",
      "List two decisions you can make right now, while calm, that your future emotional self won't have to make in the heat of a trade."
    ],
    "quiz": [
      {
        "q": "Why might skipping the 'mechanical stage' (strictly following rules before trading more intuitively) cause problems?",
        "options": [
          "It doesn't cause problems — intuition is always better than rules",
          "Without first building trust in a consistent process through strict rule-following, a trader has no real foundation to know whether their 'intuition' is actually any good — or just noise and emotion",
          "The mechanical stage is only required by certain brokers",
          "Skipping stages is required to become profitable faster"
        ],
        "correct": 1,
        "explain": "The mechanical stage builds the evidence (and the habits) that a process works. Jumping straight to 'gut feel' trading means there's no track record to separate genuine skill from emotional impulse."
      },
      {
        "q": "In this framing, what does it mean to think of 'consistency' as an identity rather than a winning streak?",
        "options": [
          "A consistent trader never has a losing trade",
          "A consistent trader is defined by reliably following their process and rules — individual trades can still lose, but the behavior (the 'who you are') stays the same regardless of any single outcome",
          "Consistency means trading the exact same stock every day",
          "Consistency is impossible to achieve, so it shouldn't be a goal"
        ],
        "correct": 1,
        "explain": "If consistency is tied to outcomes, a single loss threatens your identity and can trigger emotional, rule-breaking reactions. If consistency is tied to your process, losses are just an expected part of operating that process."
      },
      {
        "q": "Why is self-discipline described as 'pre-deciding' rather than 'willpower in the moment'?",
        "options": [
          "Because willpower is the only thing that matters in trading",
          "Because decisions made calmly, in advance (rules, stops, position sizes), remove the need to make hard judgment calls while emotionally activated — which is when judgment is least reliable",
          "Because pre-deciding is a legal requirement for brokers",
          "Because willpower doesn't exist"
        ],
        "correct": 1,
        "explain": "In the moment — especially when a trade is going against you — emotions run high and judgment degrades. Rules decided in advance, while calm, act like guardrails that don't depend on willpower at the worst possible time."
      }
    ]
  }
];
