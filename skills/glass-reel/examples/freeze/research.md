# Binance hack (29 Oct 2026): research for a ~90 s reel

Researched 30 Oct 2026. Every report on the hack is under 24 hours old, so figures may still change.
"Self-reported" means the claim comes from Binance, its executives, or the party that made it, and no one else has checked it.

## Warnings before you script

- **How the laptop was compromised is NOT known.** Binance, TechCrunch and Euronews all say the method is unclear. No source says "fake job interview" or "malicious package" for Binance. Present the fake-recruiter pattern only as the pattern from past hacks, not as the cause of this one.
- **Binance has since gone beyond the laptop story.** On 30 Oct Binance said it found "additional points of breach". Teng called it "a more complex attack process", not a "one-click" action. Do not say "one laptop caused it" as a settled fact.
- **No government has confirmed it was North Korea yet.** TRM and Chainalysis say "high confidence". Elliptic says "likely" but urges caution. The FBI has not made an attribution yet; it named North Korea for Bybit within 5 days.
- **The total stolen differs by source:** $5.91B (Chainalysis, valued at the time of theft), $6.3B (Binance), $6.36B (TRM), $6.4B (Chainalysis, later), $6.43B (Elliptic). Use "about $6.3 billion".
- **The frozen amount differs by source:** $2.54B rising to $3B (Binance, self-reported), $2.67B to $2.7B (TRM), $2.84B or 44% (Elliptic, verified by them). Use "nearly half" or "about $3 billion, Binance says".
- **The "40% of weapons" figure is from March 2024.** It comes from an unpublished UN monitors' report, as reported by Reuters and Korea Times. Say "UN monitors estimated in 2024".
- **No bounty found.** No source reports a Binance bounty for the hacker or the funds as of 30 Oct.

---

## 1) Ranked angles

1. **The freeze paradox (strongest, best sourced).** Pitch: "Crypto was built so nobody can freeze your money. Nearly half of the biggest hack in history was frozen in about an hour, by two companies." Tether froze the main wallet 37 minutes after the USDT arrived, and Circle froze its USDC 3 minutes later. Bybit 2025, by contrast: only 3.8% frozen. Twist: the hackers lost money because they held stablecoins. Nothing on Bitcoin was frozen. (Facts 6-11, 21)
2. **They don't hack code, they hack people (A, needs the caveat).** Pitch: "The world's biggest exchange wasn't cracked by a genius exploit. It started with one engineer's laptop, and that's North Korea's favourite door." Ronin 2022: a fake LinkedIn job offer PDF. Bybit 2025: a developer downloaded a booby-trapped Docker project. Binance 2026: an engineer's laptop. The Contagious Interview campaign has planted 338+ malicious coding-test packages. Say clearly that the Binance method is not yet known. (Facts 3-5, 15-18)
3. **One night = three years of loot, and where it goes (B).** Pitch: "In 20 minutes North Korea took about 3x what it stole in all of 2025, and the UN says this money pays for missiles." Data: $2.02B in all of 2025 (Chainalysis), $1.3B in 2024. UN monitors in 2024 said about 40% of North Korea's weapons programmes are funded by cyber theft. A US official in 2023 said about half of its missile programme. (Facts 1, 2, 12-14)
4. **They came back (new, not in your list).** Pitch: "Five weeks before Binance, the same crew hit Bitget. It was a dress rehearsal nobody noticed." Bitget lost about $351.6M to $387.5M on 24 Sep 2026. Binance loot went to the same Ethereum address as Bitget loot (Elliptic, Chainalysis). (Fact 19)
5. **CZ vs Elon (D, good for a cutaway).** Pitch: "While $6 billion vanished, Elon Musk posted laughing emojis. CZ's answer: our SpaceX shares are worth over a billion." CZ's own maths: "Gap is about $2b". Funny, but it is a side story. (Facts 22-23)
6. **The hacker was oddly slow (C, for experts).** Pitch: "North Korea usually launders in minutes. This time it sat on stablecoins long enough to lose $2.6B to freezes." Elliptic uses this as a reason for caution on attribution. Chainalysis calls the laundering "never-seen-before". (Facts 10, 20)

Recommended hook: "Everyone is talking about the Binance hack, but nobody's talking about the fact that nearly half of it got frozen, by the very companies crypto was built to avoid." Bridge into angle 2 or 3 as the payoff.

---

## 2) Fact list

Format: fact, quote, source + date, second source, self-reported?

### The hack

1. **Size: about $6.3B, the largest crypto theft on record. Most of it left in about 20 minutes, from 20:05 UTC on 29 Oct.**
   - Quote (TRM): "largest crypto theft on record"; about USD 6.36 billion, "roughly four times" Bybit's USD 1.5B.
   - Source: TRM Labs, 29/30 Oct 2026: https://www.trmlabs.com/resources/blog/north-korea-steals-usd-6-36-billion-from-binance-in-the-largest-hack-in-history
   - 2nd source: Al Jazeera, 30 Oct 2026, "about $6.3bn": https://www.aljazeera.com/economy/2026/10/30/binance-says-2-54bn-in-crypto-funds-frozen-amid-potential-security-issue . Elliptic, 30 Oct 2026, $6.43B: https://www.elliptic.co/insights/binance-largest-hack-in-history/
   - Disagreement: Chainalysis said $5.912B at the time of theft (Cointelegraph live blog), and later about $6.4B (Decrypt).
   - Self-reported: the $6.3B is Binance's figure. TRM, Chainalysis and Elliptic figures are independent on-chain estimates.

2. **10 blockchains were hit. 18,270 BTC and 200,630 ETH were taken, among other assets.**
   - Source: TRM, same URL, 29/30 Oct 2026.
   - 2nd source: Elliptic, same URL, 30 Oct 2026 (18,270 BTC split across 19 addresses).
   - Self-reported: no.

3. **Entry point (Binance's first findings): an engineer's compromised laptop. It gave access to a service container that submitted unauthorized withdrawals. Binance found no evidence of a private-key leak.**
   - Quote: "allowed an attacker to gain access to a service container and submit unauthorized withdrawal transactions."
   - Source: TechCrunch, Zack Whittaker, 30 Oct 2026: https://techcrunch.com/2026/10/30/north-korean-hackers-blamed-for-stealing-record-6-3b-in-binance-breach/
   - 2nd source: Euronews, 30 Oct 2026 (a "DevOps engineer's laptop", "may have been" the entry point): https://www.euronews.com/2026/10/30/how-the-binance-hack-happened-and-who-was-behind-it
   - Self-reported: YES (Binance).

4. **How the laptop was compromised is unknown. Binance later found more breach points.**
   - Quotes: TechCrunch says it is unclear how the laptop was compromised. Binance said its investigation had uncovered "additional points of breach". Teng: "a more complex attack process", not "one-click". Teng: "Our investigation has not attributed responsibility to any individual."
   - Source: Cointelegraph live blog (via TradingView), 30 Oct 2026, 07:37 and 08:37 UTC: https://www.tradingview.com/news/cointelegraph:3a8f5c45b094b:0-live-updates-binance-uncovers-more-breach-points-in-6-3b-hack/
   - 2nd source: TechCrunch, same URL as fact 3.
   - Self-reported: YES (Binance, Teng).

5. **Ethereum method: one transaction with 50 EIP-7702 authorizations, signed by the hot wallet, sent ETH to the attacker's sweeper contract. EIP-7702 is an Ethereum feature that lets a wallet hand its control to a contract. The full ETH balance was swept 3 min 24 s later.**
   - Quote (Teng): the delegation "did not pass through our normal approval controls". Teng also said the attacker used a "self-destruct mechanism" to destroy traces.
   - Source: TRM, same URL, 29/30 Oct 2026.
   - 2nd source: Cointelegraph live blog, 30 Oct 2026, 14:34 UTC (Teng). Blockaid CEO: "We don't think a key was leaked."
   - Self-reported: Teng's quotes yes. TRM's on-chain analysis no.

### Freezes and laundering

6. **About half was frozen. Elliptic verified $2.84B, which is 44%. 94% of frozen funds are stablecoins.**
   - Source: Elliptic, 30 Oct 2026, same URL.
   - 2nd source: TRM, about $2.7B (Tether about 1.77B USDT, Circle about 825M USDC, Ripple 40.5M RLUSD, World Liberty 27.8M USD1, Arbitrum about $30M). Binance: $2.54B at 23:35 UTC, then $3B at 00:52 UTC on 30 Oct (Cointelegraph live blog; TechCrunch quotes spokesperson Andie Cooper on "about $3 billion").
   - Disagreement: $2.67B to $3B depending on source and time. Binance's $3B is self-reported.
   - Self-reported: Binance figure yes. Elliptic and TRM no.

7. **Tether froze the main attacker wallet 37 minutes after the USDT arrived. Circle froze 823M USDC in the same wallet 3 minutes later.**
   - Source: Elliptic, 30 Oct 2026 (1.18B USDT locked in the main wallet).
   - 2nd source: TRM (971.1M USDT in the main wallet at 21:01 UTC; 823M USDC at 21:04 UTC).
   - Disagreement: the USDT amount in the main wallet is 971.1M (TRM) vs 1.18B (Elliptic). Both agree on 823M USDC and the roughly 3-minute gap.
   - Self-reported: no.

8. **Nothing on Bitcoin, the XRP Ledger, Solana or NEAR has been frozen.**
   - Source: Elliptic, 30 Oct 2026.
   - 2nd source: TRM: about $2.4B is still with the attacker, including more than 420,000 ETH and 18,270 BTC, "beyond any issuer's reach" (Decrypt, 30 Oct 2026: https://decrypt.co/382224/trm-and-chainalysis-tie-6-4b-binance-hack-to-north-koreas-tradertraitor ).
   - Disagreement: the attacker still holds $2.4B (TRM), $3.1B (Bitquery via Euronews), or $3.28B (Elliptic).
   - Self-reported: no.

9. **The hackers sold stablecoins at a loss to beat the freezes. They swapped 434M USDT for 160,451 ETH, a 12% to 26% loss against market price. They also borrowed ETH on Aave.**
   - Quote (TRM): "raced the freezes by selling USDT to market makers and borrowing ETH against USDT on Aave."
   - Source: Elliptic, 30 Oct 2026.
   - 2nd source: TRM (about 325M USDT for about 122,300 ETH, "more than 10% below market"; 60M USDT on Aave to borrow about 19,760 ETH).
   - Self-reported: no.

10. **The hacker was slower than North Korea usually is. Elliptic uses this as a reason for caution.**
    - Quote: the attacker was slow to convert stablecoins, which let over $2.6B be frozen; North Korea-linked groups typically move faster. "No government or law enforcement agency has confirmed attribution."
    - Source: Elliptic, 30 Oct 2026.
    - 2nd source: Chainalysis describes "never-seen-before laundering patterns" (Decrypt, 30 Oct 2026).
    - Self-reported: no.

11. **Bybit comparison: only 3.8% of Bybit's roughly $1.4B was frozen. 27.6% had "gone dark" by April 2025.**
    - Quote (Ben Zhou, Bybit CEO, on X, 21 Apr 2025): 68.6% "remains traceable", 27.6% has "gone dark", 3.8% frozen.
    - Source: Cointelegraph via TradingView: https://in.tradingview.com/news/cointelegraph:d3fcf2ea5094b:0-bybit-ceo-two-thirds-of-lazarus-hacked-funds-remain-traceable
    - 2nd source: AGBI, Sep 2025: more than $73M frozen, just under $30M recovered, more than $1B "gone dark": https://www.agbi.com/analysis/cybersecurity/2025/09/crypto-bounty-hunters-helped-salvage-bybits-business/ (the page blocked my fetch; figures come from the search summary)
    - Note: Bybit's stolen funds were mostly ETH, which no issuer can freeze. That is why the contrast with Binance's stablecoins matters.
    - Self-reported: Zhou's figures yes.

### North Korea: totals and where the money goes

12. **North Korea stole a record $2.02B in crypto in 2025 (Chainalysis), up from about $1.3B in 2024. That was about 59% to 60% of all crypto stolen in 2025 ($3.4B).**
    - Source: Fortune, 18 Dec 2025: https://fortune.com/2025/12/18/north-korea-stole-a-record-amount-of-crypto/
    - 2nd source: Decrypt, Dec 2025: https://decrypt.co/352775/north-korean-hackers-stolen-2-billion-crypto-2025-report . The US State Department said "more than $2 billion" in 2025 (Jan 2026): https://globalsanctions.com/2026/01/us-department-of-state-statement-on-dprk-sanctions-monitoring-report
    - Disagreement: the multinational sanctions monitoring team (MSMT, 22 Oct 2025) gives at least $1.19B for 2024 and at least $1.65B for Jan to Sep 2025: https://www.worldecr.com/news/north-korea-stole-2-84b-in-crypto-over-21-months-allied-monitoring-team-reports/
    - Self-reported: no.
    - Reel maths: $6.3B is about 3x the full 2025 total.

13. **UN monitors (March 2024): cyber theft brings in about 50% of North Korea's foreign currency, and funds about 40% of its weapons of mass destruction programmes.**
    - Quote: cyberactivities "generate approximately 50 percent of its foreign currency income"; Pyongyang "funds 40 percent of its weapons of mass destruction (WMD) programs through illicit cybermeans."
    - Source: Korea Times, 21 Mar 2024: https://www.koreatimes.co.kr/amp/foreignaffairs/northkorea/20240321/malicious-nk-cyberactivities-account-for-half-of-foreign-currency-income-fund-wmd-programs-un-report
    - 2nd source: Cybernews (same report; 58 attacks from 2017 to 2023, about $3B): https://cybernews.com/security/north-korea-3b-58-cyberattacks-nuclear-weapons-united-nations/
    - Note: the report was unpublished; press saw excerpts. The UN panel was disbanded in April 2024 after a Russian veto.
    - Self-reported: no.

14. **A US official (May 2023): about half of North Korea's missile programme is funded by cyber attacks and crypto theft, up from one-third in 2022.**
    - Speaker: Anne Neuberger, White House deputy national security adviser.
    - Source: NK News: https://www.nknews.org/pro/cybercrime-funds-half-of-north-koreas-missile-program-us-official-says/
    - 2nd source: Yahoo News (Washington Post syndication): https://www.yahoo.com/news/north-korea-increasing-crypto-heists-090101842.html
    - Caveat: US officials said the precise share cannot be known.
    - On this hack: TRM's Ari Redbord said, "When North Korea steals at this scale, the money funds weapons proliferation and other destabilising activity." (Al Jazeera, 30 Oct 2026)

### The "break people, not code" playbook

15. **Ronin/Axie 2022 (about $540M to $625M, depending on crypto prices): a Sky Mavis senior engineer got a fake LinkedIn job offer. The offer PDF carried spyware.**
    - Source: The Hacker News, Jul 2022 (citing The Block): https://thehackernews.com/2022/07/hackers-used-fake-job-offer-to-hack-and.html
    - 2nd source: Malwarebytes, Jul 2022: https://www.malwarebytes.com/ja/blog/cybercrime/2022/07/fake-job-offer-leads-to-600-million-theft/
    - Self-reported: no. Sky Mavis declined to confirm details.

16. **Bybit 2025 (about $1.4B to $1.5B): on 4 Feb 2025 a Safe{Wallet} developer's Mac was infected after he downloaded a Docker project. The attackers hijacked AWS session tokens and planted code that showed Bybit's signers fake transactions.**
    - Source: The Hacker News, Mar 2025: https://thehackernews.com/2025/03/safewallet-confirms-north-korean.html
    - 2nd source: CryptoSlate: https://cryptoslate.com/safes-internal-investigation-reveals-developers-laptop-breach-led-to-bybit-hack/ ; Cointelegraph: https://cointelegraph.com/news/safe-wallet-releases-bybit-hack-post-mortem
    - Self-reported: YES (Safe's own post-mortem, with Mandiant).

17. **The FBI named TraderTraitor (North Korea) for Bybit. TRM names the same unit for Binance, and says "We make this judgment with high confidence."**
    - Source: TRM, same URL.
    - 2nd source: Euronews, 30 Oct 2026. Chainalysis also told CNN it had "high confidence" (Decrypt; CNN: https://www.cnn.com/2026/10/30/tech/binance-crypto-heist-hnk-intl ).
    - Self-reported: no.

18. **Contagious Interview: fake recruiters move Web3 developers to a "coding test" that installs malware. Socket counted 338+ malicious npm packages with more than 50,000 downloads. A July 2026 wave added 108 more packages and extensions.**
    - Source: Dark Reading: https://www.darkreading.com/application-security/contagious-interview-malicious-npm-package-factory
    - 2nd source: Datamation: https://www.datamation.com/security/north-korean-hackers-npm-packages/ ; The Hacker News, Jul 2026: https://thehackernews.com/2026/07/north-korean-hackers-publish-108.html
    - Chainalysis (Dec 2025) also notes North Korea is placing IT workers inside crypto firms.
    - Self-reported: no.

### New and surprising

19. **Bitget was hacked 5 weeks earlier (24 Sep 2026), also suspected to be North Korea. Binance loot went to the same Ethereum address as Bitget loot.**
    - Bitget amount: first $351.6M, revised to about $387.5M. Elliptic says about $357M.
    - Sources: Security Affairs ($351.6M): https://securityaffairs.com/199754/cyber-crime/cryptocurrency-exchange-bitget-says-north-korea-linked-hackers-stole-351-6-million.html ; Fortune, 25 Sep 2026 ($387M): https://fortune.com/2026/09/25/north-korea-bitget-387-million-crypto-attack/
    - Shared-address link: Elliptic, 30 Oct 2026 (it adds "The overlap is small"). Chainalysis saw funds "commingling in real time" (Decrypt).
    - Disagreement: Decrypt's Bitget URL slug says $183M. I did not open it; treat that figure as unverified.
    - Self-reported: the Bitget amounts are Bitget's own.

20. **Preparation started at least 36 hours before the theft: three small Tornado Cash withdrawals on the morning of 28 Oct.**
    - Source: TRM, same URL. No 2nd source found.
    - Self-reported: no.

21. **Binance says it reserved $6.34B of company funds to cover losses and will "cover all losses". $5B of it is already held in the affected tokens.**
    - Source: Euronews, 30 Oct 2026; Cointelegraph live blog, 30 Oct 2026, 10:55 and 12:41 UTC.
    - 2nd source: CoinDesk, 30 Oct 2026: https://www.coindesk.com/business/2026/10/30/binance-arranges-usd6-34-billion-to-cover-losses-from-record-crypto-hack ; Al Jazeera (user funds "safe").
    - Self-reported: YES. TechCrunch notes Binance "did not immediately provide proof".

22. **CZ vs Musk: Musk posted laughing emojis and "Everyday is Zeroday". CZ replied that Binance's SpaceX stake from the Twitter deal is worth more than $1B.**
    - Quotes (CZ on X, 30 Oct 2026): "Elon, have a lot of respect for you, but bad time to troll. Please stop." "Our SPCX shares (from our $500m investment in your Twitter takeover) are worth more than a billion."
    - Source: crypto.news, 30 Oct 2026: https://crypto.news/cz-elon-musk-stop-trolling-binance-hack/
    - 2nd source: CNBC, 30 Oct 2026: https://www.cnbc.com/2026/10/30/binance-hack-elon-musk-tesla-spacex.html (page blocked my fetch; headline and summary only)
    - Self-reported: YES. The $1B stake value is CZ's claim and not verified.

23. **CZ's own gap maths: "Gap is about $2b, we have $1.x billion in SPCX alone. Remaining gap is (still painful, but) manageable." He also said: "as a shareholder, I expect all user funds will be fully covered."**
    - Source: search summary of CNBC and crypto.news coverage, 30 Oct 2026. crypto.news paraphrases it as: hack over $6B, frozen about $3B, SAFU over $1B, gap about $2B.
    - Note: Yi He said annual revenue can cover losses without selling the SpaceX shares (crypto.news).
    - Self-reported: YES.

24. **Withdrawals are still paused as of 30 Oct; deposits were restored. Timing claims keep shifting.**
    - Binance on 30 Oct: "within 48 hours" (04:17 UTC), then "45 hours" (08:37 UTC). Teng later said "within 40 hours", which The Defiant headlines as a Sunday target. Teng also promised a full Proof of Reserves report by Monday.
    - Source: Cointelegraph live blog, 30 Oct 2026; The Defiant: https://thedefiant.io/news/hacks/binance-s-teng-targets-sunday-withdrawal-restart-after-hack
    - Self-reported: YES.

25. **Market: Bitcoin fell about 5%, below $77,000. BNB fell about 8% to about $693. ETH fell 5.7% to about $2,211.**
    - Source: Cointelegraph live blog, 30 Oct 2026, 01:19 UTC.
    - 2nd source: Al Jazeera, 30 Oct 2026 (Bitcoin about -5%, below $77,000).
    - Disagreement: BNB was also reported at $702 (-6.2%) and $698.65 (-7.1%) at other times. BNB Chain itself was not hit.
    - Self-reported: no.

26. **Context: TRM's 2026 Crypto Crime Report counts $2.87B stolen in nearly 150 incidents in all of 2025. This one hack is more than double that.**
    - Source: Al Jazeera, 30 Oct 2026.
    - Note: Chainalysis's 2025 total is $3.4B (fact 12). Each firm counts differently.
    - Self-reported: no.

---

## 3) Images and logo

| Subject | URL | License | Notes |
|---|---|---|---|
| Richard Teng (landscape) | https://upload.wikimedia.org/wikipedia/commons/5/5e/RichardTeng_BBW2023_Istanbul1.jpg | CC BY 4.0, author: Binance | 1600x900, Binance Blockchain Week, Istanbul, 9 Nov 2023. Page: https://commons.wikimedia.org/wiki/File:RichardTeng_BBW2023_Istanbul1.jpg |
| Richard Teng (portrait, good for 9:16) | https://upload.wikimedia.org/wikipedia/commons/0/07/RichardTeng_BBW2023_Istanbul2.jpg | CC BY 4.0, author: Binance | 3375x6000, same event |
| Changpeng Zhao | https://upload.wikimedia.org/wikipedia/commons/e/e1/Changpeng_Zhao_in_2022.jpg | CC BY-SA 4.0, author: Aevozer | 746x979, 4 Jun 2022. Page: https://commons.wikimedia.org/wiki/File:Changpeng_Zhao_in_2022.jpg |
| Changpeng Zhao (alt, small) | https://upload.wikimedia.org/wikipedia/commons/4/49/Changpeng_Zhao_%282018%29.jpg | CC BY-SA 4.0, author: Smorshedi | 244x326, 2018, low resolution |
| Binance logo, wordmark SVG | https://upload.wikimedia.org/wikipedia/commons/1/12/Binance_logo.svg | Public domain (logo; trademark still applies) | 632x127, mark plus "BINANCE" text |
| Binance logo, icon SVG | https://upload.wikimedia.org/wikipedia/commons/e/e8/Binance_Logo.svg | Public domain (logo; trademark still applies), author: Binance | 127x127, square diamond mark |

Credit lines: "Photo: Binance / Wikimedia Commons, CC BY 4.0" for Teng. "Photo: Aevozer / Wikimedia Commons, CC BY-SA 4.0" for CZ.
Binance's own static logo URL (public.bnbstatic.com) returned 403 to a script, so the Wikimedia SVGs are the usable copies.

---

## Sources I could not open (403 or timeout)

Forbes, CoinDesk, CNBC, Crypto Times, TheStreet, AGBI, NPR. Facts that cite them come from search summaries only, and each one is marked where used.
