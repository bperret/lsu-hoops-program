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
R = {  # team: (AdjOE, AdjDE, adjt), retrieved Dec. 21, 2026
"LSU":(118.69,72.30,78.48),"Alcorn State":(77.22,105.46,67.45),"Auburn":(98.26,82.59,69.79),"Vanderbilt":(111.99,80.47,73.59),
"Texas A&M":(93.37,85.49,69.87),"Florida":(102.63,85.61,71.41),"Mississippi State":(110.53,86.67,74.25),"Arkansas":(98.14,89.31,82.01),
"Alabama":(103.17,84.21,76.26),"Ole Miss":(101.47,79.86,73.45),"Kentucky":(113.69,76.40,69.40),"Missouri":(105.66,93.11,73.43),
"Texas":(119.45,74.77,72.33),"Georgia":(95.27,79.26,71.21),"South Carolina":(123.84,73.11,75.67),"Tennessee":(112.45,81.87,83.68),
"Oklahoma":(109.52,79.99,80.00)}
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
