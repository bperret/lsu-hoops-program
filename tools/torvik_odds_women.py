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
R = {  # team: (AdjOE, AdjDE, adjt), retrieved Dec. 26, 2026. Alcorn State is from Dec. 21 (idle since)
"LSU":(118.72,72.42,78.59),"Alcorn State":(77.22,105.46,67.45),"Auburn":(99.15,85.37,69.27),"Vanderbilt":(112.28,80.78,73.64),
"Texas A&M":(93.88,85.83,70.37),"Florida":(102.92,85.63,71.58),"Mississippi State":(110.69,86.96,74.38),"Arkansas":(98.34,89.58,82.03),
"Alabama":(103.52,83.90,76.29),"Ole Miss":(102.02,80.29,73.61),"Kentucky":(113.82,76.72,69.54),"Missouri":(105.89,93.39,73.56),
"Texas":(119.78,75.12,72.49),"Georgia":(95.45,79.52,71.32),"South Carolina":(124.02,73.47,75.81),"Tennessee":(112.54,82.17,83.76),
"Oklahoma":(109.89,80.36,80.03)}
GAMES = [("Alcorn State","H"),("Auburn","A"),("Vanderbilt","H"),("Texas A&M","H"),("Florida","A"),("Mississippi State","H"),("Arkansas","A"),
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
        p, wp, x, y = game(opp, loc); tot += p; sec += p if i else 0
        print(f"{opp:18} {loc}  {wp}%  {x}-{y}")
    print(f"Expected wins in remaining games: {tot:.2f} (SEC {sec:.2f} of {len(GAMES)-1})")
