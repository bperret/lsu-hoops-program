"""Women's win chances from Bart Torvik's free ratings file, for LSU's remaining games.

Same method as torvik_odds.py, with women's numbers. Source: https://barttorvik.com/ncaaw/2027_team_results.csv
Put each opponent's adjoe, adjde and adjt in R. AVG_O and AVG_T are Division I averages.
SD is 12 (men 11). It was set so the 17 remaining games add up to Torvik's own forecast: he had LSU
at 29.06 wins on Dec. 21, 15.06 of them still to come, and this gives 15.06.
Win chances stop at 99: no game is a sure thing.

Usage: python3 tools/torvik_odds_women.py  -> prints one line per remaining game.
"""
import math
AVG_O, AVG_T, HCA, SD = 92.40, 70.60, 3.2, 12.0  # averages estimated Dec. 21 from about 130 teams spread evenly across the file
ME = "LSU"
R = {  # team: (AdjOE, AdjDE, adjt), retrieved Dec. 28, 2026
"LSU":(118.76,72.47,79.17),"Auburn":(99.19,85.44,69.32),"Vanderbilt":(112.33,80.83,73.69),"Texas A&M":(93.94,85.89,70.42),"Florida":(102.96,85.67,71.62),
"Mississippi State":(110.77,87.04,74.43),"Arkansas":(98.39,89.60,82.08),"Alabama":(103.58,83.95,76.26),"Ole Miss":(102.04,80.46,73.26),"Kentucky":(113.83,76.77,69.59),
"Missouri":(105.93,93.43,73.62),"Texas":(119.79,75.18,72.53),"Georgia":(95.48,79.58,71.37),"South Carolina":(124.03,73.53,75.86),"Tennessee":(112.56,82.22,83.82),
"Oklahoma":(109.91,80.42,80.08)}
GAMES = [("Auburn","A"),("Vanderbilt","H"),("Texas A&M","H"),("Florida","A"),("Mississippi State","H"),("Arkansas","A"),
("Alabama","A"),("Auburn","H"),("Ole Miss","H"),("Kentucky","A"),("Missouri","A"),("Texas","H"),("Georgia","H"),("South Carolina","A"),("Tennessee","A"),("Oklahoma","H")]
def phi(x): return 0.5 * (1 + math.erf(x / math.sqrt(2)))
def game(opp, loc):
    a, b = R[ME], R[opp]
    poss = a[2] * b[2] / AVG_T
    e = {"H": HCA / 2, "A": -HCA / 2, "N": 0}[loc]
    pa = a[0] * b[1] / AVG_O * poss / 100 + e
    pb = b[0] * a[1] / AVG_O * poss / 100 - e
    p = phi((pa - pb) / SD)
    return p, min(99, max(1, round(100 * p))), round(pa), round(pb)
if __name__ == "__main__":
    tot = sec = 0
    for i, (opp, loc) in enumerate(GAMES):
        p, wp, x, y = game(opp, loc); tot += p; sec += p
        print(f"{opp:18} {loc}  {wp}%  {x}-{y}")
    print(f"Expected wins in remaining games: {tot:.2f} (SEC {sec:.2f} of {len(GAMES)})")
