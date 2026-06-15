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
      "Why does the stock market exist?",
      "What is the difference between the primary and secondary market?",
      "What does it mean to own stock?"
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
      "What is the difference between a market order and a limit order?",
      "Why does liquidity matter?",
      "What is the bid ask spread?"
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
      "Who are the major participants in a stock trade?",
      "What role do market makers play?",
      "Why does regulation not make trading safe?"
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
      "Why is risk management more important than picking winners?",
      "What is expected value?",
      "What is the difference between outcome quality and decision quality?"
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
      "What is diversification?",
      "What is asset allocation?",
      "Why is a portfolio different from a collection of random stocks?"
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
      "What is the difference between price and value?",
      "Why can a great company be overpriced?",
      "What are three basic valuation metrics?"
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
      "What is compounding?",
      "Why does time horizon matter?",
      "How can overtrading hurt compounding?"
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
      "What is fundamental analysis?",
      "What is technical analysis?",
      "Why should strategy fit personality?"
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
      "What belongs in a stock thesis?",
      "What is a catalyst?",
      "Why should your thesis include a bear case?"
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
      "What is position sizing?",
      "Why is cash a position?",
      "How much should one trade be allowed to hurt your account?"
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
      "Why is win rate not enough?",
      "What is drawdown?",
      "Why compare yourself to a benchmark?"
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
      "What is support?",
      "What is resistance?",
      "Why are indicators dangerous without rules?"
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
      "What is a derivative?",
      "Why is leverage dangerous?",
      "What must you know before trading options?"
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
      "Why do interest rates matter?",
      "How can inflation affect companies?",
      "Why does macro not automatically create a trade?"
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
      "Why study market history?",
      "What is a bubble?",
      "How do leverage and liquidity worsen crises?"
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
      "What is a conflict of interest?",
      "What is a pump and dump?",
      "How do values affect investing choices?"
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
      "What belongs in a trading plan?",
      "What is a no-trade rule?",
      "How will you know whether your process is improving?"
    ]
  }
];
const progressKey='stockCourseProgressV1'; const journalKey='stockJournalV1';
function getProgress(){return JSON.parse(localStorage.getItem(progressKey)||'{}')}
function setProgress(p){localStorage.setItem(progressKey,JSON.stringify(p)); renderProgress(); renderCards();}
function renderProgress(){const p=getProgress(); const done=lessons.filter(l=>p[l.num]).length; document.getElementById('bar').style.width=(done/lessons.length*100)+'%'; document.getElementById('progressText').textContent=`${done} of ${lessons.length} lessons complete`;}
function renderCards(){const p=getProgress(); const grid=document.getElementById('lessonGrid'); grid.innerHTML=''; lessons.forEach(l=>{const d=document.createElement('div'); d.className='lessoncard '+(p[l.num]?'done':''); d.onclick=()=>openLesson(l.num); d.innerHTML=`<span class="tag">${l.stage}</span><h3>${l.num}. ${l.title}</h3><p>${l.goal}</p><strong>${p[l.num]?'Complete':'Open lesson'}</strong>`; grid.appendChild(d);})}
function openLesson(num){const l=lessons.find(x=>x.num===num); const view=document.getElementById('lessonView'); view.innerHTML=`<span class="tag">${l.stage}</span><h2>${l.num}. ${l.title}</h2><p><strong>Goal:</strong> ${l.goal}</p><h3>What actually matters</h3><ul>${l.ideas.map(x=>`<li>${x}</li>`).join('')}</ul><h3>Practice</h3><ul>${l.practice.map(x=>`<li>${x}</li>`).join('')}</ul><div class="quiz"><h3>Checkpoint questions</h3><ol>${l.quiz.map(x=>`<li>${x}</li>`).join('')}</ol></div><button class="small" onclick="markDone(${l.num})">Mark complete</button><button class="small" onclick="markUndone(${l.num})">Mark incomplete</button>`; view.scrollIntoView({behavior:'smooth',block:'start'});}
function markDone(num){const p=getProgress(); p[num]=true; setProgress(p);}
function markUndone(num){const p=getProgress(); delete p[num]; setProgress(p);}
function resetProgress(){if(confirm('Reset all lesson progress?')){localStorage.removeItem(progressKey); renderProgress(); renderCards();}}
function calcSize(){let acct=+document.getElementById('acct').value, riskpct=+document.getElementById('riskpct').value, entry=+document.getElementById('entry').value, stop=+document.getElementById('stop').value; let riskD=acct*riskpct/100; let per=Math.abs(entry-stop); let shares=per>0?Math.floor(riskD/per):0; document.getElementById('sizeOut').textContent= per>0 ? `Max risk: $${riskD.toFixed(2)}. Risk/share: $${per.toFixed(2)}. Position: ${shares} shares.` : 'Entry and stop cannot be the same.';}
function getJournal(){return JSON.parse(localStorage.getItem(journalKey)||'[]')}
function saveJournal(j){localStorage.setItem(journalKey,JSON.stringify(j)); renderJournal();}
function addJournal(){const j=getJournal(); j.push({date:new Date().toLocaleDateString(),ticker:jTicker.value,thesis:jThesis.value,entry:jEntry.value,stop:jStop.value,result:jResult.value}); saveJournal(j); ['jTicker','jThesis','jEntry','jStop','jResult'].forEach(id=>document.getElementById(id).value='');}
function renderJournal(){const rows=document.getElementById('journalRows'); rows.innerHTML=''; getJournal().forEach(r=>{const tr=document.createElement('tr'); tr.innerHTML=`<td>${r.date}</td><td>${r.ticker}</td><td>${r.thesis}</td><td>${r.entry}</td><td>${r.stop}</td><td>${r.result}</td>`; rows.appendChild(tr);})}
function clearJournal(){if(confirm('Clear the journal?')){localStorage.removeItem(journalKey); renderJournal();}}
function exportJournal(){const j=getJournal(); const header=['Date','Ticker','Thesis','Entry','Stop','Result']; const csv=[header.join(',')].concat(j.map(r=>header.map(h=>'"'+String(r[h.toLowerCase()]||'').replaceAll('"','""')+'"').join(','))).join('
'); const blob=new Blob([csv],{type:'text/csv'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='paper-trading-journal.csv'; a.click();}
renderCards(); renderProgress(); renderJournal(); calcSize();
